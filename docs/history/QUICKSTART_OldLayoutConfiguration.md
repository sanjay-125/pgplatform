# Quick Start Guide - Project X Refactored Structure

## 📁 New Project Organization

After the refactoring, your Project X now contains three independent source code directories:

```
Project X/
├── pgplatform/                    # Main project (Mobile App + API)
├── LegacyWebsiteSourceCode/       # Archived web portal (reference only)
├── SaasConsoleSourceCodes/        # SaaS operator console (active)
├── MIGRATION_SUMMARY.md           # Overview of changes
├── DEPENDENCY_ANALYSIS.md         # Technical dependency details
└── StayDesk-*.apk                # Mobile app binaries
```

---

## 🚀 Getting Started

### Option 1: Work on Mobile App or API (pgplatform/)

This is the primary workspace containing the backend API and React Native mobile app.

```bash
# Navigate to main project
cd pgplatform

# Install dependencies
npm install

# Start development server and API
npm run dev

# Or start only specific services:
npm run dev:server      # API only
npm run dev:client      # Web client only (legacy)

# Build for production
npm run build:client    # Legacy web
npm run build:saas      # SaaS console

# Type checking
npm run typecheck

# Run tests
npm test
```

**Main Scripts:**
- `dev:server` - Start Node.js API server on port 5000
- `dev:client` - Start Vite dev server on port 5173 (legacy web)
- `dev:saas` - Start SaaS console on port 5174
- `dev` - Run API + legacy web together
- `seed` - Populate database with sample data
- `operator:create` - Create operator account via CLI
- `start` - Run production API server

**Important Files:**
- `apps/api/` - Backend API
- `apps/mobile/` - React Native app
- `packages/` - Shared utilities
- `src/` - Legacy web portal (kept for reference)

---

### Option 2: Maintain Legacy Website Code

If you need to work with or reference the original web portal code:

```bash
# Navigate to legacy web code
cd LegacyWebsiteSourceCode

# Install dependencies
npm install

# Start development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

**What's Included:**
- Original React web portal (`src/`)
- Admin, Tenant, and Super Admin portals
- UI components and styling
- Build artifacts
- Configuration files

**Status:** 🔴 Archived - Not actively developed

---

### Option 3: Work on SaaS Console

If you're maintaining the operator console for the SaaS platform:

```bash
# Navigate to SaaS console
cd SaasConsoleSourceCodes

# Install dependencies
npm install

# Start development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

**What's Included:**
- Operator dashboard application (`saas-web/`)
- System metrics overview
- Deletion request management
- Operator authentication

**Status:** 🟢 Active - Currently in use

**API Proxy:**
- Dev server proxies `/api` to `http://localhost:5000`
- Make sure the backend API is running on port 5000

---

## 📦 Package Installation

Each directory can be installed independently:

```bash
# Install in pgplatform (uses npm workspaces)
cd pgplatform
npm install

# Install in legacy web folder
cd LegacyWebsiteSourceCode
npm install

# Install in SaaS console folder
cd SaasConsoleSourceCodes
npm install
```

### Shared Packages

Both legacy and SaaS folders have copies of:
- `@staydesk/shared` - Type definitions and utilities
- `@staydesk/api-client` - API communication layer

These are independent copies for complete isolation.

---

## 🔧 Configuration

### Environment Variables

Each folder may need `.env` files. Check for `.env.example`:

```bash
# In pgplatform
cp .env.example .env

# In LegacyWebsiteSourceCode
cp .env.example .env

# In SaasConsoleSourceCodes
cp .env.example .env
```

**Common Variables:**
- `VITE_API_URL` - Backend API URL
- Database connection strings
- API keys and secrets
- Authentication settings

---

## 🏗️ Building & Deployment

### Legacy Website Build

```bash
cd LegacyWebsiteSourceCode
npm run build
# Output: dist/
```

### SaaS Console Build

```bash
cd SaasConsoleSourceCodes
npm run build
# Output: dist-saas/
```

### Mobile App Build

```bash
cd pgplatform/apps/mobile
npm run build  # or use EAS CLI for Expo builds
# Creates APK/IPA files
```

### API Server Build/Start

```bash
cd pgplatform
npm run start
# Starts Node.js server on port 5000
```

---

## 🧪 Testing & Quality

### Type Checking

```bash
cd pgplatform
npm run typecheck
```

### Running Tests

```bash
cd pgplatform
npm test

# Run specific test file
npm test -- path/to/test.ts
```

### Linting

Check your IDE settings for ESLint and Prettier integration.

---

## 📊 Database

The SQLite database is located at:
```
pgplatform/backend/data/staydesk.db
```

### Reset Database

```bash
cd pgplatform
npm run seed
```

### Database Schema

Defined in `pgplatform/apps/api/migrations.ts`

---

## 🔐 Security Notes

### Never Commit Secrets

- Keep API keys in `.env` files (not `.env.example`)
- Use `.gitignore` to exclude `.env` files
- Rotate credentials regularly

### Authentication

- Uses JWT tokens
- Tokens stored in localStorage (browser) or secure storage (mobile)
- API endpoints require valid tokens

---

## 🐛 Troubleshooting

### "Module not found" Errors

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### Port Already in Use

```bash
# Check what's using the port (Windows)
netstat -ano | findstr :5173
# Kill the process or change port in vite.config.ts
```

### API Connection Issues

- Ensure API server is running on port 5000
- Check CORS settings in `pgplatform/apps/api/app.ts`
- Verify network proxy settings

### TypeScript Errors

```bash
cd pgplatform
npm run typecheck
# Fix any type errors reported
```

---

## 📚 Documentation

Detailed documentation available in:
- `pgplatform/README.md` - Main project docs
- `pgplatform/API.md` - API documentation
- `LegacyWebsiteSourceCode/LEGACY_README.md` - Legacy web docs
- `SaasConsoleSourceCodes/SAAS_README.md` - SaaS console docs

---

## 🔄 Development Workflow

### For Mobile App or API Development

```bash
1. cd pgplatform
2. npm install
3. npm run dev  # Starts both API and legacy web
   # or npm run dev:server for API only
4. Make your changes
5. npm run typecheck
6. npm test
7. Commit and push
```

### For Legacy Web Maintenance

```bash
1. cd LegacyWebsiteSourceCode
2. npm install
3. npm run dev
4. Make your changes
5. npm run build (to verify build)
6. Commit and push
```

### For SaaS Console Updates

```bash
1. cd SaasConsoleSourceCodes
2. npm install
3. npm run dev
4. Make your changes
5. npm run build (to verify build)
6. Commit and push
```

---

## ✅ Verification Checklist

After refactoring, verify:

- [x] `pgplatform/` contains API and mobile app
- [x] `LegacyWebsiteSourceCode/` contains original web portal
- [x] `SaasConsoleSourceCodes/` contains SaaS console
- [x] Each folder has independent `package.json`
- [x] Shared packages copied to legacy folders
- [x] Build artifacts preserved in respective folders
- [x] Environment files available
- [x] Documentation created

---

## 📞 Support & Questions

Refer to the documentation in each folder for specific details:
- `pgplatform/README.md`
- `LegacyWebsiteSourceCode/LEGACY_README.md`
- `SaasConsoleSourceCodes/SAAS_README.md`

---

**Last Updated:** 2026-12-16  
**Migration Status:** ✅ Complete
