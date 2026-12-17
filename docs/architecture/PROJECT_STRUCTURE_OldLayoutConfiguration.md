# 📂 pgplatform - Complete Project Structure

## Overview

This monorepo contains all the source code for the StayDesk platform, organized into logical folders for better maintainability and clear separation of concerns.

## Directory Structure

```
pgplatform/
│
├── 📱 MobileAppSourceCode/              ⭐ MOBILE APPLICATION
│   └── mobile/                          React Native/Expo mobile app
│       ├── src/
│       │   ├── app/                    Expo Router screens
│       │   │   ├── (staff)/            Staff routes
│       │   │   ├── (tenant)/           Tenant routes
│       │   │   ├── super/              Super admin routes
│       │   │   └── manage/             Management screens
│       │   ├── components/              Reusable components
│       │   ├── auth/                   Authentication
│       │   ├── i18n/                   Localization
│       │   └── ...
│       ├── package.json
│       ├── app.json                    Expo configuration
│       ├── eas.json                    EAS CLI config
│       └── tsconfig.json
│
├── 📦 LegacyWebsiteSourceCode/          🗂️ ARCHIVED WEB PORTAL
│   ├── src/                            Original React web portal
│   │   ├── pages/
│   │   │   ├── admin/                 Admin portal
│   │   │   ├── tenant/                Tenant portal
│   │   │   └── superadmin/            Super admin portal
│   │   ├── components/                 UI components
│   │   ├── context/                    Auth context
│   │   ├── services/                   API services
│   │   └── utils/
│   ├── packages/                       Shared packages (copy)
│   ├── dist/                           Build output
│   ├── package.json
│   ├── vite.config.ts
│   └── LEGACY_README.md
│
├── 🌐 SaasConsoleSourceCodes/           🌐 SAAS OPERATOR CONSOLE
│   ├── saas-web/                       Operator console app
│   │   ├── src/
│   │   │   └── main.tsx               React entry point
│   │   ├── index.html
│   │   └── vite.config.ts
│   ├── packages/                       Shared packages (copy)
│   ├── dist-saas/                      Build output
│   ├── package.json
│   └── SAAS_README.md
│
├── 🖥️ apps/                            ACTIVE APPLICATIONS
│   ├── api/                            Backend API Server
│   │   ├── index.ts                   Main entry point
│   │   ├── auth.ts                    Authentication
│   │   ├── users.ts                   User management
│   │   ├── properties.ts              Property management
│   │   ├── tenants.ts                 Tenant management
│   │   ├── payments.ts                Payment processing
│   │   ├── operations.ts              Operations
│   │   ├── audit.ts                   Audit logging
│   │   ├── migrations.ts              Database schema
│   │   ├── seed.ts                    Sample data
│   │   ├── http/                      HTTP layer
│   │   ├── routes/                    API routes
│   │   ├── adapters/                  Data adapters
│   │   └── test/                      Tests
│   └── (mobile moved to MobileAppSourceCode/)
│
├── 🔧 packages/                        SHARED PACKAGES
│   ├── shared/                        Utilities & types
│   │   ├── src/
│   │   │   ├── types.ts              Shared types
│   │   │   ├── validators.ts         Zod schemas
│   │   │   └── utils.ts              Helpers
│   │   └── package.json
│   └── api-client/                    API communication
│       ├── src/
│       │   ├── client.ts             API client
│       │   ├── types.ts              API types
│       │   └── endpoints.ts
│       └── package.json
│
├── 💾 backend/
│   └── data/                          SQLite Database
│       ├── staydesk.db
│       ├── staydesk.db-shm
│       └── staydesk.db-wal
│
├── 📂 Utility Folders
│   ├── src/                           (Legacy web - kept for reference)
│   ├── dist/                          Legacy web build
│   ├── dist-saas/                     SaaS console build
│   ├── public/                        Public assets
│   ├── assets/                        Images & icons
│   ├── docs/                          Additional docs
│   └── server/                        Server utilities
│
├── ⚙️ Configuration Files
│   ├── package.json                   Root workspace config
│   ├── package-lock.json              Dependency lock
│   ├── tsconfig.json                  TypeScript config
│   ├── vite.config.ts                 Vite build config
│   ├── tailwind.config.js             Tailwind CSS
│   ├── postcss.config.js              PostCSS config
│   ├── .npmrc                         npm config
│   └── .gitignore                     Git ignore rules
│
├── 📄 Documentation
│   ├── README.md                      Main readme
│   ├── API.md                         API documentation
│   ├── PHASES.md                      Development phases
│   ├── RELEASE_CHECKLIST.md           Release process
│   ├── ROLE_ACCESS_MATRIX.md          Access control
│   ├── PROJECT_NOTES.md               Project notes
│   └── PROJECT_STRUCTURE.md           This file
│
└── 🔐 Git & Environment
    ├── .env.example
    ├── .env.production
    └── .git/                          Git repository with full history
```

---

## 📋 Folder Descriptions

### **MobileAppSourceCode/**
**Status:** ⭐ **ACTIVE**  
**Purpose:** React Native mobile application built with Expo

**What to find:**
- Mobile app source code in `mobile/src/`
- Expo configuration (`app.json`, `eas.json`)
- Mobile-specific dependencies
- Over 60 TypeScript/TSX files

**How to use:**
```bash
cd MobileAppSourceCode/mobile
npm install
npm run build        # Build for production
npm run test         # Run tests
# Or use EAS CLI for Expo builds
```

### **LegacyWebsiteSourceCode/**
**Status:** 🗂️ **ARCHIVED**  
**Purpose:** Original React web portal (kept for reference)

**What to find:**
- Legacy web portal code in `src/`
- Admin, Tenant, and Super Admin portals
- Reusable React components
- Tailwind CSS styling
- Build artifacts in `dist/`

**How to use:**
```bash
cd LegacyWebsiteSourceCode
npm install
npm run dev      # Development server
npm run build    # Production build
```

**Note:** This is archived code. The modern applications use the mobile app and SaaS console instead.

### **SaasConsoleSourceCodes/**
**Status:** 🌐 **ACTIVE**  
**Purpose:** SaaS operator console for platform management

**What to find:**
- Operator console in `saas-web/src/`
- Operator dashboard and metrics
- Deletion request management interface
- Build artifacts in `dist-saas/`

**How to use:**
```bash
cd SaasConsoleSourceCodes
npm install
npm run dev      # Development server on :5174
npm run build    # Production build
```

### **apps/api/**
**Status:** 🖥️ **ACTIVE**  
**Purpose:** Node.js backend API server

**What to find:**
- Express.js server configuration
- Authentication & authorization
- Business logic for all features
- Database migrations
- API routes and endpoints

**How to use:**
```bash
# From pgplatform root
npm run dev:server      # Start API on port 5000
npm run seed            # Seed database
npm run operator:create # Create operator account
npm run start           # Production server
```

### **packages/shared/**
**Status:** 🔧 **SHARED**  
**Purpose:** Shared utilities and type definitions used by all apps

**Contains:**
- TypeScript type definitions
- Zod validation schemas
- Utility functions
- Constants and enums

**Used by:**
- Mobile app
- API server
- Legacy web portal
- SaaS console

### **packages/api-client/**
**Status:** 🔧 **SHARED**  
**Purpose:** API communication library

**Contains:**
- HTTP client
- API endpoint definitions
- Request/response types
- Error handling

**Used by:**
- Mobile app
- Legacy web portal
- SaaS console

---

## 🚀 Development Workflows

### **For Mobile App Development**
```bash
cd pgplatform
npm install
# Mobile-specific work
cd MobileAppSourceCode/mobile
npm run build
```

### **For API Development**
```bash
cd pgplatform
npm install
npm run dev:server    # Start API on :5000
# Make changes to apps/api/
npm run typecheck
npm run test
```

### **For SaaS Console**
```bash
cd pgplatform
npm install
cd SaasConsoleSourceCodes
npm run dev          # Runs on :5174, proxies /api to :5000
```

### **For Legacy Web (Reference)**
```bash
cd pgplatform
npm install
cd LegacyWebsiteSourceCode
npm run dev          # Runs on :5173
```

### **Full Stack Development**
```bash
cd pgplatform
npm install
npm run dev          # Runs API + legacy web together
# In another terminal:
cd pgplatform/MobileAppSourceCode/mobile
# Mobile development as needed
```

---

## 🔄 Shared Package Locations

**Primary location:** `pgplatform/packages/`
- Used by API and mobile app

**Copies in legacy folders:**
- `pgplatform/LegacyWebsiteSourceCode/packages/`
- `pgplatform/SaasConsoleSourceCodes/packages/`

The copies ensure each legacy folder can operate independently if needed.

---

## 💾 Database

**Location:** `pgplatform/backend/data/staydesk.db`

**Files:**
- `staydesk.db` - Main database file
- `staydesk.db-shm` - Shared memory file
- `staydesk.db-wal` - Write-ahead log

**Setup:**
```bash
cd pgplatform
npm run seed    # Populate with sample data
```

---

## 📦 Available Scripts (from pgplatform root)

```bash
# Development
npm run dev                 # API + legacy web
npm run dev:server          # API only
npm run dev:client          # Legacy web only
npm run dev:saas            # SaaS console only

# Building
npm run build               # Build legacy web
npm run build:client        # Build legacy web
npm run build:saas          # Build SaaS console

# Operations
npm run seed                # Seed database
npm run start               # Production API server
npm run operator:create     # Create operator account

# Quality
npm run typecheck           # Type checking
npm test                    # Run tests
```

---

## 🔐 Git History

✅ **Git history is preserved in this pgplatform directory**

All development history is maintained in `pgplatform/.git/`

**To push to GitHub:**
```bash
cd pgplatform
git status
git add .
git commit -m "refactor: reorganize source code into thematic folders"
git push origin main
```

---

## 📊 Statistics

| Component | Location | Type | Status |
|-----------|----------|------|--------|
| Mobile App | `MobileAppSourceCode/mobile/` | Active | Development |
| API Server | `apps/api/` | Active | Production |
| SaaS Console | `SaasConsoleSourceCodes/saas-web/` | Active | Production |
| Legacy Web | `LegacyWebsiteSourceCode/src/` | Archived | Reference |
| Shared Utils | `packages/shared/` | Shared | Active |
| API Client | `packages/api-client/` | Shared | Active |

---

## ✅ Verification

To verify everything is in place:

```bash
# Check folder structure
ls pgplatform | grep -E "MobileAppSourceCode|LegacyWebsiteSourceCode|SaasConsoleSourceCodes"

# Should output:
# LegacyWebsiteSourceCode
# MobileAppSourceCode
# SaasConsoleSourceCodes
```

---

## 🎯 Next Steps

### For Fresh Setup
```bash
cd pgplatform
npm install
npm run dev    # Start developing
```

### For GitHub Push
```bash
cd pgplatform
git add .
git commit -m "refactor: organize apps into themed source code folders"
git push origin main
```

### For Team Collaboration
Share this document with your team so they understand the structure.

---

## 📞 Questions?

Refer to documentation in each folder:
- **Mobile:** `pgplatform/MobileAppSourceCode/mobile/README.md`
- **API:** `pgplatform/README.md`
- **Legacy Web:** `pgplatform/LegacyWebsiteSourceCode/LEGACY_README.md`
- **SaaS Console:** `pgplatform/SaasConsoleSourceCodes/SAAS_README.md`

---

**Last Updated:** December 17, 2026  
**Status:** ✅ Ready for GitHub  
**Git Repository:** pgplatform/.git (with full history preserved)
