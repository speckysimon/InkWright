# InkWright Worldbuilding & Project Management Features

## 1. Character Creator with AI Image Prompts

### Overview
Create detailed character profiles and generate AI-optimized image prompts for visual reference.

### Features

#### Character Profile Generation
- **Input:** Short description or detailed background
- **Output:** Comprehensive character profile including:
  - Full name & aliases
  - Physical description
  - Background & history
  - Personality traits
  - Motivations & goals
  - Relationships
  - Skills & abilities
  - Character arc potential

#### AI Image Prompt Generator ⭐ NEW
After creating a character profile, click **"Generate Image Prompt"** to:
1. AI analyzes the character profile
2. Extracts key visual elements (appearance, clothing, mood, setting)
3. Generates optimized prompt for AI art tools
4. Formats for Midjourney, DALL-E, Stable Diffusion

**Example Output:**
```
Portrait of a weathered male warrior in his 40s, scarred face with 
piercing blue eyes, long dark hair tied back, wearing battle-worn 
leather armor, standing in misty forest, dramatic lighting, 
fantasy art style, highly detailed, 4K
```

#### Prompt Actions
- **Copy to Clipboard** - One-click copy for pasting into AI art tools
- **Edit Prompt** - Manually adjust before copying
- **Regenerate** - Ask AI to create alternative prompt
- **Save with Character** - Store prompt with character profile

#### Character Storage
- **Save to Project** - Characters stored per project
- **Quick Access** - Browse all characters in project
- **Search & Filter** - Find characters by name, role, traits
- **Edit & Update** - Modify profiles and regenerate prompts
- **Delete** - Remove unused characters

---

## 2. Location Creator with AI Image Prompts

### Overview
Build detailed location profiles and generate scene-setting image prompts.

### Features

#### Location Profile Generation
- **Input:** Location description or concept
- **Output:** Comprehensive location profile including:
  - Name & type
  - Geographic position & climate
  - Physical description
  - Atmosphere & mood
  - Population & culture
  - History & significance
  - Sensory details
  - Narrative purpose

#### AI Image Prompt Generator ⭐ NEW
After creating a location profile, click **"Generate Image Prompt"** to:
1. AI extracts visual elements (architecture, landscape, atmosphere)
2. Identifies key mood and lighting
3. Generates optimized prompt for AI art generation
4. Formats for various AI art platforms

**Example Output:**
```
Ancient stone castle perched on cliff edge overlooking stormy sea, 
gothic architecture with tall spires, dark clouds gathering, 
waves crashing against rocks below, moody atmospheric lighting, 
cinematic composition, fantasy landscape, ultra detailed, 8K
```

#### Prompt Actions
- **Copy to Clipboard**
- **Edit Prompt**
- **Regenerate**
- **Save with Location**

#### Location Storage
- **Save to Project** - Locations organized by project
- **Browse Library** - View all locations
- **Search & Filter** - Find by name, type, significance
- **Edit & Update** - Modify and regenerate
- **Link to Chapters** - Associate locations with specific chapters

---

## 3. Timeline Builder with Persistence

### Overview
Visual timeline canvas that saves automatically and persists across sessions.

### Features

#### Timeline Canvas
- **Infinite Canvas** - Zoom and pan freely
- **Node Types:**
  - Events
  - Scenes
  - Character arcs
  - Location arcs
  - Plot threads
  - Factions

#### Auto-Save System ⭐ NEW
- **Real-time Saving** - Changes saved automatically every 30 seconds
- **Per-Project Storage** - Each project has its own timeline
- **Version History** - Track timeline evolution
- **Restore Points** - Revert to previous versions if needed

#### Timeline Data Storage
Saved data includes:
- All nodes (position, type, label, description, date)
- All connections (arrows, relationships)
- Visual metadata (colors, icons, groupings)
- Zoom level and viewport position
- Last edited timestamp

#### Timeline Actions
- **Load Timeline** - Automatically loads when opening project
- **Export Timeline** - Download as JSON or image
- **Share Timeline** - Generate shareable link (future feature)
- **Print Timeline** - Export to PDF for reference

---

## 4. Project Switcher & Navigation

### Overview
Seamlessly switch between projects and access all saved content.

### Features

#### Project Selector
**Location:** Top navigation bar (always visible)

**Display:**
```
[Current Project Name ▼]
```

**Dropdown Menu:**
- List of all active projects
- Recently accessed projects at top
- Search projects by name
- "Create New Project" button
- "Manage Projects" link

#### Project Context
When you switch projects, the entire workspace updates:
- ✅ Chapters load for selected project
- ✅ References load for selected project
- ✅ Characters load for selected project
- ✅ Locations load for selected project
- ✅ Timeline loads for selected project
- ✅ Cover art loads for selected project
- ✅ Analysis history filters to selected project

#### Project Dashboard
**Route:** `/projects/:projectId/dashboard`

**Sections:**
1. **Quick Stats**
   - Total chapters
   - Total characters
   - Total locations
   - Timeline events
   - Cover art options
   - Recent analyses

2. **Recent Activity**
   - Last edited chapter
   - Recently created characters
   - Recent analyses
   - Timeline updates

3. **Quick Actions**
   - New Chapter
   - New Character
   - New Location
   - Generate Cover
   - Export EPUB

---

## 5. Worldbuilding Library

### Overview
Centralized view of all characters, locations, and timeline data for current project.

### UI Structure

#### Characters Tab
```
Characters Library:
├── Search Bar (filter by name, role, traits)
├── Sort Options (name, created date, last edited)
├── Character Cards Grid
│   ├── Character Card
│   │   ├── Name & Role
│   │   ├── Summary (2 lines)
│   │   ├── Thumbnail (if image saved)
│   │   ├── Actions: View, Edit, Generate Prompt, Delete
│   │   └── Last edited date
│   └── [Repeat for each character]
└── "Create New Character" button
```

#### Locations Tab
```
Locations Library:
├── Search Bar (filter by name, type)
├── Sort Options (name, type, significance)
├── Location Cards Grid
│   ├── Location Card
│   │   ├── Name & Type
│   │   ├── Summary (2 lines)
│   │   ├── Thumbnail (if image saved)
│   │   ├── Actions: View, Edit, Generate Prompt, Delete
│   │   └── Last edited date
│   └── [Repeat for each location]
└── "Create New Location" button
```

#### Timeline Tab
```
Timeline View:
├── Canvas Controls (zoom, pan, reset)
├── Node Type Filters (events, characters, locations, etc)
├── Timeline Canvas (full screen)
│   ├── Draggable nodes
│   ├── Connectable arrows
│   ├── Color-coded by type
│   └── Auto-save indicator
└── Actions: Export, Print, AI Logic Check
```

---

## 6. Enhanced Tool Workflows

### Character Creator Workflow
1. **Create** - Enter description, click "Generate Profile"
2. **Review** - Read AI-generated character profile
3. **Generate Prompt** - Click "Generate Image Prompt"
4. **Copy** - Copy prompt to clipboard
5. **Create Art** - Paste into Midjourney/DALL-E/etc
6. **Save** - Save character to project library
7. **Optional:** Upload generated art back to character profile

### Location Creator Workflow
1. **Create** - Enter location concept, click "Generate Profile"
2. **Review** - Read AI-generated location profile
3. **Generate Prompt** - Click "Generate Image Prompt"
4. **Copy** - Copy prompt to clipboard
5. **Create Art** - Generate location art in AI tool
6. **Save** - Save location to project library
7. **Optional:** Upload generated art back to location profile

### Timeline Builder Workflow
1. **Open Timeline** - Navigate to Timeline Builder
2. **Auto-Load** - Timeline loads from saved data
3. **Edit** - Add/move/connect nodes
4. **Auto-Save** - Changes save automatically
5. **AI Check** - Run logic checker for inconsistencies
6. **Export** - Download for reference

---

## 7. Database Schema Summary

### New Models Added:
```prisma
// Character profiles with image prompts
model Character {
  id          String   @id
  projectId   String
  userId      String
  name        String
  fullProfile String   // Complete AI profile
  summary     String?  // Short summary
  imagePrompt String?  // AI-generated art prompt
  imageUrl    String?  // Optional saved art
  metadata    String?  // JSON: {age, gender, role, traits}
  createdAt   DateTime
  updatedAt   DateTime
}

// Location profiles with image prompts
model Location {
  id          String   @id
  projectId   String
  userId      String
  name        String
  fullProfile String   // Complete AI profile
  summary     String?  // Short summary
  imagePrompt String?  // AI-generated art prompt
  imageUrl    String?  // Optional saved art
  metadata    String?  // JSON: {type, climate, significance}
  createdAt   DateTime
  updatedAt   DateTime
}

// Saved timeline data
model SavedTimeline {
  id          String   @id
  projectId   String   @unique // One per project
  userId      String
  data        String   // JSON: complete timeline state
  lastEdited  DateTime
  createdAt   DateTime
}
```

---

## 8. API Endpoints Needed

### Characters
- `GET /api/projects/:projectId/characters` - List all characters
- `POST /api/projects/:projectId/characters` - Create character
- `GET /api/characters/:id` - Get character details
- `PUT /api/characters/:id` - Update character
- `DELETE /api/characters/:id` - Delete character
- `POST /api/characters/:id/generate-prompt` - Generate image prompt

### Locations
- `GET /api/projects/:projectId/locations` - List all locations
- `POST /api/projects/:projectId/locations` - Create location
- `GET /api/locations/:id` - Get location details
- `PUT /api/locations/:id` - Update location
- `DELETE /api/locations/:id` - Delete location
- `POST /api/locations/:id/generate-prompt` - Generate image prompt

### Timeline
- `GET /api/projects/:projectId/timeline` - Load timeline
- `PUT /api/projects/:projectId/timeline` - Save timeline
- `POST /api/projects/:projectId/timeline/check-logic` - AI logic check

### Projects
- `GET /api/users/:userId/projects` - List all projects
- `POST /api/projects/:projectId/switch` - Switch active project
- `GET /api/projects/:projectId/dashboard` - Project overview stats

---

## 9. UI Components Needed

### Project Switcher Component
```tsx
<ProjectSwitcher
  currentProject={currentProject}
  projects={userProjects}
  onSwitch={(projectId) => switchProject(projectId)}
  onCreateNew={() => openNewProjectModal()}
/>
```

### Character Library Component
```tsx
<CharacterLibrary
  projectId={currentProjectId}
  characters={characters}
  onView={(id) => viewCharacter(id)}
  onEdit={(id) => editCharacter(id)}
  onGeneratePrompt={(id) => generateImagePrompt(id)}
  onDelete={(id) => deleteCharacter(id)}
/>
```

### Location Library Component
```tsx
<LocationLibrary
  projectId={currentProjectId}
  locations={locations}
  onView={(id) => viewLocation(id)}
  onEdit={(id) => editLocation(id)}
  onGeneratePrompt={(id) => generateImagePrompt(id)}
  onDelete={(id) => deleteLocation(id)}
/>
```

### Image Prompt Generator Component
```tsx
<ImagePromptGenerator
  profile={characterOrLocationProfile}
  onGenerate={() => generatePrompt()}
  onCopy={() => copyToClipboard()}
  onRegenerate={() => regeneratePrompt()}
  onSave={(prompt) => savePrompt(prompt)}
/>
```

---

## 10. Icon Mapping Updates

### Navigation Icons (Lucide React)
- **Characters Library:** `Users` or `UserCircle2`
- **Locations Library:** `MapPin` or `Map`
- **Timeline Builder:** `GitBranch` or `Network`
- **Project Switcher:** `FolderOpen` or `Layers`

### Action Icons
- **Generate Prompt:** `Sparkles` or `Wand2`
- **Copy Prompt:** `Copy` or `Clipboard`
- **Save:** `Save` or `Check`
- **Edit:** `Edit2` or `Pencil`
- **Delete:** `Trash2`
- **View:** `Eye`

---

## 11. Implementation Priority

### Phase 1: Database & Storage (Current)
1. ✅ Extend Prisma schema with Character, Location, SavedTimeline models
2. ⏳ Run migrations
3. ⏳ Create API endpoints for CRUD operations

### Phase 2: Character & Location Tools
4. Build Character Creator UI with save functionality
5. Build Location Creator UI with save functionality
6. Implement AI image prompt generation
7. Create Character Library page
8. Create Location Library page

### Phase 3: Timeline Persistence
9. Implement timeline auto-save
10. Create timeline load/restore functionality
11. Add version history

### Phase 4: Project Management
12. Build Project Switcher component
13. Implement project context switching
14. Create Project Dashboard
15. Add project-scoped data loading

---

## 12. User Experience Flow

### Creating a Character
1. Navigate to **Tools > Character Creator**
2. Enter character description or paste existing profile
3. Click **"Generate Profile"**
4. Review AI-generated profile
5. Click **"Generate Image Prompt"**
6. Review and edit prompt if needed
7. Click **"Copy Prompt"**
8. Open Midjourney/DALL-E in another tab
9. Paste prompt and generate art
10. Return to InkWright
11. Click **"Save Character"**
12. Character appears in Characters Library

### Switching Projects
1. Click **Project Switcher** in top nav
2. Select different project from dropdown
3. Entire workspace updates:
   - Chapters list refreshes
   - Characters library refreshes
   - Locations library refreshes
   - Timeline loads
   - References update
4. Continue working in new project context

### Using Timeline Builder
1. Navigate to **Timeline Builder**
2. Timeline auto-loads from saved data
3. Add/edit/move nodes
4. Changes auto-save every 30 seconds
5. See "Saved" indicator
6. Close and reopen - timeline persists
7. Run **"AI Logic Check"** to find inconsistencies

---

## Success Metrics

### Character & Location Libraries
- Characters/locations created per project
- Image prompts generated
- Prompts copied (indicates usage)
- Art uploaded back to profiles

### Timeline Persistence
- Auto-save success rate
- Timeline complexity (nodes, connections)
- Time spent in timeline builder
- Logic check usage

### Project Switching
- Average projects per user
- Project switch frequency
- Time spent per project
- Cross-project reference usage
