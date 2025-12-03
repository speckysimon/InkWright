# InkWright Studio - TODO List & Next Steps

## 🎯 Session Summary (Dec 3, 2025)

### ✅ Completed Today

**Demo Project Auto-Provisioning:**
- ✅ `demoProjectKey` column added to Project schema
- ✅ `ensureSharpEndDemoProject()` function in `apps/api/src/demo/sharpEndDemo.ts`
- ✅ Auto-provisioning on signup AND login via `auth.service.ts`
- ✅ Demo project includes: 4 chapters, 4 characters, 4 locations, 2 references
- ✅ Verified working for existing user `liam@inkwright.com`

**Previous Session (Dec 1, 2025):**
- ✅ Complete Prisma schema with 31 models (22 workspace + 9 admin)
- ✅ Migrations applied successfully
- ✅ Settings API with theme persistence
- ✅ PrismaModule for dependency injection
- ✅ 5 preset themes (Dark, Light, Sepia, Midnight, Forest)
- ✅ Custom theme editor with 9 colors
- ✅ CSS variables for dynamic theming
- ✅ Database integration for cross-device sync
- ✅ All UI pages created (Dashboard, Workbench, Quick Draft, Ideas, Reader, Editor, Chapters, References, World Builder, Settings)
- ✅ Both servers running (API:4000, Web:3000)

---

## 📋 TODO List

### ✅ Completed - Demo Project Provisioning

Every new user automatically receives "The Sharp End — Demo Project" on signup/login with:
- **4 Chapters:** Prologue (polished), Ch1-Friction (edited), Ch2-Razor's Edge (edited), Ch3-Plastic & Dust (draft)
- **4 Characters:** Liam Walker, Julian "Jules" Sterling, Gareth "Gaz", Sarah Jenkins
- **4 Locations:** The Hallamshire Arms, Stanage Edge, The Shelter Stone, The Black Dog Quarry
- **2 References:** Story outline, Style guide

### 🔥 Critical (Next Up)

#### 2. Connect Pages to API

**Quick Draft:**
- [ ] GET `/api/projects/:id/quick-drafts` - List drafts
- [ ] POST `/api/projects/:id/quick-drafts` - Create draft
- [ ] PUT `/api/quick-drafts/:id` - Update draft
- [ ] DELETE `/api/quick-drafts/:id` - Delete draft

**Ideas:**
- [ ] GET `/api/projects/:id/ideas` - List ideas
- [ ] POST `/api/projects/:id/ideas` - Create idea
- [ ] PUT `/api/ideas/:id` - Update idea
- [ ] DELETE `/api/ideas/:id` - Delete idea

**Chapters:**
- [ ] GET `/api/projects/:id/chapters` - List chapters
- [ ] GET `/api/chapters/:id` - Get chapter details
- [ ] PUT `/api/chapters/:id` - Update chapter
- [ ] GET `/api/chapters/:id/versions` - Get versions
 - [ ] Implement Chapters page layout for chapter organisation with chapter cards in a list on the left side

**Editor:**
- [ ] POST `/api/chapters` - Create new chapter
- [ ] PUT `/api/chapters/:id` - Save chapter
- [ ] POST `/api/chapters/:id/analyze` - Run AI analysis
 - [ ] Convert Editor page to split-screen layout with text editor on the left and analysis pane on the right

#### 3. Test Theme System
- [ ] Login and verify theme loads from database
- [ ] Change theme and verify it saves
- [ ] Login on different browser/device
- [ ] Verify theme syncs across devices
- [ ] Test custom colors
- [ ] Test all 5 preset themes

---

### 🎨 High Priority (Next Session)

#### 4. Reader Mode Enhancement
- [ ] Connect to chapters API
- [ ] Filter only polished/published chapters
- [ ] Implement swipe navigation
- [ ] Save reading position
- [ ] Add bookmarks
- [ ] Implement reader settings (font, size, colors)
- [ ] Add night mode toggle

#### 5. Editor Status Workflow
- [ ] Implement 4-status system (draft/edited/polished/published)
- [ ] Add status change buttons
- [ ] Implement AI score gating (8.0 for polished, 9.2 for published)
- [ ] Add version creation on status change
- [ ] Show version history
- [ ] Add version comparison view

#### 6. AI Integration
- [ ] Set up AI provider configuration (Anthropic/OpenAI/Gemini)
- [ ] Implement PROOFING tool
- [ ] Implement CANON tool
- [ ] Implement HISTORY tool
- [ ] Add AI analysis panel to editor
- [ ] Show AI scores and feedback
- [ ] Implement "Editor Chat" for follow-up questions

---

### 📱 Medium Priority

#### 7. Mobile Optimization
- [ ] Test all pages on mobile devices
- [ ] Optimize touch targets (44px minimum)
- [ ] Add swipe gestures for navigation
- [ ] Implement pull-to-refresh
- [ ] Add bottom navigation for mobile
- [ ] Test keyboard behavior on mobile
- [ ] Optimize for iOS Safari and Chrome Android

#### 7a. Sidebar Navigation
- [ ] Restore sidebar menu in the app
- [ ] Arrange navigation items under two main headings
- [ ] Configure first heading **Workbench** with: Dashboard, Editor, Chapters, References, Mobile Tools
- [ ] Configure second heading **World Builder** with: Character Outlines, Location Outlines, Timeline Builder, Event Builder
- [ ] Ensure World Builder tools can push and save created items to the Workbench as references

#### 8. Quick Draft Features
- [ ] Implement "Push to Editor" functionality
- [ ] Add merge strategies (replace/append/prepend/new chapter)
- [ ] Add tags system
- [ ] Add search/filter
- [ ] Implement auto-save (every 30 seconds)
- [ ] Add word count goal

#### 9. Ideas Features
- [ ] Add "Link to Character/Location" functionality
- [ ] Implement "Mark as Used" with chapter reference
- [ ] Add idea templates
- [ ] Add export to Quick Draft
- [ ] Implement search and advanced filters
- [ ] Add idea board view (Kanban style)

---

### 🌍 World Builder Tools

#### 10. Character Creator
- [ ] Create character creation form with 9-section template
- [ ] Integrate AI generation
- [ ] Add image prompt generation
- [ ] Connect to references for consistency checking
- [ ] Add character comparison tool
- [ ] Implement series-wide vs project-specific toggle

#### 11. Location Creator
- [ ] Create location creation form with 13-section template
- [ ] Integrate AI generation
- [ ] Add image prompt generation
- [ ] Add sensory details generator
- [ ] Connect to references
- [ ] Add location map view (future)

#### 12. Timeline Builder
- [ ] Implement infinite canvas (Miro-style)
- [ ] Add draggable event nodes
- [ ] Implement node types (events, scenes, arcs, etc.)
- [ ] Add connections between nodes
- [ ] Implement AI logic checking
- [ ] Add zoom/pan controls
- [ ] Add timeline export

#### 13. Scene Visualizer
- [ ] Create scene input form (250-500 words)
- [ ] Integrate AI image generation (DALL-E/Midjourney/SD)
- [ ] Add 9 style presets
- [ ] Show generation progress
- [ ] Add image gallery
- [ ] Add regeneration options
- [ ] Connect to style guide

#### 14. Key Objects Tracker
- [ ] Create object creation form
- [ ] Add ownership tracking
- [ ] Implement consistency alerts
- [ ] Add object timeline
- [ ] Connect to chapters for usage tracking
- [ ] Add image generation for objects

---

### 📚 References & Content

#### 15. References System
- [ ] Implement file upload (PDF, DOCX, MD)
- [ ] Add file parsing
- [ ] Store parsed text in database
- [ ] Implement category management
- [ ] Add search within references
- [ ] Add reference viewer
- [ ] Implement series-wide references
 - [ ] Connect upload button to backend so uploads work end-to-end
 - [ ] Add drag-and-drop uploader for reference files

#### 16. Style Guide Integration
- [ ] Parse style guide documents
- [ ] Extract tone, voice, style rules
- [ ] Apply to AI tool prompts
- [ ] Add style consistency checker
- [ ] Show style guide in editor sidebar

---

### 🔐 Admin & Management

#### 17. Admin Panel
- [ ] Create admin dashboard
- [ ] Add user management
- [ ] Implement subscription management
- [ ] Add API key management (encrypted)
- [ ] Add usage tracking
- [ ] Add cost monitoring
- [ ] Add featured books management
- [ ] Add audit log viewer

#### 18. Subscription System
- [ ] Implement subscription plans (Free, Silver, Gold, Platinum)
- [ ] Add token tracking
- [ ] Implement usage limits
- [ ] Add upgrade/downgrade flows
- [ ] Integrate payment (Stripe)
- [ ] Add subscription status indicators

---

### 📖 Publishing Features

#### 19. Cover Art Generator
- [ ] Create cover art generation form
- [ ] Integrate AI image generation
- [ ] Add style presets for genres
- [ ] Add text overlay editor
- [ ] Show generation history
- [ ] Add download options

#### 20. EPUB Export
- [ ] Implement EPUB generation
- [ ] Add metadata editor
- [ ] Add chapter selection
- [ ] Add cover art integration
- [ ] Add formatting options
- [ ] Add download/email delivery

#### 21. Plagiarism Checker
- [ ] Integrate Copyleaks API
- [ ] Add plagiarism check UI
- [ ] Show similarity scores
- [ ] Display matched sources
- [ ] Add batch checking
- [ ] Implement score gating for publishing

---

### 🔄 Integration & Sync

#### 22a. Project Cards Management
- [ ] Add 3-dot menu icon to project cards (top left corner)
- [ ] Implement project edit flow from 3-dot menu
- [ ] Implement project delete flow from 3-dot menu

#### 22b. Navigation URLs & Breadcrumbs
- [ ] Switch to descriptive URLs for workbench routes (e.g. `/workbench/chapters`, `/workbench/editor`, `/workbench/references`)
- [ ] Ensure World Builder routes also use descriptive paths (e.g. `/worldbuilder/characters`, `/worldbuilder/locations`, `/worldbuilder/timeline`, `/worldbuilder/events`)
- [ ] Add breadcrumb navigation to sub-pages (Chapters, Editor, References, World Builder tools) to improve orientation

#### 22. Google Drive Integration (Future)
- [ ] Set up Google Cloud Project
- [ ] Implement OAuth flow
- [ ] Add sync settings UI
- [ ] Implement push to Drive
- [ ] Implement pull from Drive
- [ ] Add conflict resolution
- [ ] Add sync history

#### 23. Series Management
- [ ] Create series creation UI
- [ ] Implement series switcher
- [ ] Add shared content indicators
- [ ] Implement series-wide search
- [ ] Add series dashboard
- [ ] Add book ordering

---

### 🧪 Testing & Quality

#### 24. Testing
- [ ] Write unit tests for API endpoints
- [ ] Write integration tests
- [ ] Test all user workflows
- [ ] Test mobile responsiveness
- [ ] Test cross-browser compatibility
- [ ] Test theme system thoroughly
- [ ] Load testing for AI endpoints
- [ ] Security testing

#### 25. Documentation
- [ ] API documentation (Swagger/OpenAPI)
- [ ] User guide
- [ ] Developer setup guide
- [ ] Deployment guide
- [ ] Troubleshooting guide

---

### 🚀 Deployment

#### 26. Production Preparation
- [ ] Set up production database
- [ ] Configure environment variables
- [ ] Set up CI/CD pipeline
- [ ] Configure domain and SSL
- [ ] Set up monitoring (Sentry, etc.)
- [ ] Set up analytics
- [ ] Create backup strategy
- [ ] Set up staging environment

---

## 📊 Progress Tracking

### Overall Completion: ~35%

**Database & Schema:** 100% ✅
**Theme System:** 100% ✅
**UI Foundation:** 80% ✅
**API Endpoints:** 20% 🟡
**AI Integration:** 0% ⏳
**World Builder:** 5% ⏳
**Publishing:** 0% ⏳
**Admin Panel:** 0% ⏳
**Testing:** 0% ⏳
**Deployment:** 0% ⏳

---

## 🎯 Recommended Next Session Plan

### Session 2: Core Functionality (4-6 hours)

**Priority 1: Data Flow**
1. Run enhanced seed data
2. Create API endpoints for Quick Draft
3. Create API endpoints for Ideas
4. Create API endpoints for Chapters
5. Connect UI to API

**Priority 2: Editor Enhancement**
6. Implement auto-save
7. Add status workflow UI
8. Add version tracking
9. Test end-to-end chapter creation

**Priority 3: Testing**
10. Test all pages with real data
11. Fix any bugs found
12. Test theme system thoroughly

**Expected Outcome:**
- Full CRUD operations for chapters, drafts, ideas
- Working editor with auto-save
- Real data flowing through the app
- No critical bugs

---

### Session 3: AI Integration (6-8 hours)

**Priority 1: AI Setup**
1. Configure AI providers (Anthropic/OpenAI)
2. Implement PROOFING tool
3. Add AI analysis panel to editor
4. Test AI analysis workflow

**Priority 2: World Builder**
5. Build Character Creator
6. Build Location Creator
7. Integrate AI generation

**Expected Outcome:**
- Working AI analysis
- Character and location creation
- AI-assisted worldbuilding

---

### Session 4: Polish & Deploy (4-6 hours)

**Priority 1: Polish**
1. Mobile optimization
2. Bug fixes
3. Performance optimization
4. UI polish

**Priority 2: Deploy**
5. Set up production environment
6. Deploy to staging
7. Final testing
8. Deploy to production

---

## 📝 Notes for Next Session

### Quick Wins
- Enhanced seed data is ready to run
- All UI pages are created
- Theme system is complete
- Just need to connect API endpoints

### Potential Issues
- lucide-react was causing issues (now fixed)
- TypeScript path errors (cosmetic, work at runtime)
- Need to test theme sync across devices
- Need to verify all navigation works with real data

### Questions to Consider
- Which AI provider to use first? (Recommend: Anthropic Claude)
- Should we implement all 8 AI tools or start with PROOFING?
- Do we need admin panel before launch?
- What's the MVP for first release?

---

## 🎉 Great Progress Today!

**What We Built:**
- Complete database architecture (31 models)
- Full theme system with customization
- 10 UI pages (no 404s!)
- Settings API with persistence
- Enhanced seed data ready

**What's Next:**
- Connect UI to API
- Implement AI integration
- Build World Builder tools
- Polish and deploy

**Estimated Time to MVP:** 20-30 hours
**Estimated Time to Full V1:** 40-60 hours

---

## 🔗 Quick Reference

**Servers:**
- API: http://localhost:4000
- Web: http://localhost:3000

**Test Login:**
- Email: `author@thesharpend.com`
- Password: `password123`

**Key Files:**
- Schema: `/apps/api/prisma/schema.prisma`
- Seed: `/apps/api/prisma/seed-enhanced.ts`
- Theme Context: `/apps/web/src/contexts/ThemeContext.tsx`
- Settings API: `/apps/api/src/settings/`

**Documentation:**
- Architecture: `COMPLETE_ARCHITECTURE.md`
- Theme System: `THEME_SYSTEM.md`
- Editor Workflow: `EDITOR_WORKFLOW.md`
- World Builder: `ENHANCED_WORLDBUILDING.md`

---

**Ready to continue building! 🚀**
