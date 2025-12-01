# InkWright Studio - Quick Start Guide

## 🚀 Start Development

### 1. Start Servers

```bash
# Terminal 1 - API Server
cd apps/api
npm run start:dev
# Running on http://localhost:4000

# Terminal 2 - Web Server
cd apps/web
npm run dev
# Running on http://localhost:3000
```

### 2. Run Enhanced Seed Data (First Time)

```bash
cd apps/api
npx ts-node prisma/seed-enhanced.ts
```

### 3. Login

- URL: http://localhost:3000
- Email: `author@thesharpend.com`
- Password: `password123`

---

## 📊 What's Available

### ✅ Working Now
- User authentication
- Project dashboard
- Theme customization (5 presets + custom)
- All page navigation
- Settings with database sync

### 🎨 UI Ready (Needs API)
- Quick Draft
- Ideas
- Reader Mode
- Editor
- Chapters
- References
- World Builder

---

## 🔧 Quick Commands

```bash
# Install dependencies
pnpm install

# Database
cd apps/api
npx prisma migrate dev          # Run migrations
npx prisma generate             # Generate client
npx ts-node prisma/seed-enhanced.ts  # Seed data

# Development
npm run start:dev               # API server
npm run dev                     # Web server

# Testing
curl http://localhost:4000      # Test API
curl http://localhost:3000      # Test Web
```

---

## 📁 Key Files

```
InkWright/
├── apps/
│   ├── api/
│   │   ├── prisma/
│   │   │   ├── schema.prisma          # Database schema
│   │   │   ├── seed-enhanced.ts       # Seed data
│   │   │   └── dev.db                 # SQLite database
│   │   └── src/
│   │       ├── settings/              # Settings API
│   │       └── auth/                  # Auth API
│   └── web/
│       └── src/
│           ├── contexts/
│           │   ├── ThemeContext.tsx   # Theme system
│           │   └── AuthContext.tsx    # Auth system
│           └── app/
│               ├── dashboard/         # Dashboard
│               ├── settings/          # Settings
│               └── project/[id]/      # All project pages
└── Documentation/
    ├── TODO_AND_NEXT_STEPS.md        # Complete TODO
    ├── SESSION_SUMMARY.md            # Session recap
    └── COMPLETE_ARCHITECTURE.md      # Full architecture
```

---

## 🎯 Next Steps

1. **Run seed data** - Get "The Sharp End" project
2. **Create API endpoints** - Quick Draft, Ideas, Chapters
3. **Connect UI** - Wire up the pages
4. **Test workflows** - End-to-end testing

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
lsof -ti:4000 | xargs kill -9  # Kill API
lsof -ti:3000 | xargs kill -9  # Kill Web
```

### Database Issues
```bash
cd apps/api
rm prisma/dev.db               # Delete database
npx prisma migrate dev         # Recreate
npx ts-node prisma/seed-enhanced.ts  # Reseed
```

### Module Not Found
```bash
pnpm install                   # Reinstall dependencies
```

---

## 📚 Documentation

- **TODO List:** `TODO_AND_NEXT_STEPS.md`
- **Architecture:** `COMPLETE_ARCHITECTURE.md`
- **Theme System:** `THEME_SYSTEM.md`
- **Editor Workflow:** `EDITOR_WORKFLOW.md`
- **World Builder:** `ENHANCED_WORLDBUILDING.md`
- **API Testing:** `TEST_SETTINGS_API.md`

---

## ✨ Features Overview

### Mobile-First
- Quick Draft - Capture ideas on-the-go
- Ideas - Organize inspiration
- Reader Mode - Read your work

### Desktop Workbench
- Editor - Main writing interface
- Chapters - Manage your content
- References - Store research
- World Builder - Create your world

### Theme System
- 5 preset themes
- Custom colors (9 variables)
- Cross-device sync
- Real-time updates

---

## 🎨 Current Status

**Database:** ✅ Complete (31 models)
**Theme System:** ✅ Complete
**UI Pages:** ✅ Complete (10 pages)
**API Endpoints:** 🟡 Partial (auth + settings)
**AI Integration:** ⏳ Not started
**World Builder:** ⏳ Not started

**Overall Progress:** ~35%

---

## 🚀 Ready to Build!

Everything is set up and ready for the next session. Just run the seed data and start connecting the API!

**Happy coding! 🎉**
