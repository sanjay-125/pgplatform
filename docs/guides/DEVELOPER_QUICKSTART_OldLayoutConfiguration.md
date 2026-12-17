# Developer Quick Start Guide

Welcome to StayDesk! This guide will get you up and running quickly.

## 🚀 Quick Start (5 minutes)

### 1. Clone Repository
```bash
git clone <repository-url> staydesk
cd staydesk/pgplatform
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment
```bash
# Copy the example environment file
cp .env.example .env.local

# Or use the production environment for testing
cp .env.production .env.local
```

### 4. Start Development
```bash
# This runs main web app + backend concurrently
npm run dev

# 🎉 Open http://localhost:5173 (web app)
# API will be available at http://localhost:5000
```

---

## 📚 Project Structure Quick Reference

```
pgplatform/
├── src/              👈 Main web app (what you edit)
├── apps/api/         👈 Backend (API server)
├── apps/mobile/      👈 Mobile app
├── apps/saas-web/    👈 SaaS console
├── packages/         👈 Shared libraries
└── backend/data/     👈 Database files
```

**Key Rule**: Each folder has its own `package.json` - dependencies are workspace-managed.

---

## 💻 Common Commands

### Everyday Development
```bash
npm run dev           # Run everything (web + API)
npm run dev:client    # Main web app only
npm run dev:server    # Backend API only
npm run dev:saas      # SaaS console only
```

### Before Committing
```bash
npm run typecheck     # Check TypeScript
npm test              # Run tests
npm run build         # Build everything (optional)
```

### Build for Production
```bash
npm run build         # Creates dist/ and dist-saas/
npm run ci            # Full pipeline (typecheck + test + build)
```

---

## 🔧 Working on Different Parts

### I want to modify the **Web App**
1. Edit files in `src/` folder
2. Changes auto-reload at http://localhost:5173
3. Check `src/main.tsx` for entry point

### I want to modify the **Backend API**
1. Edit files in `apps/api/` folder
2. API restarts automatically (--watch mode)
3. Check `apps/api/index.ts` for entry point
4. Database: `backend/data/staydesk.db`

### I want to modify the **Mobile App**
1. Edit files in `apps/mobile/` folder
2. Use Expo Go for testing
3. Check `apps/mobile/app.config.js` for config

### I want to modify **Shared Code**
1. Edit files in `packages/` folder
2. Changes propagate to all apps using them
3. Run `npm install` if adding new packages

---

## 🐛 Troubleshooting

### "npm install" fails
```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Port 5173 (web) already in use
```bash
npm run dev:client -- --port 5174
```

### Port 5000 (API) already in use
```bash
# Edit apps/api/index.ts or set PORT env var
PORT=5001 npm run dev:server
```

### TypeScript errors but code looks fine
```bash
npm run typecheck     # See all errors
npm install           # Ensure types are installed
```

### Build fails
```bash
npm run ci            # Runs full pipeline with better error messages
npm run build:client  # Try building individual apps
```

---

## 📝 Before You Push

1. **Run tests**: `npm test`
2. **Check types**: `npm run typecheck`
3. **Build locally**: `npm run build`
4. **Verify no console errors** in browser
5. **Follow coding standards** (see docs)

---

## 📚 Useful Files to Read

- **README.md** - Project overview
- **MONOREPO_STRUCTURE.md** - Full structure explanation
- **ORGANIZATION_SUMMARY.md** - What's where
- **API.md** - Backend API endpoints
- **PHASES.md** - What's been done, what's next

---

## 🆘 Need Help?

1. **Check documentation** in root folder
2. **Review `MONOREPO_STRUCTURE.md`** for structure questions
3. **Look at existing code** for patterns
4. **Check error messages** carefully
5. **Ask in team chat** if stuck

---

## 🎯 Development Workflow

### Create a New Feature

```bash
# 1. Update your branch (if using git)
git pull origin main

# 2. Create feature branch
git checkout -b feature/my-feature

# 3. Start dev server
npm run dev

# 4. Edit code (choose your app: src/, apps/api/, etc.)

# 5. Test changes locally

# 6. Run checks before pushing
npm run typecheck
npm test
npm run build

# 7. Commit and push
git add .
git commit -m "feat: add my feature"
git push origin feature/my-feature

# 8. Create Pull Request on GitHub
```

---

## ⚡ Pro Tips

- **Hot Reload**: Changes save automatically during dev (web and API)
- **API Testing**: Use `curl`, Postman, or REST Client
- **Mobile Testing**: Use Expo Go app on your phone
- **Database Reset**: Delete `backend/data/staydesk.db` and restart (creates fresh DB)
- **Environment Variables**: Can be set in `.env.local` (not committed)

---

## 🎓 Next Steps

1. **Explore the code**: Start in `src/` to understand the structure
2. **Run the app**: `npm run dev` and play with features
3. **Read documentation**: Check `API.md` for backend endpoints
4. **Make a small change**: Edit a UI component and see hot-reload
5. **Run tests**: `npm test` to ensure nothing breaks

---

## 📞 Important Contacts

For questions about:
- **Code structure** → Check MONOREPO_STRUCTURE.md
- **API endpoints** → Check API.md
- **Development status** → Check PHASES.md
- **Environment setup** → Check .env.example

---

Happy coding! 🚀

**Last Updated**: Project organization complete
**Status**: Ready for development
