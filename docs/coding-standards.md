# Coding standards

## Repository conventions

- TypeScript strict everywhere (`strict`, `noUncheckedIndexedAccess`, `noImplicitOverride`, unused checks — see `packages/typescript-config/base.json`).
- ESM everywhere (`"type": "module"`). Node-side packages use `module`/`moduleResolution: NodeNext`, so **relative imports require explicit `.js` extensions** (`import { env } from './config/env.js'`). React apps use bundler resolution without extensions.
- Node built-ins use the `node:` prefix (`node:crypto`, `node:http`).
- Prettier config at root (`.prettierrc`); ESLint 10 flat config imported from `@adorzia/eslint-config` (`node` for backends/packages/tooling, `react` for frontends).
- Deterministic dependency versions: exact versions for npm dependencies, `workspace:*` for internal packages, lockfile committed. Add dependencies with `corepack pnpm --filter <package> add <dep>@<version>`.

## Workspace packages

- Technical capabilities only — never domain business rules. New shared code must be domain-agnostic.
- Package entry: `src/index.ts` compiled to `dist/` with declarations (`tsc`), `exports` map pointing at `./dist/index.js` and `./dist/index.d.ts`.
- Every package has `build`, `lint`, `typecheck` (and `test` where meaningful) scripts driven by Turborepo; `typecheck`/`test` depend on `^build`.
- Keep runtime dependencies minimal and explicit; peer-facing UI relies on React 19 and Tailwind CSS v4.

## Backend structure (DDD modules)

```
apps/<domain>/backend/src/
├── config/            # service descriptor + Zod-validated env
├── middleware/        # request context, security/CORS, auth, metrics, errors
├── infrastructure/    # database, cache, messaging, storage, logger
├── events/            # reusable publisher/consumer wiring
├── jobs/              # BullMQ queue/worker factories
├── modules/           # bounded contexts (only auth probe today)
│   └── auth/presentation/auth.routes.ts
├── routes/            # composition of ops endpoints + modules
├── utils/             # http envelope helpers, OpenAPI builder
├── types/             # ambient Express augmentation
├── app.ts             # express app assembly
└── server.ts          # process bootstrap and graceful shutdown
```

Future business modules follow `modules/<name>/domain` (entities, value objects, domain events, repository interfaces), `application` (use cases, services, ports), `infrastructure` (Prisma repositories, adapters), `presentation` (routes, controllers, DTO validation) — see `src/modules/README.md` in each backend.

Rules:

- Domain/application layers do not import Express, Prisma or amqplib; infrastructure implements ports declared by inner layers. Presentation translates HTTP ↔ use cases and maps errors through the central error handler.
- Validate environment at startup with Zod (`parseEnv` from `@adorzia/config`) and fail fast with a readable message.
- Never log secrets, tokens or raw credentials; the shared Pino logger redacts sensitive paths. Log structured context (`logger.info({ ... }, 'message')`).
- Always respond with the standard envelope helpers; do not hand-roll response shapes.
- Use UUIDs and UTC (`timestamptz`) for persisted entities.

## Frontend structure

```
apps/<domain>/frontend/src/
├── app/               # App.tsx, domain metadata (DOMAIN)
├── assets/            # Vite-processed static assets
├── components/        # app-level shared components (BrandMark)
├── features/<feature> # feature-local api.ts, hooks/, components/
├── hooks/             # generic hooks (useDocumentTitle)
├── layouts/           # AppShell
├── pages/             # route-level pages (LandingPage)
├── providers/         # AppProviders (TanStack Query)
├── routes/            # AppRoutes
├── services/          # apiClient / gatewayClient instances
├── stores/            # Zustand UI store (useUiStore)
├── styles/            # Tailwind v4 entry + @source of @adorzia/ui
├── types/             # re-exported shared API contract types
├── utils/             # env.ts (Zod-validated VITE_*), format.ts
└── main.tsx
```

Rules:

- Server state lives in TanStack Query hooks under `features/*/hooks`; local UI state in Zustand stores. Do not duplicate server data in Zustand.
- API calls go through `@adorzia/api-client` clients (`services/api.ts`); handle `ApiClientError` with user-readable messages.
- Only `VITE_*` variables are exposed to the browser and validated in `src/utils/env.ts`. Never place secrets in frontend env files.
- Compose styling with Tailwind utilities and shared `@adorzia/ui` primitives (`Button`, `Card`, `Badge`, `cn`); avoid ad-hoc CSS files.
- Every new component/feature ships with a Vitest test where practical (SSR `renderToStaticMarkup` or pure-function tests; no jsdom dependency is installed yet).

## Naming and comments

- Files: kebab-case for multi-word plain TS modules only when matching an ecosystem convention; otherwise existing convention — components PascalCase (`ServiceStatusCard.tsx`), hooks `useX.ts`, utilities camelCase (`env.ts`, `http.ts`).
- Types/interfaces PascalCase; constants `UPPER_SNAKE` only for true constants (`SERVICE`, `EVENT_EXCHANGE`); env access via typed `env` object, never raw `process.env` outside config.
- Comments explain *why* and non-obvious constraints; avoid narrating obvious code.

## Testing

- Vitest: package tests under `packages/*/tests`, backend endpoint tests under `apps/*/backend/tests` (real `node:http` server + `fetch`), frontend tests under `apps/*/frontend/tests` (`renderToStaticMarkup`).
- Tests must be hermetic: no external network or infrastructure required. Auth tests generate local key pairs and serve a local JWKS; backend endpoint tests tolerate `/ready` being 503 when infrastructure is absent.
- Run `corepack pnpm test`; in sandboxed environments set `TMPDIR="$PWD/.tmp"`.

## Git and reviews

- Never commit `.env` files, generated Prisma clients, build output or credentials.
- Keep migrations, Dockerfiles and environment examples in the same change as the code that needs them.
- CI must pass: `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`.
