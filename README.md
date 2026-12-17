# StayDesk — PG & Hostel Management Platform

A full-stack PG (Paying Guest) and Hostel management application built with **React**, **TypeScript**, **Tailwind CSS**, **Node.js Express**, **Native SQLite (`node:sqlite`)**, and **JWT Authentication**.

## 📂 Project Organization

One repository, one folder per product surface. Work on a single area by staying inside its folder; shared code lives in `packages/`.

| Folder | What it is | Status |
|--------|------------|--------|
| **[backend/](./backend)** | Express + SQLite API, DDL/migrations, seed data, API reference and backend tests. Everything server-side lives here. | 🖥️ Active |
| **[mobile/](./mobile)** | Expo / React Native app for owners, staff and tenants (forest-green theme). | ⭐ Active |
| **[web/](./web)** | Vite + React + Tailwind web portal that the API can serve from `web/dist`. | 🌐 Active |
| **[saas-console/](./saas-console)** | Platform-operator console (Vite + React) for the StayDesk team. | 🌐 Active |
| **[packages/](./packages)** | `@staydesk/shared` (domain types, Zod schemas, money helpers) and `@staydesk/api-client` (typed endpoint client) used by backend, web, console and mobile. | 🔧 Shared |
| **[docs/](./docs)** | Project documentation, grouped by purpose (see below). | 📚 Docs |
| **[archive/](./archive)** | Frozen snapshots of the earlier `MobileAppSourceCode` and `SaasConsoleSourceCodes` layouts. Read-only reference, excluded from tests and builds. | 🗂️ Archived |
| **[.github/](./.github)** | CI workflow (typecheck, tests, builds, mobile lint). | ⚙️ Tooling |

The original legacy website is kept as a standalone project one level up (`../LegacyWebsiteSourceCode`), outside this repository.

### Folder guide

**`backend/`**
- `api/` – the server: `index.ts` (entry), `app.ts`, `config.ts`, `routes/` (HTTP routes, no SQL), `http/` (middleware, validation, errors), `adapters/` (email/SMS/push/storage), domain repositories (`rooms.ts`, `tenants.ts`, `payments.ts`, …), `seed.ts`, and `test/` (unit and black-box integration tests).
- `database/` – everything schema-related: `db.ts` (connection, core DDL, `initDb()`), `moduleSchemas.ts` (DDL for invitations, applications, operators, password resets, push tokens and idempotency keys), `migrations.ts` (data migrations), `schema.sql` (complete generated DDL, 22 tables plus indexes and triggers) and `exportSchema.ts` (regenerates it with `npm run db:schema`).
- `data/` – local SQLite files (`staydesk.db`); git-ignored.
- `docs/API.md` – endpoint reference, kept in sync with the routes by a test.

**`mobile/`** – `src/app` (Expo Router screens by role), `src/components`, `src/theme.ts` (colour palette), `src/i18n`, `src/lib`, `assets/`, `.maestro/` (UI flows), `eas.json` (build profiles).

**`web/`** – `src/` (`pages/` for admin, tenant and superadmin portals, `components/`, `context/`, `services/`), plus Vite and Tailwind config.

**`saas-console/`** – small operator-only app (`src/main.tsx`, `src/api.ts`) running on port 5174.

**`docs/`** – `architecture/` (structure, phases, roles, discovery notes), `guides/` (developer quickstart, quick reference), `release/` (store listing, privacy policy, checklists), `history/` (past reorganisation and migration reports). Files ending in `_OldLayoutConfiguration` were written for the pre-reorganisation layout (`apps/`, `MobileAppSourceCode/`, …) and are kept for history; this README is the source of truth for the current structure.

### Quick commands (run from this folder)

| Task | Command |
|------|---------|
| Install everything | `npm install` |
| API + web together | `npm run dev` (API `:5000`, web `:5173`) |
| API only / web only | `npm run dev:server` / `npm run dev:client` |
| Operator console | `npm run dev:saas` (`:5174`) |
| Mobile app | `npm start --workspace staydesk-mobile` |
| Regenerate DDL | `npm run db:schema` |
| Typecheck + tests + builds | `npm run ci` |

**Current backend stack:** Node.js with native TypeScript type stripping, TypeScript, Express, SQLite via `node:sqlite` (file-backed, WAL), Zod request validation, JWT/bcrypt authentication, and Vitest. PostgreSQL is not currently connected; the existing SQLite data and seed dataset are used during development.

---

## Architecture Overview

StayDesk is being modernized from a static prototype; production hardening is still in progress:

```
├── web/src/                # Web portal
│   ├── components/         # Reusable UI components & modals (ReceiptModal, RoomModal, TenantModal, etc.)
│   ├── context/            # Global Auth & Multi-Property Context
│   ├── pages/
│   │   ├── SignIn.tsx      # Role-based account selection, sign-in, and signup screens
│   │   ├── admin/          # Admin Management Suite (Dashboard, Rooms, Tenants, Rent, Reminders, Expenses, Complaints, Notices, Backup)
│   │   ├── tenant/         # Resident Tenant Portal (My Stay, Rent status, Roommate directory with privacy consent, Receipts, Maintenance)
│   │   └── superadmin/     # Super Admin Platform Console (Properties, Admins, Ecosystem metrics, Security audit logs)
│   ├── services/api.ts     # Type-safe API client with JWT Bearer auth
│   └── types.ts            # Domain TypeScript models
├── backend/api/           # Express API source
│   ├── index.ts            # Entry point: DB init, optional demo seeding, listen, graceful shutdown
│   ├── app.ts              # createApp(): request context, /api/v1 + /api router, static files, error handlers
│   ├── config.ts           # Validated environment configuration
│   ├── http/               # Zod schemas, middleware, request IDs/logging, idempotency, pagination, error handlers
│   ├── routes/             # Route modules by domain (no SQL; they call repositories)
│   ├── adapters/           # Email/SMS/push/file-storage interfaces with local implementations
│   ├── clock.ts, money.ts  # Injectable time; integer-paise money helpers
│   ├── (db.ts and migrations.ts now live in backend/database/)
│   ├── auth.ts             # Password hashing, JWT access tokens, role/permission/property middleware
│   ├── refreshTokens.ts    # Rotating refresh-token sessions with reuse detection
│   ├── idempotency.ts      # Idempotency-key store
│   ├── audit.ts            # Audit-log reads
│   ├── rateLimit.ts        # In-memory failed-attempt throttle (sign-in, password change, signup)
│   ├── admins.ts, properties.ts, operations.ts, users.ts  # Write-side repositories
│   ├── rooms.ts, tenants.ts, payments.ts, transactions.ts # Domain workflows
│   ├── transactions.ts     # Shared SQLite transaction handling
│   ├── queries.ts          # Typed SQLite repository queries
│   ├── seed.ts             # Development seed dataset
│   ├── test/               # Unit tests plus a black-box API integration test
├── backend/database/      # db.ts (connection + core DDL), moduleSchemas.ts, migrations.ts, schema.sql, exportSchema.ts
├── mobile/                # Expo mobile application
├── saas-console/          # Platform-operator console
├── packages/api-client/   # Shared API endpoint client
├── packages/shared/       # Shared domain types and validation
├── backend/data/          # Existing local SQLite database (ignored by Git)
└── web/dist/              # Production-optimized web bundle generated by Vite
```

---

## Application Capabilities

1. **Role-Based Access Control (RBAC)**:
   - **Super Admin**: Platform-wide metrics, manage and create properties, assign admins, audit log stream.
   - **Admin**: Multi-property switcher (`property_id` isolation), occupancy analytics, visual room & bed matrix, tenant check-in/check-out with bed freeing, monthly rent billing ledger, partial payments, instant PDF/printable receipts, WhatsApp rent reminders, expense tracking, net cash flow, maintenance tickets, and announcements.
   - **Resident Tenant**: Personal stay summary, monthly rent status, UPI payment submission (held for admin verification, receipt issued on approval), privacy-protected roommate view (phone number hidden unless the roommate opted in to sharing), payment ledger with receipt reprint, maintenance ticket submission, PG notices.

2. **Property Isolation**:
   - Each property has one assigned Admin (one Admin per property); a Super Admin manages all properties.
   - Every database query strictly validates the admin's assigned property.

3. **Room & Bed Integrity**:
   - Dynamic bed capacity validation prevents over-allocation and duplicate bed assignments.
   - Checking out a tenant frees the bed for new allocation while retaining the full financial and stay ledger.

4. **Interim file-backed database (`node:sqlite`)**:
   - Fully ACID-compliant SQLite storage with WAL (Write-Ahead Logging) mode and foreign keys enabled.
   - Stored on disk in `backend/data/staydesk.db` by default.

---

## Default Accounts & Credentials

| Role | Email | Password | Scope |
|---|---|---|---|
| **Admin** | `admin@staydesk.in` | `Admin@123` | Assigned property (*Demo Property*) |
| **Resident Tenant** | `arun@staydesk.in` | `Tenant@123` | Room 101, Bed A (*Demo Property*) |
| **Super Admin** | `superadmin@staydesk.in` | `SuperAdmin@123` | Platform Overview & Property Creation |

The public account screens use `/admin/sign-in`, `/tenant/sign-in`, `/super-admin/sign-in`, `/adminsignup`, `/superadminsignup`, and `/tenantsignup`. Signup forms currently validate in the browser only; they do not create accounts or send approval requests.

---

## Development & Production Commands

### 1. Run Development Server (Concurrent API + Vite HMR)
```bash
npm run dev
```
- API Server runs at `http://localhost:5000`
- Vite Web Dev Server runs at `http://localhost:5173` (with `/api` proxy)

### 2. Build Production Bundle
```bash
npm run build
```
Builds the web bundle and outputs it to `web/dist/`.

### 3. Check backend types and tests
```bash
npm run ci        # typecheck + tests + client build (also runs in GitHub Actions)
```
The full endpoint reference is in [backend/docs/API.md](./backend/docs/API.md).
Tenant search rejects repeated or structured `q` values, tenant receipt requests conceal other tenants' payment IDs, and room, expense and notice creation reports missing properties as 404 to superadmins.
The bare legacy `/api` path returns the API JSON 404 rather than the web app.
Staff can review tenant stay requests; approval records a decision only and does not change occupancy.
Mobile users can update their profile name and phone. The tenant ledger shows approved payments and estimates past rent using the current rent.
Tenants and admins can request account-deletion review by a Super Admin. Reviewing a request does not delete the account or its data.
Property invitation management, tenant applications (email verification, identity check, approval with bed assignment), emailed password reset and a separate platform-operator realm are implemented; they need `EMAIL_PROVIDER=smtp` (`SMTP_URL`, `EMAIL_FROM`) and return 503 until it is configured. Push notifications use `PUSH_PROVIDER=expo` plus a build with Firebase and an EAS project ID. Create the first operator on the server with `npm run operator:create -- <email> "<name>"`; run the operator console with `npm run dev:saas`.

### 4. Run the API
```bash
npm start
```
Starts the Express API on port 5000, serving the REST API and the web bundle from `web/dist/` when present. Configure `JWT_SECRET` before startup (see `.env.example` for all variables, including sign-in lockout settings `AUTH_MAX_FAILED_ATTEMPTS`/`AUTH_LOCKOUT_MINUTES` and `TRUST_PROXY`). `GET /api/health` reports liveness and `GET /api/health/ready` checks database connectivity. The server shuts down gracefully on SIGINT/SIGTERM, and demo seeding is refused when `NODE_ENV=production`. SQLite is the interim development database; production readiness remains a future phase.

### 5. Password handling
- Signed-in users change their password from the profile screen (other sessions are signed out).
- Tenants get a one-time temporary password at check-in or when staff reset it; Admin passwords are reset by a Super Admin. Emailed self-service reset codes need an email provider and are not available yet.

### 6. Mobile app (Expo / React Native)
```bash
npm install               # install all workspaces from the root lockfile
npm run dev:server        # API on :5000
npm start --workspace staydesk-mobile
```
The mobile app in [`mobile`](./mobile/README.md) is intended to replace the existing Vite web client, which remains available for now. It uses the same `/api/v1` API; set `EXPO_PUBLIC_API_URL` for physical devices. When using `expo start --web` against a local API, add the Expo web origin (`http://localhost:8081`) to `CORS_ORIGINS`. The separate SaaS-owner console lives in `saas-console/`.

The mobile sign-in and dashboards are being visually aligned with the existing web design; see
the [mobile README](./mobile/README.md) for role navigation and remaining device review.
The mobile app also has EAS profiles for an internal APK and a production Android App Bundle;
configure the API URL, Expo project, and signing credentials before using them.

The root npm workspace shares the API client and schemas with mobile. `.npmrc` uses npm's shallow install strategy so Expo's Metro dependencies stay resolvable within the mobile workspace while the legacy web app keeps React 18 and mobile keeps React 19.

### Hosting for remote testing

The mobile app needs a reachable HTTPS API URL, baked into the build as
`EXPO_PUBLIC_API_URL=https://YOUR_HOST/api/v1`. The Android emulator default
`10.0.2.2` cannot reach your computer from colleagues' phones.

InstaBox can publish a running server's port with an HTTPS URL (see its
[port documentation](https://instabox.sh/docs/access/ports)). Publishing port
5000 yields a host URL; append `/api/v1`, and check `/api/v1/health` before
building the APK. A public port exposes the service to the internet; do not
use demo credentials or real personal/financial data while production
hardening and a secure initial-account bootstrap remain incomplete.

For any eventual deployment, run one API instance under a process supervisor,
store the SQLite database on persistent storage, use SQLite-aware backups
stored separately and test restores, protect environment secrets, and configure
the proxy and web CORS origins appropriately. Confirm provider persistence,
idle-pause behaviour, and backups for the chosen plan. Production seeding is
disabled; an initial production admin provisioning process is not yet provided.

---

## Verification & Acceptance Checklist

- [x] Secure admin and tenant authentication with JWT and bcrypt password hashing.
- [x] Multi-property data isolation enforced on every query.
- [x] Room capacity validation and prevention of duplicate bed assignments.
- [x] Monthly rent ledger with partial payments and outstanding balance calculation.
- [x] Printable official payment receipts with receipt number and breakdown.
- [x] One-click WhatsApp rent reminder links with pre-filled messages.
- [x] Categorized expense tracking and net cash flow calculations.
- [x] Tenant check-out workflow that frees beds while preserving payment history.
- [x] Roommate privacy: phone numbers hidden unless consent was explicitly recorded.
- [x] Maintenance complaint ticketing workflow.
- [x] Notice board announcements.
- [x] JSON database export archive.
