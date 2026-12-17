# StayDesk Backend

Everything server-side lives in this folder: the REST API, the database schema (DDL), migrations, seed data, tests and the API reference.

**Stack:** Node.js (native TypeScript type stripping, no build step), Express, SQLite via `node:sqlite` (file-backed, WAL, foreign keys on), Zod validation, JWT + bcrypt auth, Vitest. SQLite is the interim development database; PostgreSQL is not connected yet.

## Folder layout

```
backend/
├── api/                      # The server
│   ├── index.ts              # Entry: initDb(), optional demo seed, listen on PORT, graceful shutdown
│   ├── app.ts                # createApp(): request context, /api/v1 and /api routers, error handlers
│   ├── config.ts             # Validated environment variables (Zod)
│   ├── routes/               # HTTP routes by domain (*.routes.ts) – no SQL, they call repositories
│   ├── http/                 # Middleware, request schemas, errors, pagination, idempotency, request IDs, logger
│   ├── adapters/             # Email / SMS / push / file-storage interfaces with local implementations
│   ├── auth.ts, refreshTokens.ts, rateLimit.ts, accountRecovery.ts   # Authentication and account security
│   ├── users.ts, admins.ts, operators.ts, properties.ts              # Accounts and properties
│   ├── rooms.ts, tenants.ts, applications.ts, invitations.ts         # Rooms, beds, tenants, onboarding
│   ├── payments.ts, operations.ts, deletionRequests.ts, pushTokens.ts# Rent, expenses/complaints/notices, deletion reviews, push tokens
│   ├── queries.ts, transactions.ts, idempotency.ts, audit.ts         # Typed queries, transaction helper, idempotency store, audit log
│   ├── clock.ts, money.ts    # Injectable time; integer-paise money helpers
│   ├── seed.ts, operatorCli.ts  # Demo data and the first-operator CLI
│   └── test/                 # Unit tests and black-box API integration tests (+ helpers/)
├── database/                 # All schema-related code (start here for DDL)
│   ├── db.ts                 # Connection, core table DDL, initDb()
│   ├── moduleSchemas.ts      # DDL for invitations, applications, operators, password resets, push tokens, idempotency keys
│   ├── migrations.ts         # Data migrations (public IDs, updated_at triggers)
│   ├── schema.sql            # GENERATED: complete DDL of the live schema
│   └── exportSchema.ts       # Regenerates schema.sql
├── data/                     # Local SQLite files (staydesk.db, -wal, -shm) – git-ignored
├── docs/API.md               # Endpoint reference (kept in sync with the routes by a test)
└── tsconfig.json
```

Shared types, Zod schemas and the typed API client come from [`../packages`](../packages) (`@staydesk/shared`, `@staydesk/api-client`).

## Database

22 tables: `users`, `properties`, `rooms`, `beds`, `tenants`, `payments`, `expenses`, `complaints`, `notices`, `stay_requests`, `property_sharing_rents`, `audit_logs`, `refresh_tokens`, `idempotency_keys`, `tenant_invitations`, `tenant_applications`, `admin_signup_requests`, `account_deletion_requests`, `app_deletion_requests`, `platform_operators`, `password_resets`, `device_push_tokens`.

- The schema is created by `initDb()` on startup using `CREATE TABLE IF NOT EXISTS`, so it is safe to run repeatedly.
- **Changing the schema:** edit `database/db.ts` (core tables) or `database/moduleSchemas.ts` (feature tables), add a migration in `database/migrations.ts` if existing data must change, then run `npm run db:schema` to refresh `schema.sql`. Never edit `schema.sql` by hand.
- Money is stored as integer paise. Public IDs (UUIDs) are exposed to clients instead of row IDs.

## Running it

Run all commands from the repository root (`pgplatform/`).

| Task | Command |
|------|---------|
| Install | `npm install` |
| Start (production-style) | `npm start` |
| Start with auto-reload | `npm run dev:server` |
| Seed demo data into a fresh DB | `npm run seed` (or set `SEED_DEMO_DATA=true` in `.env`) |
| Create the first platform operator | `npm run operator:create -- <email> "<name>"` |
| Regenerate `schema.sql` | `npm run db:schema` |
| Typecheck | `npm run typecheck` |
| Tests | `npm test` |
| Everything CI runs | `npm run ci` |

The API listens on `http://localhost:5000`. Routes are served under `/api/v1` (and the unversioned `/api`). `GET /api/health` reports liveness and `GET /api/health/ready` checks database connectivity. The API serves JSON only.

## Configuration

Copy [`../.env.example`](../.env.example) to `.env` in the repository root; it is loaded automatically at startup. Variables are validated in `api/config.ts` and the server refuses to start on invalid values.

| Variable | Purpose |
|----------|---------|
| `NODE_ENV`, `PORT` | Runtime mode and port (default 5000) |
| `JWT_SECRET` | Required; at least 32 random characters |
| `DB_PATH` | SQLite file (default `backend/data/staydesk.db`) |
| `CORS_ORIGINS` | Allowed browser origins (default: the operator console, `http://localhost:5174`) |
| `SEED_DEMO_DATA` | `true` seeds a new dev database; refused when `NODE_ENV=production` |
| `AUTH_MAX_FAILED_ATTEMPTS`, `AUTH_LOCKOUT_MINUTES` | Sign-in lockout |
| `ACCESS_TOKEN_MINUTES`, `REFRESH_TOKEN_DAYS` | Token lifetimes (rotating refresh tokens with reuse detection) |
| `TRUST_PROXY` | `true` only behind exactly one trusted reverse proxy |
| `EMAIL_PROVIDER`, `SMTP_URL`, `EMAIL_FROM`, `APP_PUBLIC_URL` | Email delivery (`console` sends nothing; `smtp` is needed for applications and password resets) |
| `SMS_PROVIDER`, `PUSH_PROVIDER`, `STORAGE_PROVIDER` | Notification and file adapters (`console` / `expo` / `local`) |

## Demo accounts (seeded dev data only)

| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@staydesk.in` | `Admin@123` |
| Tenant | `arun@staydesk.in` | `Tenant@123` |
| Super Admin | `superadmin@staydesk.in` | `SuperAdmin@123` |

Never seed or use these in production.

## Testing

Vitest runs everything under `backend/**/*.test.ts` (configured in the root `vitest.config.ts`). Unit tests use in-memory SQLite and an injectable clock; the `api.*.integration.test.ts` files start the real server on a free port with a temporary database. `apiDocs.test.ts` fails when `docs/API.md` and the registered routes drift apart.

## Conventions

- Routes stay thin: validate with Zod, call a repository, return JSON. No SQL in `routes/`.
- Every write that touches several tables goes through `transactions.ts`.
- Mutating endpoints support idempotency keys; sensitive actions are written to `audit_logs`.
- Imports use explicit `.ts` extensions (required by Node's type stripping).
- Update `docs/API.md` whenever a route is added, changed or removed.

See [docs/API.md](./docs/API.md) for the full endpoint reference and the [root README](../README.md) for the whole project.
