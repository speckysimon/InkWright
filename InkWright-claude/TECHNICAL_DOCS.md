# Inkwright Studio - Technical Documentation

Developer guide for understanding and extending Inkwright Studio.

## Architecture Overview

### Tech Stack
- **Framework**: React 18+ (functional components with Hooks)
- **Icons**: Lucide React
- **AI**: Anthropic Claude API (Sonnet 4)
- **PDF Parsing**: PDF.js v3.11.174
- **DOCX Parsing**: JSZip v3.10.1
- **Styling**: Tailwind CSS (utility classes)

### File Structure
```
inkwright-complete.jsx (1,371 lines)
├── Imports & Setup (lines 1-3)
├── Main Component (lines 4-1371)
│   ├── State Management (lines 5-19)
│   ├── Effects (lines 21-56)
│   ├── File Parsers (lines 58-150)
│   ├── Analysis Parser (lines 152-250)
│   ├── Analysis Output Component (lines 252-600)
│   ├── API Integration (lines 602-650)
│   ├── Tool Functions (lines 652-720)
│   └── Render (lines 722-1371)
```

## State Management

### Core State Variables
```javascript
const [currentPage, setCurrentPage] = useState('editor');
const [activeTool, setActiveTool] = useState('PROOFING');
const [editorText, setEditorText] = useState('');
const [chapterTitle, setChapterTitle] = useState('Untitled Chapter');
const [chapters, setChapters] = useState([]);
const [references, setReferences] = useState({...});
const [output, setOutput] = useState(null);
const [loading, setLoading] = useState(false);
const [timelineEvents, setTimelineEvents] = useState([]);
const [uploadStatus, setUploadStatus] = useState('');
const [splitPosition, setSplitPosition] = useState(50);
const [isDraggingSplit, setIsDraggingSplit] = useState(false);
const [savedReports, setSavedReports] = useState([]);
```

### References Object Structure
```javascript
{
  styleGuide: { name: string, text: string } | null,
  storyBible: { name: string, text: string } | null,
  timelineDoc: { name: string, text: string } | null,
  glossary: { name: string, text: string } | null,
  characterSheets: Array<{ name: string, text: string }>,
  locationSheets: Array<{ name: string, text: string }>
}
```

## File Parsing

### PDF Parsing (`parsePDF`)
**Technology**: PDF.js CDN library
**Process**:
1. Load PDF.js if not already loaded
2. Set worker source
3. Convert file to ArrayBuffer
4. Load PDF document
5. Extract text from each page
6. Concatenate all pages

**Error Handling**:
- Shows "Parsing PDF..." status
- 8-second error display on failure
- Suggests .txt/.md conversion

### DOCX Parsing (`parseDOCX`)
**Technology**: JSZip library
**Process**:
1. Load JSZip if not already loaded
2. Convert file to ArrayBuffer
3. Unzip DOCX (it's a ZIP file)
4. Extract `word/document.xml`
5. Parse XML with DOMParser
6. Extract all `<w:t>` text nodes
7. Concatenate with spaces

**Error Handling**:
- Shows "Parsing DOCX..." status
- 8-second error display on failure
- Graceful fallback suggestion

## Analysis Output Parsing

### Section Detection (`parseAnalysisOutput`)

**Pattern Matching**:
```javascript
// Detects: **SECTION NAME:**
const headerMatch = line.match(/^\*\*([A-Z][A-Za-z\s&-]+):\*\*$/);
```

**Fallback Patterns**:
```javascript
/EDITOR'S VERDICT[:\s]+([\s\S]+?)(?=\n\n[A-Z\s]{3,}:|\n\*\*|$)/i
/OVERVIEW & METRICS[:\s]+([\s\S]+?)(?=\n\n[A-Z\s]{3,}:|\n\*\*|$)/i
// ... etc
```

**Extraction**:
- Score: `/OVERALL SCORE:\s*(\d+(?:\.\d+)?)\s*\/\s*10/i`
- Title: `/CHAPTER TITLE:\s*(.+?)$/im`

### Report Structure
```javascript
{
  score: number | null,
  title: string,
  sections: Array<{
    title: string,
    content: string,
    expanded: boolean,
    showDiamond?: boolean
  }>,
  rawText: string
}
```

## Components

### AnalysisOutput Component

**Props**: `{ text: string }`

**Sub-components**:
- `DiamondDiagram()` - Metrics visualization
- `BeforeAfterCard({ original, suggestion })` - Edit comparisons

**Conditional Rendering**:
```javascript
if (section with score OR overview) → Show diamond + 2/3 grid
else if (high priority fixes) → Show numbered items with tags
else if (canon/tone) → Show 2-column layout
else if (line edits with ORIGINAL/SUGGESTION) → Show before/after cards
else → Show standard bullet list
```

### Diamond Diagram

**SVG Structure**:
- 200x200 viewBox
- 4 points (top, right, bottom, left)
- Grid circles for reference
- Amber stroke (#d97706)
- Positioned labels

**Metrics**:
- Grit (top)
- Pacing (right)
- Atmosphere (bottom)
- Historical Accuracy (left)

## API Integration

### Claude API Call (`callClaudeAPI`)

**Endpoint**: `https://api.anthropic.com/v1/messages`

**Request Structure**:
```javascript
{
  model: "claude-sonnet-4-20250514",
  max_tokens: 4000,
  messages: [
    { role: "user", content: "..." },
    // System prompt added here
  ]
}
```

**Response Handling**:
```javascript
const data = await response.json();
return data.content[0].text;
```

**Error Handling**:
- Try-catch wrapper
- Error message display
- Markdown stripping from JSON responses

### Prompt Generation (`generatePrompt`)

**Structure**:
```
You are Inkwright Studio's {TOOL} tool.

CRITICAL: Format with **SECTION:** headers

CHAPTER TITLE: ...
ACTIVE TOOL: ...
OVERALL SCORE: X/10

**Overview & Metrics:**
...

**High Priority Fixes:**
...

[etc]
```

**Reference Status**:
- Injected into every prompt
- Shows ✓ or ✗ for each reference type
- Informs AI what context is available

## Split-Screen Resizer

### Implementation

**Mouse Event Handling**:
```javascript
useEffect(() => {
  const handleMouseMove = (e) => {
    if (isDraggingSplit) {
      const container = document.getElementById('editor-split-container');
      const rect = container.getBoundingClientRect();
      const newPosition = ((e.clientX - rect.left) / rect.width) * 100;
      setSplitPosition(Math.min(Math.max(newPosition, 20), 80));
    }
  };
  
  // Add/remove listeners based on drag state
}, [isDraggingSplit]);
```

**CSS**:
- 8px wide divider
- Cursor: col-resize
- Hover: green background
- 3 dots indicator

## Styling Conventions

### Color Scheme
- **Background**: slate-950 (dark)
- **Cards**: slate-800, slate-900
- **Borders**: slate-700
- **Primary**: emerald-600
- **Accent**: amber-600
- **Error**: red-500/900
- **Success**: green-600

### Section Indicators
- Blue dot: Overview/Metrics
- Red dot: High Priority Fixes
- Green dot: Line Edits
- Purple dot: Canon/Tone

### Typography
- **Headers**: font-bold
- **Body**: text-slate-300
- **Meta**: text-slate-400/500
- **Editor**: font-serif, text-lg

## Performance Considerations

### Large File Handling
- PDF parsing: Async with progress indicator
- DOCX parsing: Async with progress indicator
- Text rendering: Native browser performance

### State Updates
- Minimal re-renders with proper dependencies
- Memoization not currently used
- Could add React.memo for optimization

### Memory Management
- Browser storage only
- No persistent backend
- Clear on page reload

## Extension Points

### Adding New Tools

1. **Add to sidebar**:
```javascript
const tools = [
  { name: 'PROOFING', icon: FileText },
  { name: 'YOUR_TOOL', icon: YourIcon }, // Add here
];
```

2. **Add prompt**:
```javascript
const generatePrompt = (tool) => {
  if (tool === 'YOUR_TOOL') {
    return `Custom prompt for your tool...`;
  }
  // ...
};
```

3. **Handle output**:
- Use existing parsing if following format
- Or add custom parser in `parseAnalysisOutput`

### Adding New Reference Types

1. **Update state**:
```javascript
const [references, setReferences] = useState({
  // ...existing
  yourNewRef: null // or []
});
```

2. **Add UI** in References page
3. **Include in prompts**

### Custom Report Sections

1. **Add detection** in `parseAnalysisOutput`:
```javascript
const headerMatch = line.match(/^\*\*YOUR SECTION:\*\*$/);
```

2. **Add rendering** in `AnalysisOutput`:
```javascript
else if (section.title.includes('YOUR SECTION')) {
  return <YourCustomComponent />;
}
```

## Testing Strategies

### Manual Testing Checklist
- [ ] File upload (PDF, DOCX, MD, TXT)
- [ ] Each tool execution
- [ ] Section parsing
- [ ] Diamond rendering
- [ ] Split-screen resize
- [ ] Save/load chapters
- [ ] Save/load reports
- [ ] Reference management

### Edge Cases
- Empty text
- Malformed AI responses
- Very large files (>10MB)
- No sections detected
- Missing score
- Network errors

## Debugging

### Console Logging
Currently minimal. Add for debugging:
```javascript
console.log('Parsed sections:', parsed.sections);
console.log('AI response:', result);
```

### Common Issues

**Blank screen**:
- JSX syntax error
- Missing closing tag
- Conditional rendering error

**Sections not showing**:
- Check `parsed.sections` array
- Verify regex patterns matching
- Check AI output format

**Diamond not rendering**:
- Check `showDiamond` flag
- Verify score exists
- Check SVG rendering

## Security Considerations

### API Key Handling
- **In Claude.ai**: Handled automatically
- **Local deployment**: Would need secure key management

### User Data
- All client-side
- No server storage
- Clear on browser cache clear

### File Uploads
- Parsed locally
- Not sent to server (except via Claude API)
- Consider file size limits

## Browser Compatibility

### Required Features
- ES6+ (arrow functions, template literals)
- Fetch API
- FileReader API
- SVG rendering
- CSS Grid & Flexbox

### Tested On
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Deployment

### Claude.ai
1. User uploads .jsx file
2. Asks Claude to run it
3. Artifact renders immediately

### Standalone HTML
Could be packaged with:
```html
<!DOCTYPE html>
<html>
<head>
  <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
  <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
</head>
<body>
  <div id="root"></div>
  <script type="text/babel">
    // Paste inkwright-complete.jsx here
  </script>
</body>
</html>
```

## Future Enhancements

### Planned Features
- Export chapters to DOCX
- Batch processing
- Keyboard shortcuts
- Dark/light theme toggle
- Customizable tools
- Backend integration
- Real-time collaboration

### Technical Debt
- Add TypeScript types
- Add unit tests
- Optimize re-renders
- Add error boundaries
- Improve accessibility

## Code Style Guide

### Naming Conventions
- Components: PascalCase
- Functions: camelCase
- Constants: UPPER_SNAKE_CASE
- State: descriptive nouns

### Organization
- Group related state together
- Effects near related state
- Helper functions before JSX
- Constants at top

### Comments
- Explain "why" not "what"
- Mark sections clearly
- Document complex regex

---

**Last Updated**: November 29, 2025  
**Version**: 1.0.0
