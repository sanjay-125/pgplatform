# pgplatform Monorepo Structure

This is a TypeScript monorepo containing the **StayDesk** PG & Hostel Management Platform.

## 📂 Directory Organization

### Core Applications (`/apps`)

```
apps/
├── api/              # Backend Express API server
│                     # - Entry: index.ts, app.ts
│                     # - Database: SQLite with migrations
│                     # - Auth: JWT + bcrypt
│                     # - API Routes: /api/v1 endpoints
│
├── mobile/           # React Native mobile application (Expo)
│                     # - Platforms: iOS, Android
│                     # - Entry: app.json, app.config.js
│
├── saas-web/         # Operator console (SaaS web app)
│                     # - Vite + React + TypeScript
│                     # - Entry: index.html, src/main.tsx
│                     # - Config: vite.config.ts, tailwind.config.js
│
└── docs/             # Project documentation
                      # - Architecture notes, guides
```

### Shared Code (`/packages`)

```
packages/
├── @staydesk/shared/     # Shared types, validators, utilities
├── @staydesk/api-client/ # Type-safe API client library
└── other-shared-libs/    # Additional shared modules
```

### Main Web Application (Root)

```
pgplatform/
├── src/              # Main web portal React components & pages
│                     # - Entry: src/main.tsx
│                     # - Pages: admin/, tenant/, superadmin/
│
├── public/           # Static assets served by Vite
├── index.html        # HTML entry point for main web app
├── vite.config.ts    # Vite config for main web app
├── tsconfig.json     # TypeScript config (workspace root)
├── package.json      # Workspace root (npm workspaces defined)
└── tailwind.config.js # Tailwind CSS config
```

### Source Code Archives (Reference/Backup)

These folders contain archived versions of the source code as reference and backup:

```
pgplatform/
├── LegacyWebsiteSourceCode/   # 📂 Original web portal (archived reference)
│                               # Status: Merged into main app
│                               # Note: Keep for reference, do NOT use in builds
│
├── MobileAppSourceCode/        # 📂 Mobile app source (reference backup)
│                               # Note: Contains node_modules - not needed for builds
│
└── SaasConsoleSourceCodes/     # 📂 SaaS console source (reference backup)
                                # Note: Merged into apps/saas-web
                                # Status: Reference copy
```

### Build & Distribution

```
pgplatform/
├── dist/             # Built output for main web app
├── dist-saas/        # Built output for SaaS console
└── node_modules/     # Monorepo dependencies (all workspaces)
```

## 🔄 Monorepo Workflow

### Commands

**Setup:**
```bash
npm install          # Install all workspace dependencies
```

**Development:**
```bash
npm run dev          # Run main web app + backend concurrently
npm run dev:server   # Backend only
npm run dev:client   # Main web app only
npm run dev:saas     # SaaS console only
```

**Build:**
```bash
npm run build        # Build all applications
npm run build:client # Main web app only
npm run build:saas   # SaaS console only
```

**Testing & Quality:**
```bash
npm run typecheck    # TypeScript type checking
npm test             # Run unit tests
npm run ci           # Full CI pipeline (typecheck + test + build)
```

## 📦 Workspace Configuration

The root `package.json` defines npm workspaces:

```json
{
  "workspaces": [
    "apps/mobile",
    "packages/*"
  ]
}
```

**Notes:**
- Main web app (root `src/`) is NOT a separate workspace
- It uses the root `package.json` dependencies
- Backend (apps/api) uses shared dependencies from root
- Mobile app has its own workspace for Expo
- Packages are shared across all apps

## 🗂️ File Organization

### Configuration Files (at root)

| File | Purpose |
|------|---------|
| `package.json` | Workspace root, shared scripts |
| `tsconfig.json` | Workspace TypeScript configuration |
| `vite.config.ts` | Main web app bundler config |
| `tailwind.config.js` | Tailwind CSS configuration |
| `postcss.config.js` | PostCSS configuration |
| `.env.example` | Environment template |
| `README.md` | Project overview |

### Documentation Files

| File | Purpose |
|------|---------|
| `PROJECT_STRUCTURE.md` | Detailed structure explanation |
| `PHASES.md` | Development phases & status |
| `API.md` | API documentation |
| `PROJECT_NOTES.md` | Development notes |
| Others | Reference documents |

## 🚀 For GitHub Push

1. ✅ Root `/apps`, `/packages`, `/docs` folders are properly organized
2. ✅ Configuration files at workspace root
3. ✅ Source code archives kept as reference/backup (can be excluded in `.gitignore`)
4. ✅ Shared dependencies managed via monorepo
5. ✅ Each app has clear entry points

**Recommended `.gitignore` additions:**
```
# Archive reference copies (optional - keep for local reference only)
# LegacyWebsiteSourceCode/
# MobileAppSourceCode/
# SaasConsoleSourceCodes/

# Or keep them but ignore their node_modules:
LegacyWebsiteSourceCode/node_modules/
MobileAppSourceCode/mobile/node_modules/
SaasConsoleSourceCodes/node_modules/
```

## ✅ Verification Checklist

- [x] `/apps` contains all active applications
- [x] `/packages` contains shared libraries
- [x] Root has main web app (`src/`, `public/`, `index.html`)
- [x] Configuration files at workspace root
- [x] Source archives in reference folders
- [x] No critical file conflicts
- [x] All entry points properly configured
- [x] npm workspace config correct

## 📝 Notes

- The monorepo uses npm workspaces (not Lerna or Yarn)
- Each application can have different tech stacks
- Shared code goes in `/packages`
- Backend is under apps/api with Express + SQLite
- Main web and SaaS web share monorepo deps but have separate vite configs
- Mobile app is React Native (Expo)
- Keep source archives for reference but do NOT include in production builds
