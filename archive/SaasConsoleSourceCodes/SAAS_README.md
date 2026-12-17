# SaaS Console Source Code

This directory contains the StayDesk SaaS Operator Console implementation.

## Overview

The SaaS console is a specialized admin dashboard designed for platform operators to:

- Monitor system health and metrics
- Review and manage app deletion requests
- Oversee properties and their occupancy
- Access platform-wide analytics

## Directory Structure

```
.
├── saas-web/               # SaaS console application
│   ├── index.html         # HTML entry point
│   ├── src/
│   │   └── main.tsx       # React application entry
│   └── vite.config.ts     # Vite configuration
├── packages/               # Shared packages
│   ├── shared/            # Shared utilities
│   └── api-client/        # API client library
├── dist-saas/             # Compiled production build
├── assets/                # Images and static assets
├── package.json           # Dependencies and scripts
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

Runs the development server at `http://localhost:5174` with API proxy to `http://localhost:5000`

### Build for Production

```bash
npm run build
```

Outputs optimized build to `dist-saas/` directory

## Features

### Dashboard
- Real-time overview of system metrics
- Property portfolio visualization
- Occupancy tracking

### Deletion Request Management
- Review pending app deletion requests from users
- Approve or reject with optional notes
- Track decision history

### Authentication
- Operator sign-in
- JWT token management
- Session handling

## Dependencies

### Core
- **react** (^18.3.1) - UI framework
- **react-dom** (^18.3.1) - DOM rendering

### Shared
- **@staydesk/shared** - Shared utilities and types
- **@staydesk/api-client** - API client library

### Build & Dev
- **vite** - Build tool
- **typescript** - Type checking
- **postcss** - CSS processing
- **tailwindcss** - CSS framework
- **autoprefixer** - CSS vendor prefixes

## Implementation Details

### API Integration
The console communicates with the StayDesk API via the `api-client` package:
- Sign-in endpoint for operator authentication
- Overview endpoint for dashboard metrics
- Deletion requests endpoints for request management
- Review endpoint for decision submission

### Styling
- Inline CSS with JavaScript objects (no external CSS framework in main app)
- Responsive design for desktop use
- Clean, minimal operator-focused interface

### State Management
- React hooks for local state
- API client for server state
- Error handling and loading states

## API Endpoints Used

- `POST /api/auth/signin` - Operator sign-in
- `GET /api/admin/overview` - Dashboard metrics
- `GET /api/admin/deletion-requests` - List pending deletion requests
- `POST /api/admin/deletion-requests/:id/review` - Review deletion request

## Configuration

API endpoint proxy is configured in `vite.config.ts`:
```
/api → http://localhost:5000
```

## Status

✅ **ACTIVE** - The SaaS operator console is part of the current StayDesk platform.

## Related Projects

- **Legacy Website** - Original web portal in `../LegacyWebsiteSourceCode/`
- **Mobile App** - React Native app in `../pgplatform/apps/mobile/`
- **API Server** - Backend services in `../pgplatform/apps/api/`

## License

See LICENSE file in the project root.
