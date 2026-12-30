/**
 * Browser OIDC Authorization Code + PKCE helper for Keycloak.
 * Only the public client id and redirect URI are required; no client secret is stored.
 */

export interface OidcClientOptions {
  /** Keycloak issuer, e.g. `http://auth.adorzia.localhost/realms/adorzia`. */
  issuer: string;
  clientId: string;
  /** Absolute redirect URI registered on the Keycloak client (the app origin root). */
  redirectUri: string;
  scope?: string;
  /** Injectable fetch for tests. */
  fetchImpl?: typeof fetch;
  /** Injectable storage (defaults to `sessionStorage`, with an in-memory fallback). */
  storage?: OidcStorage;
  /** Injectable clock (ms since epoch) for tests. */
  now?: () => number;
  /** Injectable navigation hook (defaults to `window.location.assign`). */
  navigate?: (url: string) => void;
}

export interface OidcStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

interface BrowserLocationLike {
  href?: string;
  assign(url: string): void;
}

function browserLocation(): BrowserLocationLike | undefined {
  return (globalThis as { location?: BrowserLocationLike }).location;
}

export interface OidcTokens {
  accessToken: string;
  refreshToken?: string;
  idToken?: string;
  /** Epoch milliseconds at which the access token expires. */
  expiresAt: number;
  tokenType: string;
}

export interface OidcAuthClient {
  /** Returns a valid access token (refreshing when near expiry) or null when signed out. */
  getAccessToken(): Promise<string | null>;
  /** Starts the authorization code + PKCE redirect flow. */
  login(): Promise<void>;
  /** Completes the flow from the current callback URL, returning the established session. */
  handleCallback(callbackUrl?: string): Promise<OidcTokens>;
  /** True when a session is cached and still usable (or refreshable). */
  isAuthenticated(): boolean;
  /** Clears the local session. */
  logout(): void;
}

interface PendingTransaction {
  state: string;
  codeVerifier: string;
  createdAt: number;
}

interface TokenEndpointResponse {
  access_token?: unknown;
  refresh_token?: unknown;
  id_token?: unknown;
  expires_in?: unknown;
  token_type?: unknown;
  error?: unknown;
  error_description?: unknown;
}

const TX_STORAGE_KEY = 'adorzia.oidc.tx';
const SESSION_STORAGE_KEY = 'adorzia.oidc.session';
const TX_TTL_MS = 10 * 60 * 1000;

function memoryStorage(): OidcStorage {
  const values = new Map<string, string>();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => {
      values.set(key, value);
    },
    removeItem: (key) => {
      values.delete(key);
    },
  };
}

function defaultStorage(): OidcStorage {
  try {
    const candidate = (globalThis as { sessionStorage?: OidcStorage }).sessionStorage;
    if (candidate) return candidate;
  } catch {
    // Storage may be unavailable (private mode or sandboxed iframes).
  }
  return memoryStorage();
}

function base64UrlEncode(bytes: Uint8Array): string {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function randomUrlSafeString(byteLength = 32): string {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return base64UrlEncode(bytes);
}

export async function createCodeChallenge(codeVerifier: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(codeVerifier));
  return base64UrlEncode(new Uint8Array(digest));
}

export function buildAuthorizeUrl(input: {
  authorizeEndpoint: string;
  clientId: string;
  redirectUri: string;
  scope: string;
  state: string;
  codeChallenge: string;
}): string {
  const url = new URL(input.authorizeEndpoint);
  url.searchParams.set('response_type', 'code');
  url.searchParams.set('client_id', input.clientId);
  url.searchParams.set('redirect_uri', input.redirectUri);
  url.searchParams.set('scope', input.scope);
  url.searchParams.set('state', input.state);
  url.searchParams.set('code_challenge', input.codeChallenge);
  url.searchParams.set('code_challenge_method', 'S256');
  return url.toString();
}

function parseTokenResponse(payload: TokenEndpointResponse, now: number): OidcTokens {
  if (typeof payload.access_token !== 'string' || !payload.access_token) {
    const detail =
      typeof payload.error_description === 'string'
        ? payload.error_description
        : typeof payload.error === 'string'
          ? payload.error
          : 'missing access_token';
    throw new Error(`OIDC token request failed: ${detail}`);
  }
  const expiresIn = typeof payload.expires_in === 'number' ? payload.expires_in : 60;
  const tokens: OidcTokens = {
    accessToken: payload.access_token,
    expiresAt: now + expiresIn * 1000,
    tokenType: typeof payload.token_type === 'string' ? payload.token_type : 'Bearer',
  };
  if (typeof payload.refresh_token === 'string') tokens.refreshToken = payload.refresh_token;
  if (typeof payload.id_token === 'string') tokens.idToken = payload.id_token;
  return tokens;
}

export function createOidcAuthClient(options: OidcClientOptions): OidcAuthClient {
  const issuer = options.issuer.replace(/\/+$/, '');
  const authorizeEndpoint = `${issuer}/protocol/openid-connect/auth`;
  const tokenEndpoint = `${issuer}/protocol/openid-connect/token`;
  const endSessionEndpoint = `${issuer}/protocol/openid-connect/logout`;
  const scope = options.scope ?? 'openid profile email';
  const fetchImpl = options.fetchImpl ?? fetch;
  const storage = options.storage ?? defaultStorage();
  const now = options.now ?? (() => Date.now());
  const navigate =
    options.navigate ??
    ((url: string) => {
      browserLocation()?.assign(url);
    });

  let refreshInflight: Promise<string | null> | undefined;

  function readSession(): OidcTokens | null {
    const raw = storage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw) as Partial<OidcTokens>;
      if (typeof parsed.accessToken !== 'string' || typeof parsed.expiresAt !== 'number') return null;
      const session: OidcTokens = {
        accessToken: parsed.accessToken,
        expiresAt: parsed.expiresAt,
        tokenType: typeof parsed.tokenType === 'string' ? parsed.tokenType : 'Bearer',
      };
      if (typeof parsed.refreshToken === 'string') session.refreshToken = parsed.refreshToken;
      if (typeof parsed.idToken === 'string') session.idToken = parsed.idToken;
      return session;
    } catch {
      return null;
    }
  }

  function writeSession(tokens: OidcTokens | null): void {
    if (tokens) storage.setItem(SESSION_STORAGE_KEY, JSON.stringify(tokens));
    else storage.removeItem(SESSION_STORAGE_KEY);
  }

  async function requestToken(body: URLSearchParams): Promise<OidcTokens> {
    const response = await fetchImpl(tokenEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' },
      body,
    });
    const payload = (await response.json().catch(() => ({}))) as TokenEndpointResponse;
    if (!response.ok) {
      throw new Error(
        `OIDC token request failed (${response.status}): ${
          typeof payload.error_description === 'string' ? payload.error_description : 'request rejected'
        }`,
      );
    }
    return parseTokenResponse(payload, now());
  }

  async function refresh(session: OidcTokens): Promise<string | null> {
    if (!session.refreshToken) return null;
    if (!refreshInflight) {
      refreshInflight = requestToken(
        new URLSearchParams({
          grant_type: 'refresh_token',
          client_id: options.clientId,
          refresh_token: session.refreshToken,
        }),
      )
        .then((tokens) => {
          if (!tokens.refreshToken) tokens.refreshToken = session.refreshToken;
          writeSession(tokens);
          return tokens.accessToken;
        })
        .catch(() => {
          writeSession(null);
          return null;
        })
        .finally(() => {
          refreshInflight = undefined;
        });
    }
    return refreshInflight;
  }

  return {
    async getAccessToken(): Promise<string | null> {
      const session = readSession();
      if (!session) return null;
      if (session.expiresAt - now() > 30_000) return session.accessToken;
      return refresh(session);
    },

    async login(): Promise<void> {
      const state = randomUrlSafeString();
      const codeVerifier = randomUrlSafeString(64);
      const tx: PendingTransaction = { state, codeVerifier, createdAt: now() };
      storage.setItem(TX_STORAGE_KEY, JSON.stringify(tx));
      const url = buildAuthorizeUrl({
        authorizeEndpoint,
        clientId: options.clientId,
        redirectUri: options.redirectUri,
        scope,
        state,
        codeChallenge: await createCodeChallenge(codeVerifier),
      });
      navigate(url);
    },

    async handleCallback(callbackUrl?: string): Promise<OidcTokens> {
      const current = callbackUrl ?? browserLocation()?.href;
      if (!current) throw new Error('A callback URL is required to complete login');
      const url = new URL(current);
      const error = url.searchParams.get('error');
      if (error) throw new Error(`OIDC authorization failed: ${error}`);
      const code = url.searchParams.get('code');
      const state = url.searchParams.get('state');
      if (!code || !state) throw new Error('OIDC callback is missing code or state');

      const rawTx = storage.getItem(TX_STORAGE_KEY);
      if (!rawTx) throw new Error('No pending OIDC transaction found');
      storage.removeItem(TX_STORAGE_KEY);
      const tx = JSON.parse(rawTx) as PendingTransaction;
      if (tx.state !== state) throw new Error('OIDC state mismatch');
      if (now() - tx.createdAt > TX_TTL_MS) throw new Error('OIDC transaction expired');

      const tokens = await requestToken(
        new URLSearchParams({
          grant_type: 'authorization_code',
          client_id: options.clientId,
          code,
          redirect_uri: options.redirectUri,
          code_verifier: tx.codeVerifier,
        }),
      );
      writeSession(tokens);
      return tokens;
    },

    isAuthenticated(): boolean {
      const session = readSession();
      if (!session) return false;
      return session.expiresAt > now() || Boolean(session.refreshToken);
    },

    logout(): void {
      const session = readSession();
      writeSession(null);
      storage.removeItem(TX_STORAGE_KEY);
      const location = browserLocation();
      if (location) {
        const url = new URL(endSessionEndpoint);
        url.searchParams.set('client_id', options.clientId);
        url.searchParams.set('post_logout_redirect_uri', options.redirectUri);
        if (session?.idToken) url.searchParams.set('id_token_hint', session.idToken);
        location.assign(url.toString());
      }
    },
  };
}
