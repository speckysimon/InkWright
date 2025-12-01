# InkWright Publishing Features

## 1. AI Cover Art Generator

### Overview
Generate professional book covers using AI image generation (DALL-E, Midjourney, Stable Diffusion).

### Features
- **Text-to-Image Generation**
  - Natural language prompts (e.g., "Dark fantasy castle at sunset with dragons")
  - Style presets: Fantasy, Thriller, Romance, Sci-Fi, Historical, Literary, etc.
  - Automatic genre-appropriate styling
  - Standard ebook dimensions (1600x2560px)

- **Cover Variations**
  - Generate multiple options from same prompt
  - Save favorites to project
  - Compare side-by-side
  - Regenerate with tweaked prompts

- **Customization**
  - Add title and author text overlay
  - Font selection
  - Color adjustments
  - Crop and resize tools

- **Integration**
  - Link cover to project
  - Use in EPUB export
  - Download high-res for print (300 DPI)
  - Export to various formats (PNG, JPG, PDF)

### UI Components
```
Cover Art Generator Page:
├── Prompt Input (textarea with examples)
├── Style Selector (dropdown: Fantasy, Thriller, etc.)
├── Advanced Options (collapsed)
│   ├── Dimensions selector
│   ├── Provider preference (DALL-E, Midjourney, SD)
│   └── Negative prompts
├── Generate Button (shows token cost)
├── Generated Covers Gallery
│   ├── Thumbnail grid
│   ├── Full preview modal
│   ├── Actions: Select, Download, Regenerate, Delete
│   └── Cost tracking per generation
└── Selected Cover Preview (for current project)
```

### Cost Tracking
- DALL-E 3: ~$0.04 per image (1024x1024)
- Midjourney: ~$0.10 per image (via API)
- Stable Diffusion: ~$0.02 per image
- Stored in `CoverArt.cost` field
- Deducted from user's token balance

---

## 2. EPUB Export & Publishing

### Overview
Convert your project chapters into a professional EPUB file ready for Amazon KDP, Apple Books, etc.

### Features
- **Chapter Selection**
  - Drag-and-drop chapter ordering
  - Include/exclude chapters
  - Preview chapter list
  - Auto-detect chapter titles

- **Metadata Editor**
  - Title & Subtitle
  - Author name
  - ISBN (optional)
  - Publisher
  - Publication date
  - Language (en-GB, en-US, etc.)
  - Genre/categories
  - Description/blurb
  - Keywords for discoverability

- **Cover Integration**
  - Select from generated covers
  - Upload custom cover
  - Preview cover in EPUB

- **Formatting Options**
  - Font selection
  - Chapter heading styles
  - Paragraph spacing
  - Page breaks
  - Table of contents generation

- **Export Process**
  - Background processing (queue system)
  - Email notification when complete
  - Download link (expires in 7 days)
  - File size optimization
  - EPUB validation

### UI Components
```
EPUB Export Page:
├── Project Selector (dropdown)
├── Chapter Selection Panel
│   ├── Available Chapters (drag source)
│   ├── Selected Chapters (drag target, sortable)
│   └── Chapter preview on hover
├── Metadata Form
│   ├── Basic Info (title, author, ISBN)
│   ├── Publishing Details (publisher, date, language)
│   ├── Marketing (description, keywords, genre)
│   └── Cover Art Selector
├── Formatting Options (collapsed)
│   ├── Font family & size
│   ├── Chapter heading style
│   ├── Spacing preferences
│   └── TOC options
├── Preview Button (opens EPUB preview)
├── Export Button
│   ├── Shows estimated file size
│   ├── Processing status indicator
│   └── Download link when complete
└── Export History
    ├── Past exports with download links
    ├── Re-export with same settings
    └── Delete old exports
```

### Technical Implementation
- **EPUB Generation Library:** `epub-gen` or `archiver` + custom builder
- **Queue System:** BullMQ for background processing
- **Storage:** DigitalOcean Spaces or local filesystem
- **Validation:** EPUBCheck integration
- **Format:** EPUB 3.0 standard

### Export Status Flow
1. **Pending:** User submits export request
2. **Processing:** Queue picks up job, generates EPUB
3. **Completed:** File ready, user notified
4. **Failed:** Error logged, user notified with details

---

## 3. Public Landing Page (Non-Authenticated)

### Overview
Marketing website showcasing InkWright features, pricing, and success stories.

### Sections

#### Hero Section
- **Headline:** "Write. Analyze. Publish. All in One Place."
- **Subheadline:** "AI-powered writing studio for authors who demand excellence"
- **CTA Buttons:** "Start Free Trial" | "View Pricing"
- **Hero Image/Video:** Demo of editor in action

#### Key Features Showcase
- **Visual Cards with Icons:**
  1. **AI Editorial Tools** - Proofing, Canon checking, Historical accuracy
  2. **Character & World Building** - Character creator, Location creator, Timeline builder
  3. **Reference Management** - Upload story bibles, character sheets, style guides
  4. **Cover Art Generator** - AI-powered professional book covers
  5. **EPUB Export** - One-click publishing to Amazon KDP
  6. **Analysis History** - Track improvements over time

#### Pricing Plans
- **Comparison Table:**
  - Free, Silver, Gold, Platinum tiers
  - Feature checkmarks
  - Monthly token limits
  - Prominent "Choose Plan" buttons
  - Annual discount badge (e.g., "Save 20%")

#### This Week's Books Section
- **Carousel/Grid of Featured Books:**
  - Cover image (from `FeaturedBook.coverUrl`)
  - Title & Author
  - Short description (truncated)
  - Genre badge
  - "View on Amazon" button (opens `amazonUrl` in new tab)
  - Auto-rotates weekly

- **Admin Management:**
  - Add/edit/remove featured books
  - Set week to feature
  - Display order
  - Activate/deactivate

#### Social Proof
- **User Testimonials:**
  - Author quotes
  - Profile photos
  - Book covers they created
  - "Published with InkWright" badge

#### FAQ Section
- Common questions about AI tools
- Pricing and subscriptions
- Publishing process
- Data privacy

#### Footer
- Links: About, Blog, Support, Terms, Privacy
- Social media icons
- Newsletter signup

### UI Components
```
Landing Page Structure:
├── Navigation Bar (sticky)
│   ├── Logo
│   ├── Features | Pricing | Books | Blog
│   └── Login | Sign Up (buttons)
├── Hero Section
├── Features Grid (3 columns)
├── How It Works (3-step process)
├── Pricing Table
├── This Week's Books
│   ├── Book Card Component (reusable)
│   │   ├── Cover image
│   │   ├── Title & Author
│   │   ├── Genre badge
│   │   ├── Description (2 lines max)
│   │   └── Amazon CTA button
│   └── Carousel controls
├── Testimonials Slider
├── FAQ Accordion
└── Footer
```

### Featured Books Management (Admin Panel)

```
Admin > Featured Books:
├── Current Week's Books (editable)
├── Add New Book Form
│   ├── Title
│   ├── Author
│   ├── Cover Upload (or URL)
│   ├── Amazon Link
│   ├── Description (rich text)
│   ├── Genre (dropdown)
│   ├── Week to Feature (date picker)
│   ├── Display Order (number)
│   └── Active toggle
├── Past Featured Books (archive)
└── Preview Landing Page button
```

---

## Navigation Updates

### Public Routes (Non-Authenticated)
- `/` - Landing page
- `/features` - Detailed features page
- `/pricing` - Pricing comparison
- `/books` - All featured books archive
- `/login` - Login page
- `/signup` - Signup page

### Authenticated Routes (User)
- `/dashboard` - Overview
- `/projects` - Project list
- `/editor` - Chapter editor
- `/chapters` - Chapter management
- `/references` - Reference library
- `/history` - Analysis history
- `/timeline` - Timeline builder
- `/cover-art` - Cover generator ⭐ NEW
- `/publish` - EPUB export ⭐ NEW
- `/settings` - User preferences

### Admin Routes
- `/admin` - Admin dashboard
- `/admin/users` - User management
- `/admin/api-keys` - Provider configuration
- `/admin/subscriptions` - Plan management
- `/admin/featured-books` - Marketing content ⭐ NEW
- `/admin/metrics` - Analytics
- `/admin/audit` - Audit log

---

## Icon Mapping (Lucide React)

### Main Navigation
- Dashboard: `LayoutDashboard`
- Projects: `FolderOpen`
- Editor: `PenTool`
- Chapters: `BookOpen`
- References: `Library`
- History: `History`
- Timeline: `GitBranch`
- **Cover Art: `Palette`** ⭐ NEW
- **Publish: `BookCheck`** ⭐ NEW

### Tools
- Proofing: `CheckCircle2`
- Canon: `Shield`
- Historical: `Clock`
- Character: `Users`
- Location: `MapPin`

### Admin
- Users: `UsersRound`
- API Keys: `Key`
- Subscriptions: `CreditCard`
- **Featured Books: `Star`** ⭐ NEW
- Metrics: `BarChart3`
- Audit: `FileText`

### Actions
- Generate: `Sparkles`
- Export: `Download`
- Upload: `Upload`
- Amazon Link: `ExternalLink`

---

## Database Updates Summary

### New Models Added:
1. **CoverArt** - AI-generated book covers
2. **EpubExport** - EPUB generation jobs
3. **FeaturedBook** - Marketing showcase books

### Relations Added:
- `User` → `CoverArt[]`
- `User` → `EpubExport[]`
- `Project` → `CoverArt[]`
- `Project` → `EpubExport[]`

---

## Implementation Priority

### Phase 1: Database & Backend (Current)
1. ✅ Extend Prisma schema
2. ⏳ Run migrations
3. ⏳ Seed admin database

### Phase 2: Publishing Features
4. Build Cover Art Generator page
5. Integrate AI image generation APIs
6. Build EPUB Export page
7. Implement EPUB generation service

### Phase 3: Marketing
8. Build public landing page
9. Create Featured Books admin panel
10. Design responsive layouts

### Phase 4: Polish
11. Add loading states and animations
12. Implement error handling
13. Add analytics tracking
14. SEO optimization for landing page

---

## Cost Considerations

### AI Image Generation
- Average cost per cover: $0.04 - $0.10
- Recommend 3-5 generations per book
- Total: ~$0.20 - $0.50 per book cover

### EPUB Processing
- Minimal cost (CPU time only)
- Storage: ~1-5 MB per EPUB
- DigitalOcean Spaces: $5/month for 250GB

### Token Impact
- Cover generation doesn't use text tokens
- Separate budget/tracking for image generation
- Consider adding "image credits" to subscription plans

---

## Success Metrics

### Cover Art Generator
- Covers generated per user
- Regeneration rate (indicates satisfaction)
- Covers used in EPUB exports
- User feedback on quality

### EPUB Export
- Exports per month
- Average chapters per export
- Download completion rate
- Amazon KDP upload success rate

### Landing Page
- Conversion rate (visitor → signup)
- Featured book click-through rate
- Pricing page engagement
- Newsletter signups
