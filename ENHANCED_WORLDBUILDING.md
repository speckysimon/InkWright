# Enhanced World Builder Tools - Complete Feature Specification

## Overview
Professional worldbuilding suite with structured templates, AI visualization, and style-aware generation.

---

## 1. Scene Visualizer ⭐ NEW

### Purpose
Transform written scene descriptions (250-500 words) into AI-generated visual representations.

### Features

#### Input
- **Text Area**: 250-500 word scene description
- **Word Counter**: Real-time count with min/max indicators
- **Source Options**:
  - Paste text directly
  - Select from chapter excerpt
  - Use saved scene description

#### Style Selector
Pre-defined visual styles optimized for different genres:

**Available Styles:**
- **Cinematic** - Movie-quality composition, dramatic lighting
- **Painterly** - Oil painting aesthetic, artistic interpretation
- **Photorealistic** - Highly detailed, realistic rendering
- **Fantasy Art** - Epic fantasy illustration style
- **Historical** - Period-accurate, documentary-style
- **Sketch** - Pencil/charcoal drawing aesthetic
- **Atmospheric** - Mood-focused, impressionistic
- **Comic Book** - Graphic novel style
- **Concept Art** - Game/film concept art style

#### Generation Process
1. User pastes scene text (250-500 words)
2. Selects visual style
3. AI analyzes scene for:
   - Setting and environment
   - Lighting and atmosphere
   - Key visual elements
   - Mood and tone
   - Character positions (if mentioned)
4. Generates optimized image prompt
5. Sends to AI image generator (DALL-E/Midjourney/SD)
6. Returns generated image

#### Output
- **Generated Image** - High-resolution scene visualization
- **Image Prompt** - The prompt used (editable and reusable)
- **Metadata** - Style, provider, cost, timestamp

#### Actions
- **Save to Project** - Store with title and chapter link
- **Download** - Export image (PNG, JPG)
- **Regenerate** - Try again with same or modified prompt
- **Edit Prompt** - Manually adjust before regenerating
- **Link to Chapter** - Associate with specific chapter

#### Example Workflow
```
Scene Text (350 words):
"The fog clung to the Danube like a shroud. Komárom's stone walls 
rose from the mist, torches flickering along the battlements. 
William guided his barge through the treacherous shallows, the 
fortress looming ahead like a sleeping beast..."

Style: Historical + Atmospheric

Generated Prompt:
"Medieval Hungarian fortress on Danube riverbank at dawn, thick 
fog rolling across water, stone walls and battlements with torch 
lights, wooden barge in foreground, moody atmospheric lighting, 
16th century historical accuracy, cinematic composition, muted 
color palette, highly detailed, 8K"

Result: Atmospheric scene image matching the text
```

---

## 2. Structured Character Creator ⭐ ENHANCED

### Template-Based Profile System

Based on your Izabella Szőlőssy example, characters are created using a comprehensive template:

#### Template Structure

**1. Basic Profile**
- Name (with pronunciation guide)
- Age / Birth year
- Birthplace
- Status / Rank / Role
- Current Residence / Allegiance

**2. Core Identity & Vibe**
- Character essence (2-3 paragraphs)
- Defining contradictions
- How they're perceived vs. who they are

**3. Key Traits**
- **Personality Traits** (5-7 bullet points)
- **Physical Traits** (3-5 bullet points)
- **Distinctive Features** (appearance, mannerisms)

**4. Skills & Capabilities**
- **Combat Skills** (if applicable)
- **Non-Combat Skills**
- **Weaknesses / Limitations**

**5. Background & History**
- Birth, family, class
- Formative events (3-5 key moments)
- Reputation / How others see them
- Self-view

**6. Motivations & Fears**
- Primary Goal (External)
- Primary Wound / Inner Struggle
- Hidden or Secondary Motivations

**7. Relationships**
- Allies
- Enemies
- Key Emotional Bonds
- Notable Past Connections

**8. Role in the Story**
- Function in narrative
- Chapter presence
- Character arc / Growth trajectory

**9. Tone & Writing Notes**
- Style-specific cues (Gemmell, Cornwell, etc.)
- Prohibited elements
- Voice and dialogue notes

#### AI-Assisted Generation

**Mode A: Guided Creation**
- User fills in template fields
- AI suggests completions based on:
  - Project style guide (uploaded PDF)
  - Genre conventions
  - Historical accuracy (if applicable)
  - Existing characters (for consistency)

**Mode B: AI Generation from Prompt**
- User provides short description
- AI generates full profile using template
- User reviews and edits each section
- AI references style guide for tone matching

#### Style Guide Integration ⭐ KEY FEATURE

**Where Style Guides Are Stored:**
- **Recommended**: Upload as Reference Document (category: "Style Guide")
- **Alternative**: Store in Project Settings

**How Style Guides Are Used:**
1. When creating character, AI loads style guide
2. Extracts tone requirements (e.g., "Gemmell-style", "Cornwell-style")
3. Applies prohibited elements (e.g., "no modern emotions")
4. Matches writing style in generated descriptions
5. Ensures consistency with existing characters

**Example Style Application:**
```
Style Guide Says:
- "Gemmell-style: Strong silhouette, quiet strength"
- "Cornwell-style: Ground in physical detail"
- "Prohibited: Overly modern emotions, superhuman abilities"

AI Generates:
✓ "Weather-hardened; hands calloused from years of work"
✓ "Moves with quiet confidence"
✗ NOT: "She felt conflicted about her identity" (too modern)
✗ NOT: "Could defeat ten men single-handedly" (superhuman)
```

#### Key Objects Tracker ⭐ NEW

**Purpose**: Track important items for consistency across story.

**Object Types:**
- Weapons (swords, daggers, bows)
- Artifacts (rings, amulets, relics)
- Clothing (distinctive garments, armor)
- Jewelry (family heirlooms, gifts)
- Documents (letters, maps, treaties)
- Vehicles (ships, horses, carriages)
- Other (any significant item)

**Object Profile Fields:**
- **Name**: "William's Crossbow", "Izabella's Short Blade"
- **Type**: Weapon, Artifact, etc.
- **Description**: Full physical description
- **Significance**: Why it matters to the story
- **First Appearance**: Chapter/scene where introduced
- **Current Owner**: Character who possesses it
- **History**: How it was acquired, past owners
- **Physical Properties**: Material, color, size, weight
- **Special Properties**: Magical, historical, symbolic
- **Image Prompt**: AI-generated prompt for visualization
- **Image**: Optional saved artwork

**Linking to Characters:**
- Objects can be assigned to character profiles
- Appears in "Key Objects" section of character
- Tracks ownership changes over time
- Alerts if object appears with wrong owner (consistency check)

**Example:**
```
Object: Izabella's Short Blade
Type: Weapon
Description: "A well-worn short blade with a leather-wrapped 
hilt, practical rather than ornamental. The blade shows signs 
of regular sharpening and use."

Significance: "Trained with this blade by the aging militia 
captain; represents her hidden combat training and independence."

Current Owner: Izabella Szőlőssy
First Appearance: Chapter 3 (flashback to training)

Consistency Alert: If blade appears in Chapter 10 but Izabella 
lost it in Chapter 8, system flags the error.
```

---

## 3. Structured Location Creator ⭐ ENHANCED

### Template-Based Location System

Based on your Komárom Fortress example:

#### Template Structure

**1. Basic Identification**
- Name (with alternate names/languages)
- Region / County / District
- Political Status
- Nearby Settlements
- Dominant Terrain

**2. Historical Foundations**
- Historical background (2-3 paragraphs)
- Strategic importance
- Key historical events
- Evolution over time

**3. Physical Description**
- Atmospheric description (Gemmell/Cornwell tone)
- Sensory details (sights, sounds, smells)
- Overall impression
- Seasonal variations

**4. Key Structures & Landmarks**
- Major buildings/features (5-10 items)
- Each with brief description
- Functional purpose
- Current condition

**5. Social & Economic Life**
- Population (with breakdown)
- Occupations
- Economic role
- Daily life atmosphere
- Social tensions

**6. Political / Military Significance**
- Strategic value
- Key roles
- Current status
- Vulnerabilities

**7. Narrative Utility**
- Function in story
- Conflict potential
- Emotional resonance
- Plot driver elements

**8. Historical Anchors Checklist**
- Verification points for accuracy
- Period-appropriate elements
- Plausible details

**9. Legends & Lore** (Optional)
- Local myths
- Ghost stories
- Superstitions
- Cultural beliefs

**10. Key NPCs / Roster** (Optional)
- Important people at this location
- Roles and relationships
- Quick reference

**11. Administrative Structure** (If applicable)
- Hierarchy
- Power dynamics
- Corruption potential

**12. Wider Strategic Context**
- Regional importance
- Connections to other locations
- Consequences of loss/change

**13. Narrative Integration**
- Why this location matters
- Scene potential
- Character connections

#### Style Guide Integration

Same as Character Creator:
- Loads project style guide
- Applies tone requirements
- Matches writing style
- Ensures consistency

**Example:**
```
Style Guide: "Gemmell/Cornwell tone - ground in physical detail, 
consequences matter, no vague descriptions"

AI Generates:
✓ "Komárom rises out of the river mist like a stubborn stone 
beast — its medieval stone core solid beneath hurried earthworks"
✓ "Smoke clings to the rooftops; the scent of tallow, iron, and 
river-rot hangs heavy"

✗ NOT: "It was a nice fortress" (too vague)
✗ NOT: "The magical aura was palpable" (wrong tone for historical)
```

---

## 4. Database Schema

### SceneVisualization Model
```prisma
model SceneVisualization {
  id          String   @id
  projectId   String
  userId      String
  chapterId   String?  // Optional link to chapter
  title       String
  sceneText   String   // 250-500 words
  style       String   // cinematic, painterly, etc.
  imagePrompt String   // Generated prompt
  imageUrl    String   // Generated image
  provider    String   // dalle, midjourney, etc.
  tokensUsed  Int?
  cost        Float
  createdAt   DateTime
}
```

### Enhanced Character Model
```prisma
model Character {
  id          String   @id
  projectId   String?
  seriesId    String?
  userId      String
  name        String
  fullProfile String   // Complete profile text
  summary     String?  // Quick reference
  
  // Structured template data
  structuredData String? // JSON with all template sections
  
  // Visual elements
  imagePrompt String?
  imageUrl    String?
  
  // Quick metadata
  metadata    String?  // JSON: {age, role, traits, etc}
  
  createdAt   DateTime
  updatedAt   DateTime
}
```

### KeyObject Model
```prisma
model KeyObject {
  id          String   @id
  projectId   String?
  seriesId    String?
  userId      String
  name        String
  type        String   // weapon, artifact, etc.
  description String
  significance String?
  firstAppearance String?
  currentOwner String?  // Character name
  imagePrompt String?
  imageUrl    String?
  metadata    String?  // JSON: {material, properties, etc}
  createdAt   DateTime
  updatedAt   DateTime
}
```

---

## 5. UI Components

### Scene Visualizer Page

```
Scene Visualizer

[Text Input Area - 250-500 words]
Word Count: 347 / 500 ✓

Style: [Dropdown: Cinematic ▼]

[Generate Scene Image]

─────────────────────────────

Generated Scene:
┌─────────────────────────────┐
│                             │
│    [Generated Image]        │
│                             │
└─────────────────────────────┘

Image Prompt:
[Editable text area with generated prompt]

Actions:
[Save to Project] [Download] [Regenerate] [Edit Prompt]

Link to Chapter: [Dropdown: Select Chapter ▼]
```

### Character Creator with Template

```
Character Creator

Mode: ⚪ Guided Creation  ⚫ AI Generation

[If AI Generation selected:]
Short Description:
[Text area: "A Hungarian noblewoman who secretly trained 
as a fighter and manages her family's border estate..."]

[Generate Profile]

─────────────────────────────

Character Profile Template:

1. Basic Profile
   Name: [Input with pronunciation guide]
   Age: [Input]
   Birthplace: [Input]
   Status/Role: [Input]
   Current Residence: [Input]

2. Core Identity & Vibe
   [Rich text editor with AI suggestions]
   [Style Guide: ✓ Loaded - Gemmell/Cornwell tone]

3. Key Traits
   Personality Traits:
   • [Bullet point input]
   • [Add trait +]
   
   Physical Traits:
   • [Bullet point input]
   • [Add trait +]

4. Skills & Capabilities
   Combat Skills: [Text area]
   Non-Combat Skills: [Text area]
   Weaknesses: [Text area]

[Continue through all 9 sections...]

─────────────────────────────

Key Objects:
[List of objects owned by this character]
+ Add Key Object

─────────────────────────────

Actions:
[Generate Image Prompt] [Save Character] [Cancel]

Save As:
⚪ Book-specific  ⚫ Series-wide
```

### Key Objects Library

```
Key Objects

[Search: Filter by name, type, owner...]

Sort: [Name ▼] [Type] [Owner] [First Appearance]

Filters:
☑ Weapons  ☑ Artifacts  ☐ Clothing  ☐ Documents

─────────────────────────────

┌─────────────────────────────┐
│ ⚔️ Izabella's Short Blade   │
│ Type: Weapon                │
│ Owner: Izabella Szőlőssy    │
│ First: Chapter 3            │
│ [View] [Edit] [Track]       │
└─────────────────────────────┘

┌─────────────────────────────┐
│ 📜 William's Commission     │
│ Type: Document              │
│ Owner: William Hale         │
│ First: Chapter 1            │
│ [View] [Edit] [Track]       │
└─────────────────────────────┘

[+ Create New Object]
```

---

## 6. Style Guide System

### Storage Location: Reference Documents

**Recommended Approach:**
- Upload style guide as Reference Document
- Category: "Style Guide" or "Other"
- Parsed and indexed for AI use
- Available to all AI tools in project

**Alternative:**
- Store in Project Settings > Writing Style
- Less flexible but always loaded

### How Style Guides Are Applied

**1. Character Creator:**
- Loads style guide when generating profile
- Applies tone requirements to descriptions
- Filters prohibited elements
- Matches dialogue style

**2. Location Creator:**
- Applies atmospheric writing style
- Ensures period-appropriate details
- Matches sensory description style

**3. Scene Visualizer:**
- Extracts visual style preferences
- Applies to image prompt generation
- Ensures consistency with written tone

**4. AI Analysis Tools:**
- PROOFING checks against style guide
- CANON verifies tone consistency
- HISTORY ensures period accuracy

### Style Guide Format

**Recommended Structure:**
```markdown
# Project Style Guide

## Tone & Voice
- Gemmell-style: Strong silhouettes, quiet strength
- Cornwell-style: Ground in physical detail, consequences matter

## Writing Rules
- Use UK English spelling
- Short, punchy sentences for action
- Longer, atmospheric for description

## Prohibited Elements
- No overly modern emotions or psychology
- No superhuman abilities without justification
- No vague or soft-edged descriptions
- No anachronistic language

## Character Voice
- Dialogue: clipped, pragmatic, rooted in class and region
- Internal monologue: short, focused on duty/anger/love

## Historical Accuracy
- 16th century Hungarian frontier
- Period-appropriate technology and customs
- Realistic combat and consequences
```

---

## 7. Navigation Structure (Updated)

```
Main Navigation:

├── Dashboard
├── Projects & Series
├── Editor
├── Chapters
├── References
│   ├── Character Outlines
│   ├── Location Outlines
│   ├── Timelines
│   ├── Story Canon
│   ├── Style Guide ⭐
│   └── Other
├── World Builder Tools ⭐ (Grouped)
│   ├── Character Creator
│   ├── Location Creator
│   ├── Timeline Builder
│   ├── Scene Visualizer ⭐ NEW
│   └── Key Objects Tracker ⭐ NEW
├── Analysis History
├── Cover Art
├── Publish
└── Settings
```

---

## 8. API Endpoints

### Scene Visualizer
- `POST /api/scenes/visualize` - Generate scene image
- `GET /api/projects/:projectId/scenes` - List all visualizations
- `GET /api/scenes/:id` - Get scene details
- `PUT /api/scenes/:id` - Update scene
- `DELETE /api/scenes/:id` - Delete scene

### Key Objects
- `GET /api/projects/:projectId/objects` - List all objects
- `POST /api/objects` - Create new object
- `GET /api/objects/:id` - Get object details
- `PUT /api/objects/:id` - Update object
- `DELETE /api/objects/:id` - Delete object
- `GET /api/characters/:id/objects` - Get character's objects
- `POST /api/objects/:id/transfer` - Transfer ownership

### Style Guide
- `GET /api/projects/:projectId/style-guide` - Get style guide
- `POST /api/projects/:projectId/style-guide` - Upload/update
- `GET /api/style-guide/apply` - Apply to generation request

---

## 9. Cost & Token Usage

### Scene Visualizer
- Text analysis: ~500 tokens
- Image generation: $0.04-$0.10 per image
- Total per scene: ~$0.05-$0.12

### Character/Location with Style Guide
- Profile generation: ~2000-4000 tokens
- Style guide loading: ~1000 tokens
- Image prompt generation: ~500 tokens
- Total: ~3500-5500 tokens

### Key Objects
- Object profile generation: ~500-1000 tokens
- Image prompt: ~300 tokens
- Total: ~800-1300 tokens

---

## 10. Implementation Priority

### Phase 1: Database & Templates
1. ✅ Extend schema with SceneVisualization, KeyObject
2. ✅ Add structuredData to Character model
3. ⏳ Run migrations
4. ⏳ Create seed data with example templates

### Phase 2: Style Guide System
5. Implement style guide upload/parsing
6. Create style guide application logic
7. Integrate with AI generation endpoints

### Phase 3: Scene Visualizer
8. Build Scene Visualizer UI
9. Implement text-to-prompt AI service
10. Integrate image generation APIs
11. Add scene gallery view

### Phase 4: Enhanced Character/Location
12. Build template-based input forms
13. Implement AI-assisted generation with style
14. Add Key Objects tracker
15. Create object-character linking

### Phase 5: Polish
16. Add consistency checking
17. Implement object tracking alerts
18. Create style guide validation
19. Add batch operations

---

## Success Metrics

### Scene Visualizer
- Scenes visualized per project
- Regeneration rate (indicates satisfaction)
- Scenes linked to chapters
- User feedback on accuracy

### Structured Profiles
- Template completion rate
- AI-assisted vs. manual creation ratio
- Style guide application success
- Profile reuse across series

### Key Objects
- Objects tracked per project
- Ownership transfers logged
- Consistency alerts triggered
- Objects with images generated

This comprehensive system provides professional-grade worldbuilding tools with deep style integration and consistency tracking! 🎨📚
