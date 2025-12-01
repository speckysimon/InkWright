# InkWright Series & Trilogy Management

## Problem Statement
Authors writing trilogies or series need to maintain consistency across multiple books:
- Same characters appearing in multiple books
- Shared locations across the series
- Consistent timeline and world-building
- Shared reference materials (style guides, world bibles)

## Solution: Series/Collection System

### Architecture

**Series Model:**
- Container for multiple related books (trilogy, series, etc.)
- Stores shared references, characters, and locations
- All books in series can access series-wide content

**Project Model (Books):**
- Individual books within a series
- Can have book-specific content
- Can access both series-wide AND book-specific content
- Optional `seriesId` - standalone books don't need a series

### Database Structure

```prisma
model Series {
  id          String   @id
  name        String   // "The Dark Tower Series", "Mistborn Trilogy"
  description String?
  userId      String
  
  projects    Project[]    // Books in this series
  references  Reference[]  // Shared references
  characters  Character[]  // Shared characters
  locations   Location[]   // Shared locations
}

model Project {
  id          String   @id
  title       String   // "Book 1: The Fellowship"
  seriesId    String?  // Optional: link to series
  bookNumber  Int?     // 1, 2, 3, etc.
  
  // Book-specific content
  chapters    Chapter[]
  references  Reference[]  // Book-specific references
  characters  Character[]  // Book-specific characters
  locations   Location[]   // Book-specific locations
}

model Reference {
  projectId   String?  // Book-specific
  seriesId    String?  // Series-wide (shared)
  category    String   // character_outline, location_outline, etc.
}

model Character {
  projectId   String?  // Book-specific character
  seriesId    String?  // Series-wide character (appears in multiple books)
}

model Location {
  projectId   String?  // Book-specific location
  seriesId    String?  // Series-wide location
}
```

---

## User Workflows

### Creating a Trilogy

**Scenario:** Author wants to write a fantasy trilogy with shared characters and world.

**Steps:**
1. Click **"Create Series"** from dashboard
2. Enter series name: "The Dragon Chronicles"
3. Add description: "Epic fantasy trilogy about dragon riders"
4. Click **"Create"**

**Result:** Series created, ready to add books.

### Adding Books to Series

**Option A: Create New Book in Series**
1. From Series page, click **"Add Book"**
2. Enter title: "Book 1: The Dragon's Egg"
3. Set book number: 1
4. Click **"Create"**

**Option B: Add Existing Book to Series**
1. Go to standalone project
2. Click **"Add to Series"**
3. Select series from dropdown
4. Set book number
5. Choose what to share:
   - ☑ Move characters to series (share across books)
   - ☑ Move locations to series (share across books)
   - ☑ Move references to series (share across books)
6. Click **"Add to Series"**

### Working with Shared Content

**Scenario:** Author creates a character in Book 1 that will appear in all three books.

**Steps:**
1. In Book 1, use Character Creator
2. Generate character profile for "Aria the Dragon Rider"
3. When saving, choose:
   - ⚪ **Book-specific** (only in Book 1)
   - ⚫ **Series-wide** (available in all books)
4. Select "Series-wide"
5. Character now appears in all books in the series

**Result:**
- Book 1: Can see and edit Aria
- Book 2: Can see and edit Aria (same character, shared)
- Book 3: Can see and edit Aria (same character, shared)
- Changes to Aria in any book update across all books

---

## Reference Categories

Based on your screenshot, references are organized into:

### 1. Character Outlines
- Individual character profiles
- Can be book-specific or series-wide
- Includes AI-generated image prompts

### 2. Location Outlines
- Location profiles with descriptions
- Can be book-specific or series-wide
- Includes AI-generated image prompts

### 3. Timelines
- Chronological event timelines
- Typically series-wide for consistency
- Can have book-specific timeline views

### 4. Story Canon
- World-building documents
- Lore, magic systems, history
- Usually series-wide

### 5. Other
- Style guides
- Research documents
- Custom templates
- Any other reference material

---

## UI Components

### Series Dashboard

```
Series: The Dragon Chronicles
├── Books (3)
│   ├── Book 1: The Dragon's Egg (Active)
│   ├── Book 2: The Dragon's Flight (Draft)
│   └── Book 3: The Dragon's Legacy (Planned)
├── Shared Characters (12)
├── Shared Locations (8)
├── Shared References (5)
└── Actions: Add Book, Manage Series, Delete Series
```

### Project Switcher with Series

```
Current: Book 1: The Dragon's Egg

[Dropdown Menu]
├── SERIES: The Dragon Chronicles
│   ├── Book 1: The Dragon's Egg ✓
│   ├── Book 2: The Dragon's Flight
│   └── Book 3: The Dragon's Legacy
├── ────────────────────────
├── STANDALONE BOOKS
│   ├── My Memoir
│   └── Short Story Collection
└── ────────────────────────
    ├── Create New Book
    └── Create New Series
```

### Reference Library with Series Context

```
Reference Documents

[Viewing: Book 1 + Series References]

CATEGORIES:
├── Character Outlines (15)
│   ├── 📘 Series Characters (12)
│   └── 📕 Book 1 Only (3)
├── Location Outlines (10)
│   ├── 📘 Series Locations (8)
│   └── 📕 Book 1 Only (2)
├── Timelines (1)
│   └── 📘 Series Timeline
├── Story Canon (3)
│   └── 📘 All series-wide
└── Other (2)
    ├── 📘 Series Style Guide
    └── 📕 Book 1 Notes

Legend:
📘 = Series-wide (shared across all books)
📕 = Book-specific (only in this book)
```

### Character Library with Series Context

```
Characters

[Viewing: Book 1 + Series Characters]

Filters:
☑ Show series characters
☑ Show book-specific characters

Sort: Name | Created | Last Edited

[Character Cards]

┌─────────────────────────────┐
│ 📘 Aria the Dragon Rider    │
│ Series Character            │
│ Appears in: Books 1, 2, 3   │
│ Last edited: 2 days ago     │
│ [View] [Edit] [Prompt]      │
└─────────────────────────────┘

┌─────────────────────────────┐
│ 📕 Marcus the Blacksmith    │
│ Book 1 Only                 │
│ Last edited: 1 week ago     │
│ [View] [Edit] [Prompt]      │
│ [Move to Series]            │
└─────────────────────────────┘
```

---

## Content Scope Rules

### When Viewing a Book in a Series:

**You See:**
- ✅ All series-wide characters
- ✅ All series-wide locations
- ✅ All series-wide references
- ✅ All book-specific characters
- ✅ All book-specific locations
- ✅ All book-specific references

**You Can:**
- ✅ Create new series-wide content
- ✅ Create new book-specific content
- ✅ Edit series-wide content (affects all books)
- ✅ Edit book-specific content (only this book)
- ✅ Move book-specific content to series-wide
- ✅ Copy series-wide content to book-specific (create variant)

### When Viewing a Standalone Book:

**You See:**
- ✅ Only this book's content

**You Can:**
- ✅ Create content for this book
- ✅ Add book to a series (existing or new)

---

## AI Tool Integration

### Character Creator with Series

When creating a character:
```
Character Creator

Name: Aria the Dragon Rider
Description: [...]

[Generate Profile]

Save As:
⚪ Book-specific (only in "Book 1: The Dragon's Egg")
⚫ Series-wide (available in all books of "The Dragon Chronicles")

[Save Character]
```

### Location Creator with Series

When creating a location:
```
Location Creator

Name: Dragon's Peak
Description: [...]

[Generate Profile]

Save As:
⚪ Book-specific (only in "Book 1: The Dragon's Egg")
⚫ Series-wide (available in all books of "The Dragon Chronicles")

[Save Location]
```

### Reference Upload with Series

When uploading a reference:
```
Upload Reference

File: world-magic-system.pdf
Category: Story Canon

Save As:
⚪ Book-specific
⚫ Series-wide (recommended for Story Canon)

[Upload]
```

---

## Navigation Structure

### Main Navigation (Updated)

```
├── Dashboard
├── Projects & Series ⭐ NEW
│   ├── My Books
│   ├── My Series
│   └── Create New
├── Editor
├── Chapters
├── References (context-aware)
├── World Builder Tools ⭐ NEW (grouped)
│   ├── Character Creator
│   ├── Location Creator
│   └── Timeline Builder
├── Analysis History
├── Cover Art
├── Publish
└── Settings
```

---

## API Endpoints

### Series Management
- `GET /api/users/:userId/series` - List all series
- `POST /api/series` - Create new series
- `GET /api/series/:seriesId` - Get series details
- `PUT /api/series/:seriesId` - Update series
- `DELETE /api/series/:seriesId` - Delete series
- `GET /api/series/:seriesId/books` - List books in series
- `POST /api/series/:seriesId/books` - Add book to series
- `DELETE /api/series/:seriesId/books/:projectId` - Remove book from series

### Content with Series Context
- `GET /api/projects/:projectId/characters?includeSeriesCharacters=true`
- `GET /api/projects/:projectId/locations?includeSeriesLocations=true`
- `GET /api/projects/:projectId/references?includeSeriesReferences=true`

### Moving Content
- `POST /api/characters/:id/move-to-series` - Move character from book to series
- `POST /api/locations/:id/move-to-series` - Move location from book to series
- `POST /api/references/:id/move-to-series` - Move reference from book to series

---

## Example: Writing a Trilogy

### Setup Phase
1. Create series: "The Stormlight Archive"
2. Add Book 1: "The Way of Kings"
3. Add Book 2: "Words of Radiance"
4. Add Book 3: "Oathbringer"

### World Building Phase (Series-Wide)
1. Create series-wide characters:
   - Kaladin (appears in all books)
   - Shallan (appears in all books)
   - Dalinar (appears in all books)

2. Create series-wide locations:
   - Roshar (the world)
   - Urithiru (the tower)
   - The Shattered Plains

3. Upload series-wide references:
   - Magic system document
   - World history timeline
   - Style guide

### Writing Phase (Book-Specific)
1. Switch to Book 1
2. See all series characters/locations
3. Create Book 1-specific characters (minor characters)
4. Write chapters using both series and book content
5. Generate cover art for Book 1

### Consistency Phase
1. Use CANON tool - checks against series references
2. Use Timeline Builder - see events across all books
3. Edit series characters - updates reflected in all books

---

## Benefits

### For Authors:
- ✅ Maintain consistency across series
- ✅ No duplicate character/location creation
- ✅ Single source of truth for world-building
- ✅ Easy to see what's shared vs. book-specific

### For InkWright:
- ✅ Encourages users to write series (more engagement)
- ✅ Reduces duplicate data storage
- ✅ Better AI analysis (more context from series)
- ✅ Upsell opportunity (series management in higher tiers)

---

## Subscription Tier Considerations

### Free Plan
- 1 series max
- 3 books total (across all series and standalone)

### Silver Plan
- 3 series max
- 10 books total

### Gold Plan
- 10 series max
- 30 books total

### Platinum Plan
- Unlimited series
- Unlimited books

---

## Migration Strategy

### For Existing Users:
1. Detect related projects (similar names, shared content)
2. Suggest creating a series
3. Offer one-click migration
4. Preview what will be shared
5. Confirm and migrate

**Example Prompt:**
```
We noticed you have these related projects:
- "Trilogy Book 1"
- "Trilogy Book 2"
- "Trilogy Book 3"

Would you like to create a series?
This will let you share characters, locations, and references
across all three books for better consistency.

[Create Series] [Not Now]
```

---

## Implementation Priority

### Phase 1: Database & Backend
1. ✅ Add Series model to schema
2. ✅ Update Reference, Character, Location models
3. ⏳ Run migrations
4. ⏳ Create Series CRUD API endpoints

### Phase 2: UI Components
5. Build Series creation/management UI
6. Update Project Switcher to show series
7. Add series context to Reference Library
8. Add series context to Character/Location libraries

### Phase 3: Content Scope
9. Implement "Save As" (book vs. series) in creators
10. Add "Move to Series" functionality
11. Update AI tools to use series context

### Phase 4: Polish
12. Add series dashboard
13. Implement migration suggestions
14. Add series-specific analytics
