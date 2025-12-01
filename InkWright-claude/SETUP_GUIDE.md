# Setup Guide - Inkwright Studio

Complete installation and setup instructions for all platforms.

## Quick Start (Claude.ai) ⚡

**Easiest method - No installation required**

1. Go to [claude.ai](https://claude.ai)
2. Upload `inkwright-complete.jsx`
3. Type: "Run this React application"
4. Claude creates an interactive artifact
5. Start using Inkwright Studio!

**That's it!** The app runs entirely in your browser.

---

## Local Development Setup

### Prerequisites
- Node.js 16+ 
- npm or yarn
- Modern web browser
- Text editor (VS Code recommended)

### Method 1: Quick HTML File

Create `index.html`:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Inkwright Studio</title>
  <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
  <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body>
  <div id="root"></div>
  
  <script type="text/babel">
    // Paste entire contents of inkwright-complete.jsx here
    
    // Then add at the end:
    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(<InkwrightStudio />);
  </script>
</body>
</html>
```

**Open in browser**: Just double-click `index.html`

### Method 2: Create React App

```bash
# Create new React app
npx create-react-app inkwright-studio
cd inkwright-studio

# Install dependencies
npm install lucide-react

# Replace src/App.js with inkwright-complete.jsx content
# Update imports to:
# import React, { useState } from 'react';
# import { FileText, BookOpen, ... } from 'lucide-react';

# Start dev server
npm start
```

### Method 3: Vite (Faster)

```bash
# Create Vite app
npm create vite@latest inkwright-studio -- --template react
cd inkwright-studio

# Install dependencies
npm install
npm install lucide-react

# Replace src/App.jsx with inkwright-complete.jsx
# Update imports same as Method 2

# Start dev server
npm run dev
```

---

## Configuration

### API Key Setup

**For Claude.ai**: No setup needed

**For Local Development**:

You'll need an Anthropic API key:

1. Get API key from [console.anthropic.com](https://console.anthropic.com)
2. Create `.env` file:
```
REACT_APP_ANTHROPIC_API_KEY=your_key_here
```

3. Update `callClaudeAPI` function:
```javascript
const response = await fetch("https://api.anthropic.com/v1/messages", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "x-api-key": process.env.REACT_APP_ANTHROPIC_API_KEY, // Add this
    "anthropic-version": "2023-06-01" // Add this
  },
  body: JSON.stringify({...})
});
```

### Tailwind CSS Setup

**If using standalone HTML**: Already included via CDN

**If using Create React App**:
```bash
npm install -D tailwindcss
npx tailwindcss init
```

Configure `tailwind.config.js`:
```javascript
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

Add to `src/index.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

## File Structure

### Minimal Setup
```
inkwright-studio/
├── inkwright-complete.jsx    # Main app
└── index.html                 # Wrapper (if standalone)
```

### Full Development Setup
```
inkwright-studio/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx               # inkwright-complete.jsx renamed
│   ├── index.jsx
│   ├── index.css
│   └── components/           # (optional: can split later)
├── package.json
├── .env                      # API key
└── README.md
```

---

## Browser Requirements

### Minimum Versions
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Required Features
- ES6+ JavaScript
- Fetch API
- FileReader API
- SVG rendering
- CSS Grid & Flexbox
- Local Storage

### Check Compatibility
```javascript
// Run in browser console
console.log('ES6:', typeof Promise !== 'undefined');
console.log('Fetch:', typeof fetch !== 'undefined');
console.log('FileReader:', typeof FileReader !== 'undefined');
```

All should be `true`.

---

## Troubleshooting Setup

### React Not Defined
**Error**: `React is not defined`
**Fix**: Ensure React CDN is loaded before Babel script

### Lucide Icons Missing
**Error**: Icons not showing
**Fix**: Install `lucide-react`: `npm install lucide-react`

### Tailwind Not Working
**Error**: No styling
**Fix**: 
- Check CDN link in HTML
- Or install Tailwind properly for React

### CORS Errors
**Error**: API calls blocked
**Fix**: This happens in local development. Use proxy or deploy to HTTPS

### Build Errors
**Error**: `export default` syntax error
**Fix**: Using Babel? Ensure `type="text/babel"` on script tag

---

## Production Deployment

### Option 1: Static Hosting (Netlify/Vercel)

```bash
# Build your app
npm run build

# Deploy build folder
# Netlify: drag build folder to netlify.app
# Vercel: vercel deploy
```

### Option 2: GitHub Pages

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json
"homepage": "https://yourusername.github.io/inkwright-studio",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}

# Deploy
npm run deploy
```

### Option 3: Self-Hosted

1. Build: `npm run build`
2. Copy `build/` folder to server
3. Serve with nginx/Apache
4. Ensure HTTPS for API calls

---

## Environment Variables

### Development (.env)
```
REACT_APP_ANTHROPIC_API_KEY=sk-ant-xxx
REACT_APP_API_ENDPOINT=https://api.anthropic.com/v1/messages
REACT_APP_MODEL=claude-sonnet-4-20250514
```

### Production
Set in hosting platform:
- Netlify: Site Settings → Environment Variables
- Vercel: Settings → Environment Variables
- Heroku: Config Vars

---

## Security Considerations

### API Key Protection

**Never commit API keys to git!**

```bash
# Add to .gitignore
.env
.env.local
```

**In production**:
- Use environment variables
- Implement backend proxy
- Rate limit API calls

### Content Security Policy

Add to `index.html`:
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'unsafe-inline' https://unpkg.com https://cdn.tailwindcss.com;
               style-src 'self' 'unsafe-inline';
               connect-src 'self' https://api.anthropic.com;">
```

---

## Performance Optimization

### Code Splitting (Advanced)

Split into separate components:
```
src/
├── components/
│   ├── Editor.jsx
│   ├── Sidebar.jsx
│   ├── AnalysisOutput.jsx
│   ├── DiamondDiagram.jsx
│   └── ChapterList.jsx
├── utils/
│   ├── apiClient.js
│   └── fileParser.js
└── App.jsx
```

### Bundle Size

Current single file: **61KB**

After minification: **~25KB**

With tree-shaking: **~20KB**

### Lazy Loading

```javascript
const AnalysisOutput = React.lazy(() => import('./components/AnalysisOutput'));

// Wrap in Suspense
<Suspense fallback={<div>Loading...</div>}>
  <AnalysisOutput text={output} />
</Suspense>
```

---

## Development Tools

### Recommended VS Code Extensions
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- Prettier - Code formatter
- ESLint

### Browser DevTools
- React DevTools extension
- Redux DevTools (if adding state management)

---

## Testing Setup

### Jest + React Testing Library

```bash
# Install
npm install --save-dev @testing-library/react @testing-library/jest-dom

# Create test file
touch src/App.test.jsx
```

### Example Test
```javascript
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders editor page', () => {
  render(<App />);
  const editorText = screen.getByPlaceholderText(/type or upload/i);
  expect(editorText).toBeInTheDocument();
});
```

---

## Backup & Restore

### Export Your Data

```javascript
// Add export function
const exportData = () => {
  const data = {
    chapters,
    references,
    savedReports,
    timestamp: new Date().toISOString()
  };
  
  const blob = new Blob([JSON.stringify(data, null, 2)], 
    { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'inkwright-backup.json';
  a.click();
};
```

### Import Data

```javascript
const importData = (file) => {
  const reader = new FileReader();
  reader.onload = (e) => {
    const data = JSON.parse(e.target.result);
    setChapters(data.chapters || []);
    setReferences(data.references || {});
    setSavedReports(data.savedReports || []);
  };
  reader.readAsText(file);
};
```

---

## Support

### Getting Help
1. Check USER_GUIDE.md
2. Check TECHNICAL_DOCS.md
3. Review transcript file for debugging examples
4. Search this setup guide

### Common Issues
- See Troubleshooting Setup section above
- Check Browser Requirements
- Verify all dependencies installed

---

## Next Steps

After setup:
1. Read USER_GUIDE.md
2. Upload some test text
3. Try each tool
4. Upload reference documents
5. Save your first chapter

---

**Quick Links**:
- Main App: `inkwright-complete.jsx`
- User Guide: `USER_GUIDE.md`
- Technical Docs: `TECHNICAL_DOCS.md`
- Changelog: `CHANGELOG.md`
