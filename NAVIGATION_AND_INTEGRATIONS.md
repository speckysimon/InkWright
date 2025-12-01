# InkWright Navigation Structure & Cloud Integration

## Navigation Reorganization: "Workbench" Concept

### Main Navigation Structure

```
InkWright Studio

├── 📊 Dashboard
│   └── Overview, quick stats, recent activity
│
├── 📁 Projects & Series
│   ├── My Books
│   ├── My Series
│   └── Create New
│
├── 🛠️ WORKBENCH ⭐ (Main editing & organization hub)
│   │
│   ├── ✍️ Editor
│   │   ├── Draft Mode (live editing)
│   │   ├── Edited Mode (upload & analyze)
│   │   ├── Polished Mode (final refinement)
│   │   └── Published Mode (locked)
│   │
│   ├── 📖 Chapters
│   │   ├── Chapter list
│   │   ├── Version history
│   │   ├── Status overview
│   │   └── Batch operations
│   │
│   ├── 📚 References
│   │   ├── Character Outlines
│   │   ├── Location Outlines
│   │   ├── Timelines
│   │   ├── Story Canon
│   │   ├── Style Guide
│   │   └── Other
│   │
│   └── 🌍 World Builder
│       ├── Character Creator
│       ├── Location Creator
│       ├── Timeline Builder
│       ├── Scene Visualizer
│       └── Key Objects Tracker
│
├── 📊 Analysis History
│   └── All AI analyses, scores, feedback
│
├── 🎨 Publishing Tools
│   ├── Cover Art Generator
│   └── EPUB Publisher
│
├── ⚙️ Settings
│   ├── Profile
│   ├── Preferences
│   ├── Cloud Storage (Google Drive)
│   └── Subscription
│
└── 🔒 Admin (role-gated)
    ├── Dashboard
    ├── Users & Subscriptions
    ├── API Keys & Providers
    ├── Featured Books
    └── Metrics & Audit
```

---

## Workbench: The Creative Hub

### Concept
The **Workbench** is where authors do their core work - writing, organizing, and building their story world. It groups all editing and organizational tools in one cohesive space.

### Why "Workbench"?
- ✅ Evokes a craftsman's workspace
- ✅ Suggests tools and creation
- ✅ Professional but approachable
- ✅ Fits the "InkWright" (craftsman) theme

### Alternative Names (if preferred):
- **Studio** - "InkWright Studio Workbench"
- **Workshop** - More hands-on feel
- **Atelier** - Artistic workshop (French)
- **Forge** - Crafting/creating emphasis
- **Lab** - Experimental feel

### Workbench Layout

```
WORKBENCH

┌─────────────────────────────────────────────┐
│                                             │
│  Current Project: The Dragon Chronicles     │
│  Book: Book 1 - The Dragon's Egg            │
│                                             │
└─────────────────────────────────────────────┘

┌──────────┬──────────┬──────────┬──────────┐
│          │          │          │          │
│  EDITOR  │ CHAPTERS │REFERENCES│  WORLD   │
│          │          │          │ BUILDER  │
│          │          │          │          │
└──────────┴──────────┴──────────┴──────────┘

[Active workspace area below]
```

---

## Google Drive Integration

### Overview
Allow users to sync their manuscripts with Google Drive for backup, collaboration, and external editing.

### Implementation Status: **PREPARED BUT NOT REQUIRED**

**Current State:**
- ✅ Database fields added to `UserSettings`
- ✅ Schema ready for OAuth tokens
- ⏳ Implementation deferred until cloud project setup

**Why Defer?**
- Requires Google Cloud Project setup
- OAuth 2.0 configuration needed
- API key management
- Testing and security review
- Not blocking core functionality

**When to Implement:**
- After core features are stable
- When you have time for Google Cloud setup
- As a premium feature (Silver tier+)

---

## Google Drive Features (When Implemented)

### Capabilities

#### 1. Two-Way Sync
**Push to Google Drive:**
- Export chapters as DOCX files
- Organize in folders by project
- Auto-sync on chapter save
- Version control in Drive

**Pull from Google Drive:**
- Import DOCX files as chapters
- Detect changes and update
- Merge conflicts handling
- Preserve formatting

#### 2. Folder Structure
```
Google Drive/
└── InkWright/
    ├── The Dragon Chronicles/
    │   ├── Book 1 - The Dragon's Egg/
    │   │   ├── Chapter 1 - The Awakening.docx
    │   │   ├── Chapter 2 - First Flight.docx
    │   │   └── _versions/
    │   │       ├── Chapter 1 - v1.docx
    │   │       └── Chapter 1 - v2.docx
    │   └── _references/
    │       ├── Characters/
    │       ├── Locations/
    │       └── Timeline.pdf
    └── My Memoir/
        └── ...
```

#### 3. Sync Options
**Auto-Sync:**
- On chapter save (DRAFT mode)
- On status change (EDITED, POLISHED, PUBLISHED)
- On version creation
- Scheduled (hourly, daily)

**Manual Sync:**
- "Push to Drive" button
- "Pull from Drive" button
- "Sync Now" (two-way)

**Selective Sync:**
- Choose which projects to sync
- Choose which chapters to sync
- Exclude drafts or include all versions

#### 4. Conflict Resolution
**Scenario:** User edits chapter in InkWright AND in Google Drive

**Resolution:**
1. Detect conflict on sync
2. Show diff view
3. Options:
   - Keep InkWright version
   - Keep Google Drive version
   - Merge changes (manual)
   - Save both as separate versions

---

## Database Schema (Already Added)

### UserSettings (Enhanced)
```prisma
model UserSettings {
  id                String   @id
  userId            String   @unique
  
  // ... existing fields ...
  
  // Google Drive integration
  gdriveEnabled     Boolean  @default(false)
  gdriveRefreshToken String? // Encrypted OAuth token
  gdriveFolderId    String?  // Root folder ID
  
  createdAt         DateTime
  updatedAt         DateTime
}
```

### Future: GDriveSync Model (When Implementing)
```prisma
model GDriveSync {
  id          String   @id
  userId      String
  chapterId   String
  driveFileId String   // Google Drive file ID
  lastSynced  DateTime
  syncStatus  String   // synced, pending, conflict, error
  
  user        User
  chapter     Chapter
  
  @@unique([userId, chapterId])
  @@index([userId, syncStatus])
}
```

---

## Implementation Plan (Future)

### Phase 1: Google Cloud Setup
1. Create Google Cloud Project
2. Enable Google Drive API
3. Configure OAuth 2.0 consent screen
4. Create OAuth credentials
5. Set up redirect URIs

### Phase 2: Backend Integration
6. Install Google Drive SDK (`googleapis`)
7. Implement OAuth flow
8. Create Drive service wrapper
9. Build sync logic (push/pull)
10. Add conflict detection

### Phase 3: Frontend UI
11. Add "Connect Google Drive" in Settings
12. OAuth authorization flow
13. Sync status indicators
14. Conflict resolution UI
15. Sync history view

### Phase 4: Testing & Security
16. Test OAuth flow
17. Test sync scenarios
18. Security audit (token encryption)
19. Rate limiting
20. Error handling

---

## User Workflows (Future)

### Workflow 1: Initial Setup

**Steps:**
1. Go to Settings > Cloud Storage
2. Click "Connect Google Drive"
3. Authorize InkWright (OAuth)
4. Choose root folder or create new
5. Select projects to sync
6. Click "Start Syncing"

**Result:**
- Folders created in Google Drive
- Initial sync of all chapters
- Auto-sync enabled

### Workflow 2: External Editing

**Scenario:** User wants to edit in Google Docs

**Steps:**
1. Open chapter in Google Drive
2. Edit in Google Docs
3. Save changes
4. Return to InkWright
5. Click "Sync from Drive"
6. Review changes
7. Accept or merge

**Result:**
- Chapter updated in InkWright
- New version created
- Change log recorded

### Workflow 3: Backup & Restore

**Scenario:** User loses local data

**Steps:**
1. Reinstall InkWright
2. Login
3. Connect Google Drive
4. Click "Restore from Drive"
5. Select projects to restore
6. Confirm

**Result:**
- All chapters restored
- Version history intact
- References restored

---

## Settings UI (With Google Drive)

```
Settings > Cloud Storage

Google Drive Integration

Status: ⚪ Not Connected

[Connect Google Drive]

─────────────────────────────

Benefits:
• Automatic backup of all chapters
• Edit in Google Docs
• Share with collaborators
• Access from any device

Requirements:
• Silver plan or higher
• Google account

─────────────────────────────

[When Connected:]

Status: ✅ Connected
Account: user@gmail.com
Folder: InkWright/
Last Sync: 2 minutes ago

Sync Settings:
☑ Auto-sync on save
☑ Sync all projects
☐ Include draft versions
☑ Sync references

[Sync Now] [Disconnect]

Sync History:
• Chapter 3 synced - 2 min ago
• Chapter 2 synced - 1 hour ago
• New project created - 3 hours ago
```

---

## API Endpoints (Future)

### OAuth & Connection
- `GET /api/gdrive/auth-url` - Get OAuth URL
- `POST /api/gdrive/callback` - Handle OAuth callback
- `POST /api/gdrive/disconnect` - Disconnect Drive
- `GET /api/gdrive/status` - Check connection status

### Sync Operations
- `POST /api/gdrive/sync/push` - Push to Drive
- `POST /api/gdrive/sync/pull` - Pull from Drive
- `POST /api/gdrive/sync/full` - Two-way sync
- `GET /api/gdrive/sync/status` - Get sync status
- `GET /api/gdrive/sync/history` - Sync history

### Conflict Resolution
- `GET /api/gdrive/conflicts` - List conflicts
- `POST /api/gdrive/conflicts/:id/resolve` - Resolve conflict
- `GET /api/gdrive/conflicts/:id/diff` - Get diff view

---

## Cost Considerations

### Google Drive API
- **Free Tier:** 1 billion requests/day (more than enough)
- **Quota:** 1,000 requests per 100 seconds per user
- **Storage:** User's own Google Drive (no cost to InkWright)

### Implementation Cost
- Development time: ~2-3 weeks
- Testing: ~1 week
- Security review: ~3 days
- **Total:** ~1 month of development

### Subscription Tier
**Recommendation:** Silver plan or higher
- Free users: No cloud sync (encourages upgrades)
- Silver+: Google Drive integration
- Gold+: Additional cloud providers (Dropbox, OneDrive)

---

## Security Considerations

### OAuth Token Storage
- ✅ Store refresh token only (not access token)
- ✅ Encrypt with AES-256
- ✅ Store in database, not localStorage
- ✅ Rotate tokens regularly

### Permissions Requested
- `https://www.googleapis.com/auth/drive.file` - Access only InkWright-created files
- NOT `drive` - Don't request full Drive access

### Data Privacy
- ✅ User owns all data in their Drive
- ✅ InkWright never stores Drive files
- ✅ Sync is user-initiated or scheduled
- ✅ User can disconnect anytime

---

## Alternative: Implement Now vs. Later

### Option A: Implement Now
**Pros:**
- Complete feature from launch
- Competitive advantage
- User data safety from day 1

**Cons:**
- Delays core feature launch
- Requires Google Cloud setup
- Additional testing needed
- More complex initial deployment

### Option B: Implement Later (Recommended)
**Pros:**
- ✅ Focus on core features first
- ✅ Launch faster
- ✅ Schema already prepared
- ✅ Can add as premium feature
- ✅ Time to set up Google Cloud properly

**Cons:**
- Users must wait for cloud sync
- Potential early user data loss risk

**Recommendation:** **Implement Later**
- Database is ready (fields added)
- Core features more important
- Can launch without it
- Add in v1.1 or v1.2

---

## Workbench Navigation (Final)

### Top-Level Navigation
```
┌─────────────────────────────────────────────┐
│ InkWright Studio                            │
│                                             │
│ Dashboard | Workbench | Analysis | Publish │
│                                             │
└─────────────────────────────────────────────┘
```

### Workbench Sub-Navigation
```
┌─────────────────────────────────────────────┐
│ WORKBENCH                                   │
│                                             │
│ Editor | Chapters | References | World      │
│                                             │
└─────────────────────────────────────────────┘
```

### Icon Mapping (Lucide React)
- **Workbench:** `Wrench` or `Hammer` or `Tool`
- **Editor:** `PenTool` or `Edit3`
- **Chapters:** `BookOpen` or `FileText`
- **References:** `Library` or `FolderOpen`
- **World Builder:** `Globe` or `Map`

---

## Summary

### Current Status
- ✅ **Workbench navigation structure designed**
- ✅ **Google Drive schema fields added**
- ✅ **Implementation plan documented**
- ⏳ **Google Drive implementation deferred**

### Next Steps
1. **Now:** Run migrations with current schema (includes GDrive fields)
2. **Now:** Build Workbench UI structure
3. **Later:** Set up Google Cloud Project
4. **Later:** Implement Google Drive sync

### Benefits of This Approach
- Schema is future-proof
- No migration needed later for GDrive
- Can launch without cloud sync
- Easy to add when ready
- Premium feature opportunity

**Ready to proceed with migrations?** The database is complete and includes everything needed for both current features and future Google Drive integration! 🚀
