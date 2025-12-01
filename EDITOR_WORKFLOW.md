# InkWright Editor - Status Workflow & Version Tracking

## Overview
Chapter-level editor with status-based workflow, version tracking, and AI score gating for publication.

---

## Status Workflow

### Four Status Levels

```
DRAFT → EDITED → POLISHED → PUBLISHED
```

Each status has specific capabilities and requirements:

---

### 1. DRAFT Mode

**Purpose:** Initial writing and real-time feedback

**Capabilities:**
- ✅ **Write directly in editor** - Live text input
- ✅ **Real-time word count**
- ✅ **Auto-save** (every 30 seconds)
- ✅ **AI feedback while writing** - Quick analysis on demand
- ✅ **Inline suggestions** - Grammar, style, flow
- ✅ **Upload chapter file** (PDF, DOCX, MD)
- ✅ **Paste text**
- ✅ **Edit freely** - No restrictions

**AI Tools Available:**
- Quick PROOFING (lightweight, fast)
- Style check
- Word count analysis
- Readability score

**Restrictions:**
- ❌ Cannot mark as EDITED until chapter is complete
- ❌ Cannot run full AI analysis suite (save tokens)

**Version Tracking:**
- Auto-saves create version snapshots
- Can revert to previous draft versions
- No formal version numbers yet

**UI Indicators:**
- Status badge: `DRAFT` (gray)
- "Complete Draft" button (when ready to move to EDITED)

---

### 2. EDITED Mode

**Purpose:** Refinement and comprehensive AI analysis

**Capabilities:**
- ✅ **Upload full chapter only** - No live editing
- ✅ **Replace entire chapter** with edited version
- ✅ **Full AI analysis suite** - All tools available
- ✅ **Version comparison** - Compare with previous versions
- ✅ **Track changes** - See what changed from DRAFT

**AI Tools Available:**
- Full PROOFING analysis
- CANON check
- HISTORY check (if applicable)
- Character consistency
- Location consistency
- Timeline verification

**Restrictions:**
- ❌ **No live editing** - Must upload complete chapter
- ❌ Cannot mark as POLISHED until AI score ≥ 8.0
- ❌ Cannot skip back to DRAFT (creates new version instead)

**Version Tracking:**
- Each upload creates new version (v2, v3, etc.)
- Version notes required: "What changed?"
- AI score tracked per version

**UI Indicators:**
- Status badge: `EDITED` (blue)
- Score display: "Last Score: 7.5 / 10"
- "Mark as Polished" button (enabled when score ≥ 8.0)

---

### 3. POLISHED Mode

**Purpose:** Final refinement before publication

**Capabilities:**
- ✅ **Upload full chapter only** - No live editing
- ✅ **Final AI polish** - Highest quality analysis
- ✅ **Export preview** - See how it will look in EPUB
- ✅ **Compare all versions** - Full version history

**AI Tools Available:**
- Premium PROOFING (most thorough)
- Final CANON verification
- Publication readiness check
- Style guide compliance check

**Restrictions:**
- ❌ **No live editing** - Must upload complete chapter
- ❌ **Cannot mark as PUBLISHED until AI score ≥ 9.2**
- ❌ Cannot skip back to EDITED (creates new version instead)

**Version Tracking:**
- Each upload creates new version
- Version notes required
- AI score must improve or maintain ≥ 9.0

**UI Indicators:**
- Status badge: `POLISHED` (green)
- Score display: "Highest Score: 9.1 / 10" (with progress to 9.2)
- "Publish Chapter" button (enabled when score ≥ 9.2)

---

### 4. PUBLISHED Mode

**Purpose:** Finalized, publication-ready chapter

**Capabilities:**
- ✅ **View only** - No editing allowed
- ✅ **Export to EPUB** - Include in book export
- ✅ **Download** - PDF, DOCX, MD
- ✅ **View version history** - All previous versions preserved

**AI Tools Available:**
- Read-only analysis view
- Historical score tracking

**Restrictions:**
- ❌ **No editing** - Chapter is locked
- ❌ **Cannot change status** - Published is final
- ❌ To make changes: "Create New Version" (starts new DRAFT)

**Requirements to Reach Published:**
- ✅ AI score ≥ 9.2 in POLISHED mode
- ✅ All CANON checks passed
- ✅ All consistency checks passed
- ✅ User confirmation: "Publish this chapter?"

**Version Tracking:**
- Published version is locked
- Version marked as "Published v5"
- Cannot be deleted (only archived)

**UI Indicators:**
- Status badge: `PUBLISHED` (gold)
- Score display: "Published Score: 9.4 / 10"
- "Create New Version" button (if changes needed)

---

## Version Tracking System

### How Versions Work

**Version Numbers:**
- Start at v1 (initial DRAFT)
- Increment with each significant change
- Format: v1, v2, v3, etc.

**When Versions Are Created:**
1. **Manual Save** - User clicks "Save New Version"
2. **Status Change** - Moving from DRAFT → EDITED creates new version
3. **Upload** - Uploading new chapter file in EDITED/POLISHED creates version
4. **AI Analysis** - Running full analysis saves current state as version

**Version Metadata:**
- Version number
- Status at time of save
- Word count
- AI score (if analyzed)
- Change note (user-provided)
- Timestamp

**Version Comparison:**
- Side-by-side text diff
- Word count change
- Score improvement
- Highlight additions/deletions

---

## AI Score Gating

### Score Requirements

| Status Transition | Minimum Score Required |
|-------------------|------------------------|
| DRAFT → EDITED | None (user decides) |
| EDITED → POLISHED | 8.0 / 10 |
| POLISHED → PUBLISHED | 9.2 / 10 |

### How Scoring Works

**Score Calculation:**
- AI analysis returns score (0-10)
- Score based on:
  - Grammar and style (20%)
  - Canon consistency (20%)
  - Character consistency (15%)
  - Plot coherence (15%)
  - Historical accuracy (10%, if applicable)
  - Tone and voice (10%)
  - Overall quality (10%)

**Score Tracking:**
- `lastScore` - Most recent analysis score
- `highestScore` - Best score ever achieved for this chapter
- Both stored in Chapter model

**Score Display:**
```
Current Score: 8.7 / 10
Highest Score: 9.0 / 10
Required for Published: 9.2 / 10

Progress: ████████░░ 87%
```

**Score Improvement Tips:**
- AI provides specific feedback
- "Fix these 3 issues to improve score"
- Estimated score after fixes

---

## Editor UI Components

### Draft Mode Editor

```
Chapter 3: The Fog Over Komárom

Status: [DRAFT] (gray badge)
Word Count: 2,847 | Auto-saved 2 min ago

┌─────────────────────────────────────────┐
│                                         │
│  [Live text editor]                     │
│                                         │
│  The fog clung to the Danube like a     │
│  shroud. Komárom's stone walls rose     │
│  from the mist...                       │
│                                         │
│  [Continue writing...]                  │
│                                         │
└─────────────────────────────────────────┘

Actions:
[Quick Proofing] [Save Version] [Complete Draft]

AI Feedback (Live):
✓ Good pacing
⚠ Consider varying sentence length
✓ Strong atmospheric description
```

### Edited Mode Editor

```
Chapter 3: The Fog Over Komárom

Status: [EDITED] (blue badge)
Current Version: v3
Last Score: 7.8 / 10 (Need 8.0 for Polished)

Upload Options:
[Upload Chapter File] [Paste Full Text]

Supported: PDF, DOCX, MD

─────────────────────────────

Current Chapter (v3):
[View Only - Click to expand]

─────────────────────────────

Version History:
• v3 (current) - 7.8/10 - "Fixed dialogue pacing"
• v2 - 7.2/10 - "Added sensory details"
• v1 (draft) - 6.5/10 - "Initial draft"

Actions:
[Run Full Analysis] [Compare Versions] [Mark as Polished] (disabled)

AI Feedback:
Score: 7.8 / 10

To reach 8.0:
• Fix 2 canon inconsistencies (Izabella's age)
• Improve 3 dialogue tags
• Strengthen opening paragraph
```

### Polished Mode Editor

```
Chapter 3: The Fog Over Komárom

Status: [POLISHED] (green badge)
Current Version: v5
Highest Score: 9.1 / 10 (Need 9.2 for Published)

Upload Options:
[Upload Final Version] [Paste Final Text]

─────────────────────────────

Score Progress:
Current: 9.1 / 10
Required: 9.2 / 10
Progress: ████████████████████░ 91%

Almost there! 0.1 points to go.

─────────────────────────────

AI Feedback:
Score: 9.1 / 10

Excellent work! To reach 9.2:
• Polish final paragraph transition
• Verify one historical detail (Komárom garrison size)

Estimated score after fixes: 9.3 / 10

Actions:
[Run Final Analysis] [Export Preview] [Publish Chapter] (disabled)
```

### Published Mode View

```
Chapter 3: The Fog Over Komárom

Status: [PUBLISHED] ⭐ (gold badge)
Published Version: v6
Published Score: 9.4 / 10
Published: Dec 1, 2025

This chapter is locked and cannot be edited.

[View Chapter] [Download PDF] [Download DOCX]

─────────────────────────────

Version History (6 versions):
• v6 (published) - 9.4/10 - "Final polish"
• v5 (polished) - 9.1/10 - "Historical verification"
• v4 (polished) - 8.9/10 - "Dialogue refinement"
• v3 (edited) - 7.8/10 - "Fixed dialogue pacing"
• v2 (edited) - 7.2/10 - "Added sensory details"
• v1 (draft) - 6.5/10 - "Initial draft"

─────────────────────────────

Need to make changes?
[Create New Version] (starts new DRAFT)
```

---

## Workflow Examples

### Example 1: Writing a New Chapter

**Step 1: Create Chapter (DRAFT)**
1. Click "New Chapter"
2. Enter title: "Chapter 3: The Fog Over Komárom"
3. Start writing in editor
4. Auto-saves every 30 seconds
5. Request quick proofing as you write
6. Word count: 2,847

**Step 2: Complete Draft**
1. Click "Complete Draft"
2. System prompts: "Mark as EDITED?"
3. Confirm
4. Status changes to EDITED
5. Version v1 saved

**Step 3: Edit and Improve (EDITED)**
1. Run full AI analysis
2. Score: 6.5 / 10
3. Review feedback
4. Edit chapter in external editor
5. Upload revised version
6. Add change note: "Fixed pacing, added details"
7. Version v2 created
8. Run analysis again: 7.2 / 10
9. Repeat until score ≥ 8.0

**Step 4: Polish (POLISHED)**
1. Score reaches 8.2 / 10
2. Click "Mark as Polished"
3. Status changes to POLISHED
4. Run premium analysis
5. Score: 8.9 / 10
6. Make final refinements
7. Upload polished version
8. Score: 9.3 / 10 ✓

**Step 5: Publish**
1. Score ≥ 9.2 achieved
2. Click "Publish Chapter"
3. Confirm: "This will lock the chapter"
4. Status changes to PUBLISHED
5. Chapter locked
6. Ready for EPUB export

---

### Example 2: Improving a Published Chapter

**Scenario:** You published Chapter 3, but later realize you need to change a character detail.

**Steps:**
1. Open published Chapter 3
2. Click "Create New Version"
3. System creates Chapter 3 (v7) in DRAFT mode
4. Published version (v6) remains locked
5. Make changes in new DRAFT
6. Go through workflow again: DRAFT → EDITED → POLISHED → PUBLISHED
7. New published version (v7) replaces v6 in EPUB exports
8. Old version (v6) preserved in history

---

## Database Schema

### Chapter Model (Enhanced)
```prisma
model Chapter {
  id          String   @id
  projectId   String
  title       String
  chapterNumber Int?
  
  // Current content
  content     String
  wordCount   Int
  
  // Status workflow
  status      String   @default("draft")
  
  // AI scoring
  highestScore Float?
  lastScore    Float?
  
  // Version tracking
  currentVersion Int   @default(1)
  
  // Metadata
  notes       String?
  createdAt   DateTime
  updatedAt   DateTime
  
  // Relations
  project     Project
  versions    ChapterVersion[]
  analyses    AIAnalysis[]
}
```

### ChapterVersion Model (New)
```prisma
model ChapterVersion {
  id          String   @id
  chapterId   String
  versionNumber Int
  content     String
  wordCount   Int
  status      String
  score       Float?
  changeNote  String?
  createdAt   DateTime
  
  chapter     Chapter
  
  @@unique([chapterId, versionNumber])
}
```

---

## API Endpoints

### Chapter Management
- `POST /api/chapters` - Create new chapter (DRAFT)
- `GET /api/chapters/:id` - Get chapter details
- `PUT /api/chapters/:id/content` - Update content (DRAFT only)
- `PUT /api/chapters/:id/status` - Change status (with validation)
- `DELETE /api/chapters/:id` - Delete chapter (not PUBLISHED)

### Version Management
- `GET /api/chapters/:id/versions` - List all versions
- `POST /api/chapters/:id/versions` - Create new version
- `GET /api/chapters/:id/versions/:versionNumber` - Get specific version
- `POST /api/chapters/:id/versions/:versionNumber/restore` - Restore old version

### Status Transitions
- `POST /api/chapters/:id/complete-draft` - DRAFT → EDITED
- `POST /api/chapters/:id/mark-polished` - EDITED → POLISHED (requires score ≥ 8.0)
- `POST /api/chapters/:id/publish` - POLISHED → PUBLISHED (requires score ≥ 9.2)

### AI Analysis
- `POST /api/chapters/:id/analyze` - Run AI analysis
- `GET /api/chapters/:id/score` - Get current score
- `GET /api/chapters/:id/score-history` - Score progression

---

## Business Rules

### Status Transition Rules

**DRAFT → EDITED:**
- ✅ Allowed anytime
- ✅ No score requirement
- ✅ User decides when draft is complete

**EDITED → POLISHED:**
- ✅ Requires AI score ≥ 8.0
- ❌ Blocked if score < 8.0
- ✅ Must pass CANON checks

**POLISHED → PUBLISHED:**
- ✅ Requires AI score ≥ 9.2
- ❌ Blocked if score < 9.2
- ✅ Must pass all consistency checks
- ✅ Requires user confirmation

**PUBLISHED → New Version:**
- ✅ Creates new DRAFT (new version number)
- ✅ Original PUBLISHED version preserved
- ✅ New version goes through full workflow

### Editing Rules

**DRAFT Mode:**
- ✅ Live editing allowed
- ✅ Auto-save enabled
- ✅ Upload/paste allowed

**EDITED/POLISHED Mode:**
- ❌ No live editing
- ✅ Upload full chapter only
- ✅ Paste full chapter only
- ✅ Each upload creates new version

**PUBLISHED Mode:**
- ❌ No editing
- ❌ No uploads
- ✅ View only
- ✅ Create new version to make changes

---

## Success Metrics

### Chapter Progression
- Average time in each status
- Versions per chapter before publishing
- Score improvement rate
- Chapters reaching published status

### Quality Metrics
- Average published score
- Score distribution by status
- Most common feedback themes
- Improvement from v1 to published

### User Behavior
- Draft mode usage (live editing vs. upload)
- Version comparison frequency
- Score-gated transitions (how often blocked)
- Published chapters per project

---

This workflow ensures quality control while providing flexibility for different writing styles! 📝✨
