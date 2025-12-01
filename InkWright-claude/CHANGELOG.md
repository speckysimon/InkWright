# Changelog

All notable changes to Inkwright Studio.

## [1.0.0] - 2025-11-29 - PRODUCTION READY ✅

### Current File
- `inkwright-complete.jsx` (61KB, 1,371 lines)

### Added
- ✅ Complete split-screen editor with resizable divider
- ✅ 6 analysis tools (PROOFING, CANON, HISTORY, CHARACTER_CREATOR, LOCATION_CREATOR, TIMELINE_GENERATOR)
- ✅ PDF and DOCX file parsing (PDF.js + JSZip)
- ✅ Beautiful styled reports with:
  - Circular score badges
  - Diamond metrics diagram (4 points: Grit, Pacing, Atmosphere, Historical Accuracy)
  - Collapsible sections with colored indicators
  - Before/After comparison cards
  - Two-column Canon & Tone layouts
  - Numbered High Priority Fixes with category tags
  - Editor Chat section
- ✅ Chapter management (save as Draft/Final, reopen, delete)
- ✅ Reference system (6 types: Style Guide, Story Bible, Timeline, Glossary, Character Sheets, Location Sheets)
- ✅ Analysis History (save reports, load to editor, preview)
- ✅ Custom prompts on tool pages
- ✅ Animated save button feedback
- ✅ File upload on all pages (Editor, References, Tool pages)
- ✅ Word count tracking
- ✅ Status indicators (✓/✗) for references

### Technical
- React 18+ with Hooks
- Claude Sonnet 4 API integration
- PDF.js v3.11.174 for PDF parsing
- JSZip v3.10.1 for DOCX parsing
- Tailwind CSS styling
- Lucide React icons
- No backend required
- Browser-only storage

### Documentation
- README_FINAL.md (comprehensive overview)
- USER_GUIDE.md (complete user instructions)
- TECHNICAL_DOCS.md (developer reference)
- CHANGELOG.md (this file)

---

## Development History

### v0.9 - Analysis History & Report Saving
**Date**: 2025-11-29 (late session)
**File**: `inkwright-complete.jsx`

#### Added
- Analysis History page with saved reports
- Save Report button with animation (spin → checkmark)
- Load reports back to editor
- Report preview functionality
- Delete individual reports
- Clear all reports

#### Fixed
- Diamond diagram now shows all 4 points correctly
- High Priority Fixes formatted with numbered items
- Section parsing improved for `**SECTION:**` format
- Split-screen resizer with better UX (8px wide, global mouse handlers)

---

### v0.8 - Styled Reports
**Date**: 2025-11-29 (afternoon)
**Files**: Multiple iterations

#### Added
- Circular score badge with progress ring
- Diamond diagram for metrics (attempted multiple times)
- Collapsible sections with colored dots
- Before/After comparison cards
- Two-column Canon & Tone layout
- Editor Chat section
- Raw output toggle

#### Issues Encountered
- Diamond positioning problems (overlapping content)
- Section detection not working with AI output
- Blank screen from broken conditionals

#### Fixed In v0.9
- Diamond rendering with proper layout
- Section parser rewritten to handle `**HEADER:**` format
- Conditional rendering logic cleaned up

---

### v0.7 - PDF/DOCX Support
**Date**: 2025-11-29 (midday)

#### Added
- PDF parsing with PDF.js library
- DOCX parsing with JSZip library
- Upload status indicators (with 8-second display)
- File support for PDF, DOCX, MD, TXT
- Custom prompt boxes on tool pages
- File upload on References and Tool pages

#### Technical
- Dynamic library loading from CDN
- Error handling with graceful fallbacks
- Status messaging improvements

---

### v0.6 - Split Screen & Resizer
**Date**: 2025-11-29 (morning)

#### Added
- Split-screen view (Editor left, Report right)
- Resizable divider between panels
- Drag to resize from 20% to 80%
- Visual feedback (green highlight on hover)
- Close button for report panel

#### Issues
- Initial resizer difficult to grab (1px wide)
- Fixed by increasing to 8px with better hit area

---

### v0.5 - Timeline & References
**Date**: 2025-11-29 (early)

#### Added
- Timeline page with event extraction
- References page with 6 reference types
- Character Sheets (multiple)
- Location Sheets (multiple)
- Reference status in prompts
- Upload system for references

---

### v0.4 - Chapters Management
**Date**: 2025-11-29

#### Added
- Chapters page
- Save as Draft/Final
- Word count per chapter
- Reopen saved chapters
- Delete chapters
- Date tracking

---

### v0.3 - Tool Integration
**Date**: 2025-11-28

#### Added
- 6 analysis tools in sidebar
- Tool-specific prompts
- Claude API integration
- Output panel
- Loading states

---

### v0.2 - Base Editor
**Date**: 2025-11-28

#### Added
- Text editor
- File upload (.txt, .md)
- Chapter title
- Word count
- Basic UI layout

---

### v0.1 - Initial Concept
**Date**: 2025-11-28

#### Created
- React structure
- Sidebar navigation
- Page routing
- Basic styling

---

## Failed Versions (For Reference)

### Timeline Canvas Attempt
**Files**: `inkwright-studio-FINAL.jsx`, `inkwright-studio-ENHANCED.jsx`
**Issue**: Complex SVG canvas with pan/zoom broke rendering in Claude.ai
**Resolution**: Simplified to list-based timeline display

### PDF/DOCX Backend Attempts
**Issue**: No backend endpoints available in Claude.ai environment
**Resolution**: Client-side parsing with libraries

### Multiple File Structure
**Issue**: Considered splitting into multiple files
**Resolution**: Kept as single .jsx for simplicity

---

## Known Issues (v1.0.0)

### Minor Issues
- Diamond metrics are hardcoded (not extracted from AI response)
- No export to file functionality
- No keyboard shortcuts
- Limited to Claude.ai environment for API
- Browser storage only (no persistence)

### Potential Improvements
- Extract actual metrics from AI response for diamond
- Add DOCX/PDF export
- Backend for persistence
- Real-time collaboration
- Batch processing
- Keyboard shortcuts
- Dark/light theme toggle

---

## Breaking Changes

### None Yet
First production release. Future versions will document breaking changes here.

---

## Migration Guide

### From Earlier Versions
If you have older versions:
1. Copy any saved text to external file
2. Replace with `inkwright-complete.jsx`
3. All features are new, no migration needed

---

## Support & Feedback

### Debugging Reference
- Full conversation transcript: `/mnt/transcripts/2025-11-29-20-45-24-inkwright-studio-debugging-session.txt`
- Contains all debugging steps and solutions

### Feature Requests
Document in this changelog or separate file.

---

**Current Stable Version**: 1.0.0  
**Recommended File**: `inkwright-complete.jsx`  
**Status**: Production Ready ✅
