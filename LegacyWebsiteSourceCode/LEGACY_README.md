# Legacy Website Source Code

This directory contains the original React web portal implementation for the StayDesk Property & Tenant Management Platform.

## Overview

The legacy website code includes:

- **Admin Portal** - Property management dashboard for admins
- **Tenant Portal** - Resident dashboard and request submission interface
- **Super Admin Portal** - Platform oversight and governance
- **Management Components** - Reusable UI components for property management
- **Authentication System** - User authentication and role-based access control

## Directory Structure

```
.
├── src/                      # Source code for the web portal
│   ├── App.tsx             # Main application component
│   ├── main.tsx            # Entry point
│   ├── components/         # Reusable UI components
│   │   ├── Navbar.tsx
│   │   ├── ManagementPortal.tsx
│   │   ├── Modals/         # Modal dialogs
│   │   └── ...
│   ├── pages/              # Page components
│   │   ├── SignIn.tsx
│   │   ├── admin/          # Admin portal pages
│   │   ├── tenant/         # Tenant portal pages
│   │   ├── superadmin/     # Super admin pages
│   │   └── ...
│   ├── context/            # React context (Auth context)
│   ├── services/           # API service calls
│   ├── utils/              # Utility functions
│   ├── assets/             # Images and static assets
│   └── types.ts            # TypeScript type definitions
├── www/                    # Static web assets
├── public/                 # Public assets
├── packages/               # Shared packages
│   ├── shared/            # Shared utilities
│   └── api-client/        # API client library
├── dist/                  # Compiled production build
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── vite.config.ts         # Vite build configuration
└── README.md              # This file
```

## Setup & Development

### Prerequisites

- Node.js 18+ or later
- npm

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Runs the development server at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

Outputs optimized build to `dist/` directory

### Preview Production Build

```bash
npm run preview
```

## Dependencies

### Core
- **react** (^18.3.1) - UI framework
- **react-dom** (^18.3.1) - DOM rendering
- **lucide-react** - Icon library
- **zod** - Schema validation

### Shared
- **@staydesk/shared** - Shared utilities and types
- **@staydesk/api-client** - API client library

### Build & Dev
- **vite** - Build tool
- **typescript** - Type checking
- **tailwindcss** - CSS framework
- **postcss** - CSS processing
- **autoprefixer** - CSS vendor prefixes

## Status

⚠️ **ARCHIVED** - This codebase is no longer in active development. The platform has been refactored into:

- **Mobile App** - React Native/Expo implementation in `../pgplatform/apps/mobile/`
- **SaaS Console** - Operator console in `../SaasConsoleSourceCodes/`
- **API** - Backend services in `../pgplatform/apps/api/`

This legacy code is preserved for reference and historical purposes.

## License

See LICENSE file in the project root.

## Notes

- The original web portal used a monolithic architecture
- All styling is done with Tailwind CSS
- Authentication is handled via JWT tokens
- The app communicates with the StayDesk API via REST endpoints
