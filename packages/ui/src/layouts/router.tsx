import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';

import type { BreadcrumbItem, NavItem, NavSection } from './types.js';

export const ROOT_PATH = '/';

/** Normalises a route path to a leading-slash, no-trailing-slash form. */
export function normalizePath(raw: string | null | undefined): string {
  if (!raw) return ROOT_PATH;
  let value = raw.trim();
  // Accept "#/creative/projects" and "creative/projects" as well as "/creative".
  if (value.startsWith('#')) value = value.slice(1);
  value = value.split(/[?#]/)[0] ?? '';
  if (!value) return ROOT_PATH;
  if (!value.startsWith('/')) value = `/${value}`;
  value = value.replace(/\/{2,}/g, '/');
  if (value.length > 1) value = value.replace(/\/+$/, '');
  return value || ROOT_PATH;
}

/** Converts an app-relative route path into a hash href for static deployments. */
export function toHashPath(path: string): string {
  return `#${normalizePath(path)}`;
}

export function isExternalHref(to: string): boolean {
  return (
    /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(to) ||
    (to.startsWith('#') && !to.startsWith('#/'))
  );
}

/**
 * Nested active-route check: a nav item stays active while the current path
 * is the item's route or any descendant route beneath it.
 */
export function isPathActive(
  currentPath: string,
  targetPath: string,
  exact = false,
): boolean {
  const current = normalizePath(currentPath);
  const target = normalizePath(targetPath);
  if (target === ROOT_PATH) return current === ROOT_PATH;
  if (current === target) return true;
  if (exact) return false;
  return current.startsWith(`${target}/`);
}

export function readHashPath(): string {
  if (typeof window === 'undefined') return ROOT_PATH;
  return normalizePath(window.location.hash);
}

export interface NavigateOptions {
  replace?: boolean;
}

export interface RouterValue {
  path: string;
  navigate: (to: string, options?: NavigateOptions) => void;
}

function setHash(to: string, options?: NavigateOptions): void {
  if (typeof window === 'undefined') return;
  const hash = toHashPath(to);
  if (options?.replace) {
    window.history.replaceState(null, '', hash);
  } else if (window.location.hash !== hash) {
    window.location.hash = hash;
  }
}

const RouterContext = createContext<RouterValue>({
  path: ROOT_PATH,
  navigate: (to, options) => setHash(to, options),
});

export interface RouterProviderProps {
  children: ReactNode;
  /** Explicit path, useful for tests and server rendering. */
  initialPath?: string;
  /** Route used when the location hash is empty. */
  defaultPath?: string;
}

function readInitialPath(
  initialPath: string | undefined,
  defaultPath: string | undefined,
): string {
  if (initialPath) return normalizePath(initialPath);
  if (typeof window === 'undefined') {
    return normalizePath(defaultPath ?? ROOT_PATH);
  }
  if (!window.location.hash) {
    return normalizePath(defaultPath ?? ROOT_PATH);
  }
  return readHashPath();
}

/** Dependency-free hash router shared by the Adorzia workspace apps. */
export function RouterProvider({
  children,
  initialPath,
  defaultPath,
}: RouterProviderProps) {
  const [path, setPath] = useState(() =>
    readInitialPath(initialPath, defaultPath),
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    function sync() {
      setPath(readHashPath());
    }
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!window.location.hash && path !== ROOT_PATH) {
      window.history.replaceState(null, '', toHashPath(path));
    }
  }, [path]);

  const navigate = useCallback((to: string, options?: NavigateOptions) => {
    const next = normalizePath(to);
    setPath(next);
    setHash(next, options);
  }, []);

  const value = useMemo<RouterValue>(
    () => ({ path, navigate }),
    [path, navigate],
  );

  return (
    <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
  );
}

export function useRouter(): RouterValue {
  return useContext(RouterContext);
}

export function useAppPath(): string {
  return useContext(RouterContext).path;
}

export function useNavigate(): RouterValue['navigate'] {
  return useContext(RouterContext).navigate;
}

export interface LinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
  replace?: boolean;
}

/** Route-aware anchor that renders a hash href and intercepts plain clicks. */
export function Link({
  to,
  replace,
  onClick,
  children,
  ...rest
}: LinkProps) {
  const navigate = useNavigate();

  if (isExternalHref(to)) {
    return (
      <a href={to} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    navigate(to, { replace });
  }

  return (
    <a href={toHashPath(to)} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

export interface NavResolution {
  section?: NavSection;
  trail: NavItem[];
}

function collectItemTrail(items: readonly NavItem[], path: string): NavItem[] {
  let best: NavItem[] = [];
  for (const item of items) {
    const childTrail = item.children
      ? collectItemTrail(item.children, path)
      : [];
    const selfMatches = isPathActive(path, item.to);
    if (!selfMatches && childTrail.length === 0) continue;

    const candidate = [item, ...childTrail];
    const bestLast = best[best.length - 1];
    const candidateLast = candidate[candidate.length - 1];
    const longer = candidate.length > best.length;
    const deeperTie =
      candidate.length === best.length &&
      candidateLast !== undefined &&
      bestLast !== undefined &&
      candidateLast.to.length > bestLast.to.length;
    if (longer || deeperTie) best = candidate;
  }
  return best;
}

/** Resolves the section and nested nav trail that match the active path. */
export function resolveNavTrail(
  sections: readonly NavSection[],
  path: string,
): NavResolution {
  let resolved: NavResolution = { trail: [] };
  let resolvedLast: NavItem | undefined;

  for (const section of sections) {
    const trail = collectItemTrail(section.items, path);
    const candidateLast = trail[trail.length - 1];
    if (!candidateLast) continue;
    const longer = trail.length > resolved.trail.length;
    const deeperTie =
      trail.length === resolved.trail.length &&
      resolvedLast !== undefined &&
      candidateLast.to.length > resolvedLast.to.length;
    if (longer || deeperTie) {
      resolved = { section, trail };
      resolvedLast = candidateLast;
    }
  }

  return resolved;
}

/** Builds breadcrumbs from the navigation hierarchy for a route path. */
export function buildBreadcrumbs(
  sections: readonly NavSection[],
  path: string,
  fallbackLabel?: string,
): BreadcrumbItem[] {
  const { section, trail } = resolveNavTrail(sections, path);
  const crumbs: BreadcrumbItem[] = [];
  if (section) crumbs.push({ label: section.title });
  trail.forEach((item, index) => {
    const isLast = index === trail.length - 1;
    crumbs.push(isLast ? { label: item.label } : { label: item.label, to: item.to });
  });
  if (crumbs.length === 0 && fallbackLabel) {
    crumbs.push({ label: fallbackLabel });
  }
  return crumbs;
}

/** Returns the nearest nav item (deepest match) for a route path. */
export function findActiveNavItem(
  sections: readonly NavSection[],
  path: string,
): NavItem | undefined {
  const { trail } = resolveNavTrail(sections, path);
  return trail[trail.length - 1];
}

/** Maps the root path onto an app's default route. */
export function resolveAppPath(
  path: string,
  defaultPath: string,
): string {
  const normalized = normalizePath(path);
  return normalized === ROOT_PATH ? normalizePath(defaultPath) : normalized;
}

export interface RouteRecord {
  path: string;
}

/**
 * Resolves the active route record for a path. Exact matches win; otherwise
 * the deepest parent route is returned so nested child routes stay rendered
 * within their section, with a root route as the final fallback.
 */
export function matchRoute<T extends RouteRecord>(
  routes: readonly T[],
  currentPath: string,
): T | undefined {
  const current = normalizePath(currentPath);
  const exact = routes.find(
    (route) => normalizePath(route.path) === current,
  );
  if (exact) return exact;

  let best: T | undefined;
  let bestLength = -1;
  for (const route of routes) {
    const target = normalizePath(route.path);
    if (
      target !== ROOT_PATH &&
      current.startsWith(`${target}/`) &&
      target.length > bestLength
    ) {
      best = route;
      bestLength = target.length;
    }
  }
  return best ?? routes.find((route) => normalizePath(route.path) === ROOT_PATH);
}
