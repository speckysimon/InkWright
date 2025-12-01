# Inkwright Studio

A professional AI-powered editorial assistant for historical fiction writers, built with React and Claude AI.

## 🎯 What Is This?

Inkwright Studio is a complete writing environment that helps you:
- **Analyze** your chapters with 6 specialized AI tools
- **Organize** references (Style Guides, Story Bibles, Character Sheets)
- **Track** your writing progress with chapter management
- **Review** detailed editorial reports with visual metrics
- **Extract** timelines from your narrative

## 📁 Project Structure

```
inkwright-studio/
├── inkwright-complete.jsx       # Main application (LATEST VERSION)
├── README_FINAL.md              # This file
├── SETUP_GUIDE.md               # Installation instructions
├── USER_GUIDE.md                # How to use the app
├── TECHNICAL_DOCS.md            # For developers
└── CHANGELOG.md                 # Version history
```

## ✨ Features

### 6 Analysis Tools
1. **PROOFING** - Editorial analysis with scoring and detailed feedback
2. **CANON** - Consistency checking against your story bible
3. **HISTORY** - Historical accuracy verification
4. **CHARACTER_CREATOR** - Generate character profiles
5. **LOCATION_CREATOR** - Generate location descriptions
6. **TIMELINE_GENERATOR** - Extract events from narrative

### Reference Management
- Style Guide
- Story Bible
- Timeline Documents
- Glossary
- Character Sheets (multiple)
- Location Sheets (multiple)

### Beautiful Reports
- Circular score badges (0-10 rating)
- Diamond metrics diagram (Grit, Pacing, Atmosphere, Historical Accuracy)
- Collapsible sections with colored indicators
- Before/After comparison cards
- Two-column Canon & Tone layouts
- Numbered High Priority Fixes with category tags
- Editor Chat for questions

### Chapter Management
- Save as Draft or Final
- Word count tracking
- Reopen previous chapters
- Delete chapters
- Date tracking

### Analysis History
- Save reports for later review
- Load saved reports back to editor
- Preview saved content
- Export capability

## 🚀 Quick Start

### Option 1: Use in Claude.ai (Easiest)
1. Open Claude.ai
2. Upload `inkwright-complete.jsx`
3. Ask: "Run this React app"
4. Start writing!

### Option 2: Run Locally
See `SETUP_GUIDE.md` for detailed instructions.

## 📖 How to Use

### Basic Workflow
1. **Write/Upload** - Add text to the Editor
2. **Choose Tool** - Select from 6 analysis tools in sidebar
3. **Analyze** - Click "Analyze" button
4. **Review** - See results in split-screen view
5. **Save** - Save report to Analysis History

### File Support
- **Upload**: PDF, DOCX, MD, TXT files
- **Extract**: Automatic text extraction from PDFs and DOCX
- **Analyze**: Works with any text content

### Using References
1. Go to **References** page
2. Upload your Style Guide, Story Bible, etc.
3. References are automatically included in AI analysis
4. Status shown in sidebar (✓ or ✗)

## 🎨 Report Features

### Score Badge
- Circular progress indicator
- Score out of 10
- Editor's verdict quote
- Save Report button

### Diamond Diagram
- 4 metrics: Grit, Historical Accuracy, Pacing, Atmosphere
- Visual representation in amber/gold
- Shows in Overview & Metrics section

### Section Types
- **Overview & Metrics** - Blue dot, shows diamond
- **High Priority Fixes** - Red dot, numbered items with tags
- **Line Edits & Polish** - Green dot, before/after cards
- **Canon & Tone Check** - Purple dot, two-column layout

## 🔧 Technical Details

### Built With
- React 18+ (Hooks)
- Lucide React (Icons)
- Anthropic Claude API (Sonnet 4)
- PDF.js (PDF parsing)
- JSZip (DOCX parsing)

### Browser Requirements
- Modern browser with ES6+ support
- JavaScript enabled
- Local storage for state persistence

### API Usage
- Uses Claude Sonnet 4 model
- API calls made client-side
- No backend required
- API key handled by Claude.ai environment

## 📋 File Formats

### Supported Input
- `.txt` - Plain text
- `.md` - Markdown
- `.pdf` - PDF documents
- `.docx` - Microsoft Word

### Report Output
- Structured markdown format
- Collapsible sections
- Formatted with **SECTION:** headers
- Includes score and metadata

## 🎯 Use Cases

### For Writers
- Get instant editorial feedback
- Check historical accuracy
- Maintain consistency across chapters
- Track character development
- Verify timeline coherence

### For Editors
- Provide structured feedback
- Track changes across versions
- Reference style guides
- Maintain story bible compliance

### For Teams
- Share reference documents
- Standardize editorial approach
- Track project progress
- Maintain consistency

## 🔐 Privacy & Data

- All processing happens in your browser
- Files stored in browser memory only
- No data sent to external servers (except Claude API)
- Clear browser data to reset everything

## 🐛 Troubleshooting

### PDF/DOCX Won't Parse
- Convert to .txt or .md
- Or copy/paste text directly

### Split Screen Not Working
- Click and drag the gray divider
- Or refresh the page

### Sections Not Showing
- Check AI output has proper `**SECTION:**` format
- Use PROOFING tool for best results

### Diamond Not Showing
- Diamond appears in first section with score
- Or in "Overview & Metrics" sections

## 📞 Support

For issues or questions:
1. Check `USER_GUIDE.md`
2. Check `TECHNICAL_DOCS.md`
3. Review the transcript file for debugging history

## 📜 License

Proprietary - For use with Claude.ai

## 🙏 Credits

Built using:
- Anthropic Claude API
- React
- Lucide Icons
- PDF.js
- JSZip

---

**Current Version**: 1.0.0 (Complete)  
**Last Updated**: November 29, 2025  
**Status**: Production Ready ✅
