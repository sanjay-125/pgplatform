# 📂 Project X - Folder Reference Guide

## Quick Navigation & Contents

---

## 🏢 Project X Root Level

```
Project X/
├── pgplatform/                          ⭐ Main Development Project
├── LegacyWebsiteSourceCode/             📦 Archived Web Portal
├── SaasConsoleSourceCodes/              🌐 SaaS Operator Console
│
├── COMPLETION_REPORT.md                 ← 📖 START HERE! (This refactoring summary)
├── QUICKSTART.md                        ← 🚀 Getting started guide
├── MIGRATION_SUMMARY.md                 ← 📋 Detailed changes
├── DEPENDENCY_ANALYSIS.md               ← 🔍 Technical analysis
│
├── StayDesk-*.apk                       📱 Mobile app binaries
└── .git/                                📚 Git repository
```

---

## ⭐ pgplatform/ (MAIN PROJECT)

**Purpose:** Development hub for mobile app, API server, and shared packages

**What's Inside:**
```
pgplatform/
├── apps/
│   ├── api/                            # 🖥️  Backend API Server (Node.js + Express)
│   │   ├── index.ts                   # Main entry point
│   │   ├── auth.ts                    # Authentication logic
│   │   ├── users.ts                   # User management
│   │   ├── properties.ts              # Property management
│   │   ├── tenants.ts                 # Tenant management
│   │   ├── payments.ts                # Payment processing
│   │   ├── operations.ts              # Operational tools
│   │   ├── audit.ts                   # Audit logging
│   │   ├── migrations.ts              # Database schema
│   │   ├── seed.ts                    # Sample data seeding
│   │   ├── http/                      # HTTP layer
│   │   ├── routes/                    # API routes
│   │   ├── adapters/                  # Data adapters
│   │   └── test/                      # API tests
│   │
│   ├── mobile/                         # 📱 React Native/Expo Mobile App
│   │   ├── src/
│   │   │   ├── app/                   # Expo Router screens
│   │   │   │   ├── (staff)/          # Staff routes
│   │   │   │   ├── (tenant)/         # Tenant routes
│   │   │   │   ├── super/            # Super admin routes
│   │   │   │   └── manage/           # Management screens
│   │   │   ├── components/            # Reusable components
│   │   │   ├── auth/                 # Authentication
│   │   │   ├── i18n/                 # Internationalization
│   │   │   └── [other screens]
│   │   ├── package.json              # Dependencies
│   │   ├── app.json                  # Expo configuration
│   │   ├── eas.json                  # EAS CLI config
│   │   └── tsconfig.json
│   │
│   └── (saas-web removed → moved to SaasConsoleSourceCodes/)
│
├── packages/                           # 🔧 Shared Packages
│   ├── shared/                        # Utilities, types, validators
│   │   ├── src/
│   │   │   ├── types.ts              # Shared TypeScript types
│   │   │   ├── validators.ts         # Zod validators
│   │   │   ├── utils.ts              # Helper functions
│   │   │   └── constants.ts          # Shared constants
│   │   └── package.json
│   │
│   └── api-client/                    # API communication layer
│       ├── src/
│       │   ├── index.ts              # Main export
│       │   ├── client.ts             # API client
│       │   ├── types.ts              # API types
│       │   └── endpoints.ts          # Endpoint definitions
│       └── package.json
│
├── backend/
│   └── data/                          # 💾 SQLite Database
│       ├── staydesk.db               # Main database
│       ├── staydesk.db-shm           # Database shared memory
│       └── staydesk.db-wal           # Write-ahead log
│
├── src/                               # 📝 Original Legacy Web (kept for reference)
│   ├── App.tsx                       # Main component
│   ├── main.tsx                      # Entry point
│   ├── pages/                        # Page components
│   ├── components/                   # UI components
│   ├── context/                      # Auth context
│   ├── services/                     # API services
│   └── utils/                        # Utilities
│
├── dist/                              # Legacy web build output
├── dist-saas/                         # SaaS console build output
├── public/                            # Public assets
├── assets/                            # Images & icons
├── docs/                              # Additional documentation
│
├── package.json                       # Root workspace config
├── package-lock.json                  # Dependency lock file
├── tsconfig.json                      # TypeScript config
├── vite.config.ts                     # Vite build config
├── tailwind.config.js                 # Tailwind CSS config
├── postcss.config.js                  # PostCSS config
├── .env.example                       # Environment template
├── .env.production                    # Production env vars
│
├── README.md                          # Main documentation
├── API.md                             # API documentation
├── PHASES.md                          # Development phases
├── RELEASE_CHECKLIST.md               # Release process
├── ROLE_ACCESS_MATRIX.md              # Access control
├── PROJECT_NOTES.md                   # Project notes
│
└── Other Config Files
    ├── .npmrc                         # npm config
    ├── .gitignore                     # Git ignore rules
    └── .github/                       # GitHub workflows

```

**Main Commands:**
```bash
cd pgplatform

# Development
npm install
npm run dev              # Run API + legacy web
npm run dev:server       # API only
npm run dev:client       # Legacy web only
npm run dev:saas         # SaaS console only

# Building
npm run build            # Build legacy web
npm run build:client     # Build legacy web
npm run build:saas       # Build SaaS console

# Operations
npm run seed             # Populate database
npm run start            # Run production API
npm run operator:create  # Create operator account

# Quality
npm run typecheck        # Type checking
npm test                 # Run tests
```

---

## 📦 LegacyWebsiteSourceCode/ (ARCHIVED)

**Purpose:** Original React web portal (reference/archive)

**Status:** 🔴 Archived - Not actively developed

**What's Inside:**
```
LegacyWebsiteSourceCode/
├── src/                               # React source code
│   ├── App.tsx                       # Main component
│   ├── main.tsx                      # Entry point
│   ├── pages/
│   │   ├── SignIn.tsx               # Sign-in page
│   │   ├── admin/                   # Admin portal
│   │   │   ├── Dashboard.tsx
│   │   │   ├── RoomsView.tsx
│   │   │   ├── TenantsView.tsx
│   │   │   ├── RentPaymentsView.tsx
│   │   │   ├── ExpensesReportsView.tsx
│   │   │   ├── ComplaintsView.tsx
│   │   │   ├── NoticesView.tsx
│   │   │   ├── RemindersView.tsx
│   │   │   └── BackupView.tsx
│   │   ├── tenant/                  # Tenant portal
│   │   │   ├── TenantPortal.tsx
│   │   │   └── TenantProfileCreation.tsx
│   │   ├── superadmin/              # Super admin portal
│   │   │   ├── SuperAdminPortal.tsx
│   │   │   ├── AdminGovernanceModals.tsx
│   │   │   ├── PropertyFormModal.tsx
│   │   │   └── SharingRentModal.tsx
│   │   └── ...
│   │
│   ├── components/                  # Reusable components
│   │   ├── Navbar.tsx
│   │   ├── ManagementPortal.tsx
│   │   ├── BrandLogo.tsx
│   │   ├── Modals/ (multiple)
│   │   ├── LoadingStates.tsx
│   │   └── ...
│   │
│   ├── context/
│   │   └── AuthContext.tsx          # Authentication context
│   │
│   ├── services/                    # API service calls
│   ├── utils/                       # Utility functions
│   ├── assets/                      # Images & icons
│   └── types.ts                     # TypeScript definitions
│
├── packages/                         # Shared packages (copy)
│   ├── shared/
│   └── api-client/
│
├── www/                             # Static web files
├── public/                          # Public assets
├── dist/                            # Build output (legacy)
├── assets/                          # Images & icons
│
├── index.html                       # HTML entry point
├── package.json                     # Dependencies
├── vite.config.ts                   # Build config
├── tsconfig.json                    # TypeScript config
├── tailwind.config.js               # Tailwind CSS config
├── postcss.config.js                # PostCSS config
│
├── LEGACY_README.md                 # Documentation ⬅️ Read this!
├── README.md                        # Original README
├── API.md                           # API documentation
├── .env.example
└── .env.production

```

**Key Features:**
- Admin property management dashboard
- Tenant/resident portal
- Super admin governance interface
- Authentication and authorization
- Expense and payment management
- Notice and complaint system
- Room and tenant management

**Commands:**
```bash
cd LegacyWebsiteSourceCode

npm install
npm run dev              # Start dev server on :5173
npm run build            # Build for production
npm run preview          # Preview production build
```

---

## 🌐 SaasConsoleSourceCodes/ (ACTIVE)

**Purpose:** Operator console for SaaS platform management

**Status:** 🟢 Active - In production use

**What's Inside:**
```
SaasConsoleSourceCodes/
├── saas-web/                        # Main SaaS application
│   ├── src/
│   │   └── main.tsx                # React entry point with:
│   │       ├── SignIn component    # Operator authentication
│   │       ├── Dashboard component # Metrics & overview
│   │       ├── Requests component  # Deletion request management
│   │       └── API integration     # Backend communication
│   │
│   ├── index.html                  # HTML template
│   └── vite.config.ts              # Vite configuration
│
├── packages/                        # Shared packages (copy)
│   ├── shared/                     # Types & utilities
│   └── api-client/                 # API communication
│
├── dist-saas/                       # Build output
│   ├── index.html
│   └── assets/                     # JS/CSS bundles
│
├── assets/                          # Images & icons
│
├── package.json                     # Dependencies
├── tsconfig.json                    # TypeScript config
├── postcss.config.js                # PostCSS config
├── tailwind.config.js               # Tailwind CSS config
│
├── SAAS_README.md                   # Documentation ⬅️ Read this!
└── [other config files]

```

**Key Features:**
- Operator sign-in
- System metrics dashboard
- Property portfolio view
- Occupancy tracking
- App deletion request review & management
- Decision logging and tracking

**API Endpoints:**
- `POST /api/auth/signin` - Operator authentication
- `GET /api/admin/overview` - Dashboard metrics
- `GET /api/admin/deletion-requests` - Pending requests
- `POST /api/admin/deletion-requests/:id/review` - Decision submission

**Commands:**
```bash
cd SaasConsoleSourceCodes

npm install
npm run dev              # Start dev server on :5174 (proxies /api to :5000)
npm run build            # Build for production
npm run preview          # Preview production build
```

---

## 📱 Mobile App Location

The React Native mobile app is located in:
```
pgplatform/apps/mobile/
```

**Setup:**
```bash
cd pgplatform
npm install
# Mobile builds managed via Expo CLI or EAS CLI
```

---

## 🖥️ API Server Location

The backend API is located in:
```
pgplatform/apps/api/
```

**Setup:**
```bash
cd pgplatform
npm install
npm run dev:server    # Start on port 5000
```

---

## 📚 Documentation Map

| Document | Location | Purpose |
|----------|----------|---------|
| **COMPLETION_REPORT.md** | `/Project X/` | ← **YOU ARE HERE** - Refactoring overview |
| **QUICKSTART.md** | `/Project X/` | Getting started guide for each app |
| **MIGRATION_SUMMARY.md** | `/Project X/` | Detailed changes and structure |
| **DEPENDENCY_ANALYSIS.md** | `/Project X/` | Technical dependency mapping |
| **LEGACY_README.md** | `/LegacyWebsiteSourceCode/` | Legacy web portal guide |
| **SAAS_README.md** | `/SaasConsoleSourceCodes/` | SaaS console guide |
| **README.md** | `/pgplatform/` | Main project documentation |
| **API.md** | `/pgplatform/` | API endpoint documentation |
| **PHASES.md** | `/pgplatform/` | Development phases |

---

## 🎯 Choose Your Path

### 👨‍💻 "I'm developing the mobile app or API"
→ Work in `pgplatform/`  
→ Read: `pgplatform/README.md` and `/Project X/QUICKSTART.md`

### 🏢 "I need to maintain the legacy web portal"
→ Work in `LegacyWebsiteSourceCode/`  
→ Read: `LegacyWebsiteSourceCode/LEGACY_README.md`

### 🌐 "I'm working on the SaaS operator console"
→ Work in `SaasConsoleSourceCodes/`  
→ Read: `SaasConsoleSourceCodes/SAAS_README.md`

### 📋 "I need a full project overview"
→ Read: `/Project X/COMPLETION_REPORT.md` (this file)  
→ Then: `/Project X/QUICKSTART.md`

### 🔍 "I need technical details"
→ Read: `/Project X/DEPENDENCY_ANALYSIS.md`

---

## ✅ Verification

To verify everything is in place:

```bash
# Check folder structure
ls -la "Project X"
# Should show: pgplatform, LegacyWebsiteSourceCode, SaasConsoleSourceCodes

# Check legacy folder
ls "Project X/LegacyWebsiteSourceCode"
# Should show: src, packages, dist, package.json, etc.

# Check SaaS folder
ls "Project X/SaasConsoleSourceCodes"
# Should show: saas-web, packages, dist-saas, package.json, etc.

# Check documentation
ls "Project X"/*.md
# Should show: COMPLETION_REPORT.md, QUICKSTART.md, MIGRATION_SUMMARY.md, etc.
```

---

## 🚀 Quick Start from Here

1. **Understand the structure** → Read this document (done! ✅)
2. **Choose your work area** → See "Choose Your Path" section above
3. **Get started** → Run the commands in that section's guide
4. **Read detailed docs** → Find your area in the documentation map

---

**Last Updated:** December 16, 2026  
**Status:** ✅ All folders verified and functional

**Next Steps:** Pick your work area and get coding! 🎉
