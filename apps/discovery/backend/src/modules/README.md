# Backend Modules

This directory hosts domain modules. No business modules exist yet — only the
`auth` probe module that exercises Keycloak token verification.

## Domain-Driven module layout

Every future business module follows the same internal structure:

```
modules/<module-name>/
├── domain/
│   ├── entities/            # Rich entities and aggregate roots
│   ├── value-objects/       # Validated, immutable values
│   ├── events/              # Domain event definitions (payload contracts)
│   └── repositories/        # Repository interfaces (ports)
├── application/
│   ├── use-cases/           # One folder per use case (command/query handlers)
│   ├── services/            # Cross-use-case application services
│   └── ports/               # Ports for external collaborators (storage, events)
├── infrastructure/
│   ├── repositories/        # Prisma-backed repository implementations
│   ├── mappers/             # Persistence <-> domain mapping
│   └── providers/           # S3, Redis, RabbitMQ adapters specific to the module
└── presentation/
    ├── routes/              # Express routers mounted under /api/v1
    ├── controllers/         # HTTP handlers delegating to use cases
    └── validators/          # Zod schemas for request payloads and params
```

## Rules

- Dependencies point inward: `presentation -> application -> domain`; infrastructure
  implements ports declared by `domain`/`application` and is wired at composition time.
- A service owns exactly one PostgreSQL database. Never query another domain's database.
- Cross-domain communication happens via events on the `adorzia.events` topic exchange
  (`src/events`) using envelopes from `@adorzia/event-contracts`; reliable publications
  should use the transactional outbox pattern.
- Validate every external input with Zod schemas from `@adorzia/validation`.
- Publish/route handlers return the standard envelope (`src/utils/http.ts`).
