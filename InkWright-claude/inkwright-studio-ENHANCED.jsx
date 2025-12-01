import React, { useState, useEffect, useRef } from 'react';
import { FileText, BookOpen, Clock, Users, MapPin, Network, Edit3, Settings, Upload, Save, ChevronRight, AlertCircle, CheckCircle, Search, X, Menu, Plus, Trash2, Download, ZoomIn, ZoomOut, Move, Link as LinkIcon } from 'lucide-react';

// ============================================================================
// PDF AND DOCX PARSING UTILITIES
// ============================================================================

// For PDF parsing, we'll use pdf.js
const parsePDF = async (file) => {
  try {
    // Load PDF.js from CDN
    const pdfjsLib = window.pdfjsLib || await loadPDFJS();
    
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    
    let fullText = '';
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items.map(item => item.str).join(' ');
      fullText += pageText + '\n\n';
    }
    
    return fullText.trim();
  } catch (error) {
    console.error('PDF parsing error:', error);
    throw new Error('Failed to parse PDF. Please ensure it contains text (not scanned images).');
  }
};

// For DOCX parsing, we'll use mammoth.js
const parseDOCX = async (file) => {
  try {
    const mammoth = window.mammoth || await loadMammoth();
    
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer });
    
    return result.value.trim();
  } catch (error) {
    console.error('DOCX parsing error:', error);
    throw new Error('Failed to parse DOCX file.');
  }
};

// Load PDF.js library
const loadPDFJS = () => {
  return new Promise((resolve, reject) => {
    if (window.pdfjsLib) {
      resolve(window.pdfjsLib);
      return;
    }
    
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
    script.onload = () => {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
      resolve(window.pdfjsLib);
    };
    script.onerror = reject;
    document.head.appendChild(script);
  });
};

// Load Mammoth.js library
const loadMammoth = () => {
  return new Promise((resolve, reject) => {
    if (window.mammoth) {
      resolve(window.mammoth);
      return;
    }
    
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js';
    script.onload = () => resolve(window.mammoth);
    script.onerror = reject;
    document.head.appendChild(script);
  });
};

// ============================================================================
// FILE PARSING
// ============================================================================

const parseFileContent = async (file) => {
  const fileName = file.name.toLowerCase();
  
  try {
    if (fileName.endsWith('.pdf')) {
      const text = await parsePDF(file);
      return { text, type: 'pdf', raw: text };
    } else if (fileName.endsWith('.docx')) {
      const text = await parseDOCX(file);
      return { text, type: 'docx', raw: text };
    } else if (fileName.endsWith('.md') || fileName.endsWith('.txt')) {
      const text = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = reject;
        reader.readAsText(file);
      });
      return { text, type: 'text', raw: text };
    } else {
      throw new Error('Unsupported file type. Please upload PDF, DOCX, MD, or TXT files.');
    }
  } catch (error) {
    console.error('File parsing error:', error);
    throw error;
  }
};

// ============================================================================
// CLAUDE API
// ============================================================================

const callClaudeAPI = async (messages, systemPrompt) => {
  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4000,
        system: systemPrompt,
        messages: messages
      })
    });
    
    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }
    
    const data = await response.json();
    return data.content[0].text;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// ============================================================================
// TIMELINE BUILDER - MIRO-STYLE INFINITE CANVAS
// ============================================================================

const TimelineBuilder = ({ sourceText }) => {
  const canvasRef = useRef(null);
  const [nodes, setNodes] = useState([]);
  const [connections, setConnections] = useState([]);
  const [transform, setTransform] = useState({ x: 0, y: 0, scale: 1 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const [selectedNode, setSelectedNode] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [linkingMode, setLinkingMode] = useState(false);
  const [linkStart, setLinkStart] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [uploadText, setUploadText] = useState('');

  // Generate timeline from text
  const analyzeTimeline = async (text) => {
    setAnalyzing(true);
    try {
      const systemPrompt = `You are a timeline extraction expert. Extract all events from the text and return them as a JSON array.

CRITICAL: Respond ONLY with valid JSON. No other text.

Format:
[
  {
    "id": "unique-id",
    "label": "Event Title",
    "description": "Brief description",
    "timeReference": "When it happened (if mentioned)",
    "characters": ["Character names involved"],
    "location": "Where it happened",
    "type": "event|scene|milestone|conflict"
  }
]

Extract ALL events, scenes, and significant moments. Be thorough.`;

      const result = await callClaudeAPI([
        { role: 'user', content: `Extract timeline events from this text:\n\n${text}` }
      ], systemPrompt);

      // Parse JSON response
      let jsonStr = result.trim();
      // Remove markdown code blocks if present
      jsonStr = jsonStr.replace(/```json\n?/g, '').replace(/```\n?/g, '');
      
      const events = JSON.parse(jsonStr);
      
      // Convert to nodes with positions
      const newNodes = events.map((event, index) => ({
        ...event,
        x: 100 + (index % 5) * 250,
        y: 100 + Math.floor(index / 5) * 200,
        id: event.id || `node-${Date.now()}-${index}`
      }));

      setNodes(newNodes);
    } catch (error) {
      console.error('Timeline analysis error:', error);
      alert('Failed to analyze timeline. Please ensure the text contains clear events or scenes.');
    } finally {
      setAnalyzing(false);
    }
  };

  // Handle file upload for timeline
  const handleTimelineUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const parsed = await parseFileContent(file);
      setUploadText(parsed.text);
      await analyzeTimeline(parsed.text);
    } catch (error) {
      alert(error.message);
    }
  };

  // Pan and zoom handlers
  const handleWheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setTransform(prev => ({
      ...prev,
      scale: Math.min(Math.max(prev.scale * delta, 0.1), 3)
    }));
  };

  const handleMouseDown = (e) => {
    if (e.target === canvasRef.current || e.target.closest('.timeline-canvas-bg')) {
      setIsPanning(true);
      setPanStart({ x: e.clientX - transform.x, y: e.clientY - transform.y });
    }
  };

  const handleMouseMove = (e) => {
    if (isPanning) {
      setTransform(prev => ({
        ...prev,
        x: e.clientX - panStart.x,
        y: e.clientY - panStart.y
      }));
    } else if (isDragging && selectedNode) {
      const rect = canvasRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - transform.x) / transform.scale;
      const y = (e.clientY - rect.top - transform.y) / transform.scale;
      
      setNodes(prev => prev.map(n => 
        n.id === selectedNode.id 
          ? { ...n, x: x - dragOffset.x, y: y - dragOffset.y }
          : n
      ));
    }
  };

  const handleMouseUp = () => {
    setIsPanning(false);
    setIsDragging(false);
  };

  // Node drag handlers
  const handleNodeMouseDown = (e, node) => {
    e.stopPropagation();
    setSelectedNode(node);
    setIsDragging(true);
    
    const rect = canvasRef.current.getBoundingClientRect();
    const nodeX = (e.clientX - rect.left - transform.x) / transform.scale;
    const nodeY = (e.clientY - rect.top - transform.y) / transform.scale;
    
    setDragOffset({
      x: nodeX - node.x,
      y: nodeY - node.y
    });
  };

  // Connection handlers
  const handleNodeClick = (node) => {
    if (linkingMode) {
      if (!linkStart) {
        setLinkStart(node);
      } else if (linkStart.id !== node.id) {
        setConnections(prev => [...prev, {
          from: linkStart.id,
          to: node.id,
          id: `conn-${Date.now()}`
        }]);
        setLinkStart(null);
        setLinkingMode(false);
      }
    }
  };

  // Add manual node
  const addNode = () => {
    const newNode = {
      id: `node-${Date.now()}`,
      label: 'New Event',
      description: 'Click to edit',
      x: -transform.x / transform.scale + 200,
      y: -transform.y / transform.scale + 200,
      type: 'event'
    };
    setNodes(prev => [...prev, newNode]);
  };

  // Delete node
  const deleteNode = (nodeId) => {
    setNodes(prev => prev.filter(n => n.id !== nodeId));
    setConnections(prev => prev.filter(c => c.from !== nodeId && c.to !== nodeId));
    setSelectedNode(null);
  };

  useEffect(() => {
    // Analyze source text if provided
    if (sourceText && nodes.length === 0) {
      analyzeTimeline(sourceText);
    }
  }, [sourceText]);

  return (
    <div className="flex-1 flex overflow-hidden bg-slate-100">
      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-4 border-b border-slate-200">
          <h3 className="font-bold text-slate-900 mb-4">Timeline Builder</h3>
          
          <div className="space-y-3">
            <label className="block w-full px-4 py-3 bg-emerald-50 text-emerald-700 rounded-lg cursor-pointer hover:bg-emerald-100 transition-all text-center border-2 border-dashed border-emerald-300">
              <Upload size={16} className="inline mr-2" />
              Upload Document
              <input 
                type="file" 
                accept=".pdf,.docx,.md,.txt" 
                onChange={handleTimelineUpload} 
                className="hidden" 
              />
            </label>

            <button
              onClick={() => sourceText && analyzeTimeline(sourceText)}
              disabled={!sourceText || analyzing}
              className="w-full px-4 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {analyzing ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent inline-block mr-2"></div>
                  Analyzing...
                </>
              ) : (
                <>Analyze Current Text</>
              )}
            </button>

            <div className="flex gap-2">
              <button
                onClick={addNode}
                className="flex-1 px-3 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
              >
                <Plus size={16} />
                Add Node
              </button>
              <button
                onClick={() => setLinkingMode(!linkingMode)}
                className={`flex-1 px-3 py-2 rounded-lg transition-all flex items-center justify-center gap-2 ${
                  linkingMode 
                    ? 'bg-emerald-600 text-white' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <LinkIcon size={16} />
                Link
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <h4 className="text-sm font-semibold text-slate-700 mb-3">
            Nodes ({nodes.length})
          </h4>
          
          <div className="space-y-2">
            {nodes.map(node => (
              <div
                key={node.id}
                onClick={() => setSelectedNode(node)}
                className={`p-3 rounded-lg border cursor-pointer transition-all ${
                  selectedNode?.id === node.id
                    ? 'bg-emerald-50 border-emerald-300'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="font-medium text-sm text-slate-900">{node.label}</div>
                    {node.timeReference && (
                      <div className="text-xs text-slate-500 mt-1">{node.timeReference}</div>
                    )}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteNode(node.id);
                    }}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {selectedNode && (
          <div className="p-4 border-t border-slate-200 bg-slate-50">
            <h4 className="text-sm font-semibold text-slate-700 mb-2">Selected Node</h4>
            <div className="space-y-2">
              <input
                type="text"
                value={selectedNode.label}
                onChange={(e) => {
                  setNodes(prev => prev.map(n => 
                    n.id === selectedNode.id ? { ...n, label: e.target.value } : n
                  ));
                  setSelectedNode({ ...selectedNode, label: e.target.value });
                }}
                className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                placeholder="Event title"
              />
              <textarea
                value={selectedNode.description || ''}
                onChange={(e) => {
                  setNodes(prev => prev.map(n => 
                    n.id === selectedNode.id ? { ...n, description: e.target.value } : n
                  ));
                  setSelectedNode({ ...selectedNode, description: e.target.value });
                }}
                className="w-full px-3 py-2 border border-slate-300 rounded text-sm resize-none"
                rows="3"
                placeholder="Description"
              />
            </div>
          </div>
        )}
      </div>

      {/* Canvas */}
      <div className="flex-1 relative overflow-hidden bg-slate-50">
        {/* Controls */}
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
          <button
            onClick={() => setTransform(prev => ({ ...prev, scale: Math.min(prev.scale * 1.2, 3) }))}
            className="p-2 bg-white rounded-lg shadow-lg hover:bg-slate-50 transition-all"
          >
            <ZoomIn size={20} />
          </button>
          <button
            onClick={() => setTransform(prev => ({ ...prev, scale: Math.max(prev.scale * 0.8, 0.1) }))}
            className="p-2 bg-white rounded-lg shadow-lg hover:bg-slate-50 transition-all"
          >
            <ZoomOut size={20} />
          </button>
          <button
            onClick={() => setTransform({ x: 0, y: 0, scale: 1 })}
            className="p-2 bg-white rounded-lg shadow-lg hover:bg-slate-50 transition-all"
          >
            <Move size={20} />
          </button>
        </div>

        {/* Info */}
        {linkingMode && (
          <div className="absolute top-4 left-4 z-10 bg-emerald-600 text-white px-4 py-2 rounded-lg shadow-lg">
            {linkStart ? 'Click another node to connect' : 'Click a node to start linking'}
          </div>
        )}

        {/* Canvas */}
        <svg
          ref={canvasRef}
          className="w-full h-full timeline-canvas-bg cursor-move"
          onWheel={handleWheel}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {/* Grid pattern */}
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />

          <g transform={`translate(${transform.x}, ${transform.y}) scale(${transform.scale})`}>
            {/* Connections */}
            {connections.map(conn => {
              const fromNode = nodes.find(n => n.id === conn.from);
              const toNode = nodes.find(n => n.id === conn.to);
              if (!fromNode || !toNode) return null;

              return (
                <g key={conn.id}>
                  <line
                    x1={fromNode.x + 100}
                    y1={fromNode.y + 40}
                    x2={toNode.x + 100}
                    y2={toNode.y + 40}
                    stroke="#10b981"
                    strokeWidth="2"
                    markerEnd="url(#arrowhead)"
                  />
                </g>
              );
            })}

            {/* Arrow marker */}
            <defs>
              <marker
                id="arrowhead"
                markerWidth="10"
                markerHeight="10"
                refX="9"
                refY="3"
                orient="auto"
              >
                <polygon points="0 0, 10 3, 0 6" fill="#10b981" />
              </marker>
            </defs>

            {/* Nodes */}
            {nodes.map(node => (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onMouseDown={(e) => handleNodeMouseDown(e, node)}
                onClick={() => handleNodeClick(node)}
                className="cursor-pointer"
              >
                <rect
                  width="200"
                  height="80"
                  rx="8"
                  fill={selectedNode?.id === node.id ? '#d1fae5' : 'white'}
                  stroke={selectedNode?.id === node.id ? '#10b981' : '#cbd5e1'}
                  strokeWidth="2"
                  className="transition-all"
                />
                <foreignObject width="200" height="80">
                  <div className="p-3 h-full flex flex-col justify-between pointer-events-none">
                    <div className="font-semibold text-sm text-slate-900 line-clamp-2">
                      {node.label}
                    </div>
                    {node.timeReference && (
                      <div className="text-xs text-slate-500">
                        {node.timeReference}
                      </div>
                    )}
                  </div>
                </foreignObject>
              </g>
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================

export default function InkwrightStudio() {
  const [currentPage, setCurrentPage] = useState('editor');
  const [activeTool, setActiveTool] = useState('PROOFING');
  const [editorText, setEditorText] = useState('');
  const [chapterTitle, setChapterTitle] = useState('Untitled Chapter');
  const [chapters, setChapters] = useState([]);
  const [references, setReferences] = useState({
    styleGuide: null,
    storyBible: null,
    characterSheets: [],
    locationSheets: [],
    timelineDoc: null,
    glossary: null,
    historicalDocs: [],
    templates: {}
  });
  const [output, setOutput] = useState(null);
  const [loading, setLoading] = useState(false);
  const [adminSettings, setAdminSettings] = useState({
    apiKey: '',
    model: 'claude-sonnet-4-20250514'
  });

  // ============================================================================
  // SYSTEM PROMPT GENERATOR
  // ============================================================================

  const generateSystemPrompt = (tool) => {
    const referenceStatus = `
AVAILABLE REFERENCES:
${references.styleGuide ? '✓ Style Guide uploaded' : '✗ No Style Guide'}
${references.storyBible ? '✓ Story Bible uploaded' : '✗ No Story Bible'}
${references.characterSheets.length > 0 ? `✓ ${references.characterSheets.length} Character Sheet(s)` : '✗ No Character Sheets'}
${references.locationSheets.length > 0 ? `✓ ${references.locationSheets.length} Location Sheet(s)` : '✗ No Location Sheets'}
${references.timelineDoc ? '✓ Timeline Document uploaded' : '✗ No Timeline Document'}
${references.glossary ? '✓ Glossary uploaded' : '✗ No Glossary'}

${!references.styleGuide && !references.storyBible ? 'NOTE: Analysis will be based only on the text provided, without reference materials.' : ''}
`;

    const baseInstructions = `You are the AI engine powering Inkwright Studio, a professional multi-tool writing, editing, and worldbuilding environment.

CRITICAL OUTPUT FORMAT - YOU MUST FOLLOW THIS EXACTLY:

1. START your response with this header (fill in the actual values):
CHAPTER TITLE: ${chapterTitle}
ACTIVE TOOL: ${tool}
OVERALL SCORE: [X] / 10

2. Then provide your analysis following the tool-specific format below.

3. END your response with this footer:
CHANGELOG ENTRY
- [brief summary of what you analyzed]
- [main outcome or key finding]
- [score: X/10]

GENERAL RULES:
- Use UK English spelling throughout
- Be specific and actionable in all recommendations
- Tag issues clearly: [TONE], [LANG], [MODERN], [HIST], [CONTINUITY], [CHAR], [LOC], [TIME], [LORE]
- If references are missing, note it but proceed with analysis based on the text
- Never invent lore or facts not grounded in the text or references
- Keep analysis concise but thorough

${referenceStatus}
`;

    const toolPrompts = {
      PROOFING: `${baseInstructions}

ACTIVE TOOL: EDITORIAL PROOFING

Your task is to provide detailed editorial analysis of the text.

REQUIRED SECTIONS (in this order):

1. ONE-LINE VERDICT
A single sentence summarizing the overall editorial quality.

2. CHAPTER SUMMARY (3-6 bullet points)
Key events, themes, and narrative elements.

3. HIGH PRIORITY FIXES
List 3-8 critical issues that must be addressed. Tag each with [TONE], [LANG], [MODERN], [HIST], or [CONTINUITY].
Format: [TAG] Issue description → Suggested fix

4. MICRO-EDITS (5-15 specific line edits)
Format: 
Line/section: "original text"
Suggested: "improved text"
Reason: Brief explanation

5. CONTINUITY & CANON CHECK
${references.storyBible ? 'Check against Story Bible for consistency.' : 'Check internal consistency within the chapter.'}
${references.characterSheets.length > 0 ? 'Verify character behaviour matches character sheets.' : ''}
${references.locationSheets.length > 0 ? 'Verify location details match location sheets.' : ''}

6. STYLE ALIGNMENT
${references.styleGuide ? 'Assess alignment with the Style Guide. Note any deviations.' : 'Assess general style consistency and suggest improvements.'}

7. OPTIONAL HISTORICAL CHECK (if applicable)
If the text is historical or period-based, note any potential anachronisms or accuracy issues.

Be thorough and constructive.`,

      CANON: `${baseInstructions}

ACTIVE TOOL: CANON CHECKER

Your task is to ensure the text aligns with established story canon and references.

REQUIRED SECTIONS:

1. ONE-LINE VERDICT
Overall canon consistency assessment.

2. CHARACTER CONSISTENCY
${references.characterSheets.length > 0 
  ? 'Cross-reference all characters against uploaded character sheets. Flag discrepancies in personality, background, abilities, or relationships.' 
  : 'Check internal character consistency within the text.'}

3. LOCATION CONSISTENCY
${references.locationSheets.length > 0
  ? 'Verify all locations match uploaded location sheets. Flag geographic, architectural, or atmospheric discrepancies.'
  : 'Check internal location consistency.'}

4. TIMELINE & EVENTS CHECK
${references.timelineDoc
  ? 'Cross-reference events and chronology against timeline document. Flag any temporal inconsistencies.'
  : 'Check internal chronological consistency.'}

5. HIGH PRIORITY CANON ISSUES
List 3-8 critical canon problems. Tag each: [CHAR], [LOC], [TIME], [LORE]
Format: [TAG] Issue → Suggested fix to align with canon

6. CANON-FRIENDLY ADJUSTMENTS
Suggest specific edits that maintain narrative flow while fixing canon issues.

${!references.storyBible ? 'NOTE: Without a Story Bible, this analysis is limited to internal consistency.' : ''}`,

      HISTORY: `${baseInstructions}

ACTIVE TOOL: HISTORICAL ACCURACY

Your task is to assess historical accuracy and identify potential anachronisms.

REQUIRED SECTIONS:

1. ONE-LINE VERDICT
Overall historical accuracy assessment.

2. KEY STRENGTHS
What the text gets right historically (3-5 points).

3. RISK AREAS
Potential anachronisms, inaccuracies, or unclear period details.
Tag each: [ANACHRONISM], [ACCURACY], [DETAIL], [RESEARCH]

4. DETAIL REFINEMENTS
Specific suggestions to improve historical authenticity:
- Language and dialogue
- Technology and objects
- Social customs and behaviour
- Geographic/architectural details

5. SUMMARY RECOMMENDATIONS
Top 3-5 action items for improving historical accuracy.

${references.historicalDocs.length > 0 
  ? 'Reference uploaded historical documents where applicable.' 
  : 'Base analysis on general historical knowledge for the apparent time period.'}`,

      CHARACTER_CREATOR: `${baseInstructions}

ACTIVE TOOL: CHARACTER OUTLINE CREATOR

Your task is to generate a comprehensive, structured character profile based on the input.

REQUIRED SECTIONS:

1. FULL CHARACTER OUTLINE
${references.templates?.character 
  ? 'Use the uploaded character template.' 
  : `Include these elements:
- Full Name & Aliases
- Age, Gender, Physical Description
- Background & History
- Personality Traits (3-5 core traits)
- Motivations & Goals
- Fears & Weaknesses
- Relationships & Connections
- Skills & Abilities
- Character Arc Potential
- Voice & Dialogue Style`}

2. CANON ALIGNMENT NOTES
${references.storyBible 
  ? 'How this character fits into the established world and story bible.' 
  : 'How this character serves the apparent story world.'}

3. SUGGESTED STORY INTEGRATION
- Key scenes where this character could appear
- Potential conflicts and relationships
- Story purposes this character serves

4. STYLE FIT NOTES
${references.styleGuide 
  ? 'How to write this character in alignment with the style guide.' 
  : 'Suggested tone and approach for writing this character.'}

Create a rich, detailed, and immediately usable character profile.`,

      LOCATION_CREATOR: `${baseInstructions}

ACTIVE TOOL: LOCATION CREATOR

Your task is to generate a comprehensive location profile.

REQUIRED SECTIONS:

1. FULL LOCATION OUTLINE
${references.templates?.location
  ? 'Use the uploaded location template.'
  : `Include:
- Location Name & Type
- Geographic Position & Climate
- Physical Description (architecture, landscape, notable features)
- Atmosphere & Mood
- Population & Culture (if applicable)
- History & Significance
- Key Areas/Landmarks within location
- Sensory Details (sights, sounds, smells, textures)
- Narrative Purpose`}

2. HISTORICAL/GEOGRAPHICAL NOTES
Background information that enriches the location.
${references.historicalDocs.length > 0 ? 'Reference historical documents if relevant.' : ''}

3. CANON ALIGNMENT NOTES
${references.storyBible
  ? 'How this location fits in the established world.'
  : 'How this location serves the story world.'}

4. SUGGESTED STORY USES
- Scenes that could take place here
- Plot purposes this location serves
- Character connections to this location

Create a vivid, atmospheric, and usable location profile.`,

      TIMELINE_GENERATOR: `${baseInstructions}

ACTIVE TOOL: TIMELINE GENERATOR

Your task is to extract and organize all temporal information from the text into a structured timeline.

REQUIRED SECTIONS:

1. CHRONOLOGICAL TIMELINE
List all events in chronological order with:
- Date/Time (if specified, or relative timing)
- Event description
- Participants involved

2. CHARACTER-LINKED EVENTS
Group events by character, showing each character's journey through time.

3. LOCATION-LINKED EVENTS
Group events by location, showing what happened where.

4. HISTORICAL/LORE EVENTS
Identify any flashbacks, historical references, or world lore mentioned.

5. SUGGESTED VISUAL CLUSTERS
Recommend how events could be grouped for a visual timeline builder:
- Major story arcs
- Parallel plotlines
- Cause-and-effect chains
- Time period clusters

${references.timelineDoc
  ? 'Cross-reference with uploaded timeline document and flag any inconsistencies.'
  : ''}

Extract ALL temporal information, even small details.`
    };

    return toolPrompts[tool] || toolPrompts.PROOFING;
  };

  // ============================================================================
  // TOOL EXECUTION
  // ============================================================================

  const executeTool = async () => {
    if (!editorText.trim()) {
      alert('Please enter or upload text to analyze');
      return;
    }

    setLoading(true);
    setOutput(null);

    try {
      const systemPrompt = generateSystemPrompt(activeTool);
      
      let userMessage = `Please analyze the following text using the ${activeTool} tool.\n\n`;
      
      if (references.styleGuide) {
        userMessage += `[Style Guide information is available for reference]\n\n`;
      }
      if (references.storyBible) {
        userMessage += `[Story Bible information is available for reference]\n\n`;
      }
      
      userMessage += `CHAPTER TEXT:\n${editorText}`;
      
      const result = await callClaudeAPI([
        { role: 'user', content: userMessage }
      ], systemPrompt);

      setOutput(result);
    } catch (error) {
      console.error('Error:', error);
      setOutput(`ERROR: Failed to analyze text.\n\n${error.message}\n\nPlease check your connection and try again.`);
    } finally {
      setLoading(false);
    }
  };

  // ============================================================================
  // FILE HANDLING
  // ============================================================================

  const handleFileUpload = async (e, target = 'editor') => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const parsed = await parseFileContent(file);
      
      if (target === 'editor') {
        setEditorText(parsed.text);
        
        const titleMatch = file.name.match(/^(.+)\.(pdf|docx|md|txt)$/i);
        if (titleMatch) {
          setChapterTitle(titleMatch[1]);
        }
      } else {
        if (target === 'characterSheets' || target === 'locationSheets') {
          setReferences(prev => ({
            ...prev,
            [target]: [...(prev[target] || []), { name: file.name, data: parsed }]
          }));
        } else {
          setReferences(prev => ({
            ...prev,
            [target]: { name: file.name, data: parsed }
          }));
        }
      }
    } catch (error) {
      console.error('File parsing error:', error);
      alert(error.message || 'Failed to parse file.');
    }
  };

  const saveToChapters = (status) => {
    const newChapter = {
      id: Date.now(),
      title: chapterTitle,
      text: editorText,
      status: status,
      wordCount: editorText.split(/\s+/).filter(w => w.length > 0).length,
      lastEdited: new Date().toISOString(),
      output: output
    };

    setChapters(prev => [...prev, newChapter]);
    alert(`Chapter "${chapterTitle}" saved with status: ${status}`);
  };

  // ============================================================================
  // COMPONENTS
  // ============================================================================

  const Sidebar = () => (
    <div className="w-64 bg-slate-900 text-slate-100 flex flex-col border-r border-slate-700">
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-2xl font-bold tracking-tight">Inkwright</h1>
        <p className="text-xs text-slate-400 mt-1">Studio</p>
      </div>

      <nav className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-1">
          <NavItem icon={Edit3} label="Editor" active={currentPage === 'editor'} onClick={() => setCurrentPage('editor')} />
          <NavItem icon={FileText} label="Chapters" active={currentPage === 'chapters'} onClick={() => setCurrentPage('chapters')} />
          <NavItem icon={BookOpen} label="References" active={currentPage === 'references'} onClick={() => setCurrentPage('references')} />
        </div>

        <div className="mt-8 pt-4 border-t border-slate-700">
          <p className="text-xs text-slate-400 mb-3 px-2">ANALYSIS TOOLS</p>
          <div className="space-y-1">
            <ToolItem icon={FileText} label="Proofing" tool="PROOFING" />
            <ToolItem icon={BookOpen} label="Canon" tool="CANON" />
            <ToolItem icon={Clock} label="History" tool="HISTORY" />
            <ToolItem icon={Users} label="Character" tool="CHARACTER_CREATOR" />
            <ToolItem icon={MapPin} label="Location" tool="LOCATION_CREATOR" />
            <ToolItem icon={Network} label="Timeline" tool="TIMELINE_GENERATOR" />
          </div>
        </div>
      </nav>

      <div className="p-4 border-t border-slate-700">
        <NavItem 
          icon={Settings} 
          label="Admin" 
          active={currentPage === 'admin'} 
          onClick={() => setCurrentPage('admin')} 
        />
        <div className="mt-3 text-xs text-slate-500">
          <div className="flex items-center justify-between mb-1">
            <span>Active Tool</span>
            <span className="text-emerald-400 font-medium text-xs">{activeTool}</span>
          </div>
          <div className="text-xs text-slate-600">
            {editorText ? `${editorText.split(/\s+/).filter(w => w.length > 0).length} words` : 'No text'}
          </div>
        </div>
      </div>
    </div>
  );

  const NavItem = ({ icon: Icon, label, active, onClick }) => (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
        active 
          ? 'bg-emerald-600 text-white' 
          : 'text-slate-300 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <Icon size={18} />
      <span className="text-sm font-medium">{label}</span>
    </button>
  );

  const ToolItem = ({ icon: Icon, label, tool }) => (
    <button
      onClick={() => {
        setActiveTool(tool);
        setCurrentPage(tool.toLowerCase());
      }}
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
        activeTool === tool
          ? 'bg-slate-800 text-emerald-400 border border-emerald-500/30'
          : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
      }`}
    >
      <Icon size={16} />
      <span className="text-sm">{label}</span>
    </button>
  );

  const EditorPage = () => (
    <div className="flex-1 flex flex-col">
      <div className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <input
              type="text"
              value={chapterTitle}
              onChange={(e) => setChapterTitle(e.target.value)}
              className="text-2xl font-bold text-slate-900 border-none outline-none focus:outline-none w-full"
              placeholder="Chapter Title"
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg cursor-pointer hover:bg-slate-200 transition-all flex items-center gap-2">
              <Upload size={16} />
              <span className="text-sm font-medium">Upload</span>
              <input type="file" accept=".pdf,.docx,.txt,.md" onChange={handleFileUpload} className="hidden" />
            </label>
            <button
              onClick={executeTool}
              disabled={loading || !editorText.trim()}
              className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 font-medium"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                  Analyzing...
                </>
              ) : (
                <>
                  Analyze
                  <ChevronRight size={16} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 flex flex-col">
          <textarea
            value={editorText}
            onChange={(e) => setEditorText(e.target.value)}
            placeholder="Paste your text here or upload a PDF, DOCX, MD, or TXT file...&#10;&#10;The selected tool will analyze your writing and provide detailed feedback."
            className="flex-1 p-6 text-slate-800 resize-none outline-none font-serif text-lg leading-relaxed"
          />
          
          {editorText && (
            <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-sm text-slate-600">
              <span>{editorText.split(/\s+/).filter(w => w.length > 0).length} words</span>
              <div className="flex gap-2">
                <button
                  onClick={() => saveToChapters('Draft 1')}
                  className="px-3 py-1.5 bg-white border border-slate-300 rounded hover:bg-slate-50 transition-all"
                >
                  Save as Draft
                </button>
                <button
                  onClick={() => saveToChapters('Final')}
                  className="px-3 py-1.5 bg-emerald-600 text-white rounded hover:bg-emerald-700 transition-all"
                >
                  Save as Final
                </button>
              </div>
            </div>
          )}
        </div>

        {output && (
          <div className="w-1/2 border-l border-slate-200 bg-slate-50 overflow-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-slate-900">Analysis Output</h3>
                <button
                  onClick={() => setOutput(null)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="prose prose-slate max-w-none">
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-700 bg-white p-4 rounded-lg border border-slate-200">
                  {output}
                </pre>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // Tool-specific pages that use the editor text
  const ToolPage = ({ tool }) => {
    const [toolOutput, setToolOutput] = useState(null);
    const [toolLoading, setToolLoading] = useState(false);

    const analyzeWithTool = async () => {
      if (!editorText.trim()) {
        alert('Please enter text in the Editor first');
        return;
      }

      setToolLoading(true);
      setToolOutput(null);

      try {
        const systemPrompt = generateSystemPrompt(tool);
        
        let userMessage = `Please analyze the following text using the ${tool} tool.\n\n`;
        
        if (references.styleGuide) {
          userMessage += `[Style Guide information is available for reference]\n\n`;
        }
        if (references.storyBible) {
          userMessage += `[Story Bible information is available for reference]\n\n`;
        }
        
        userMessage += `CHAPTER TEXT:\n${editorText}`;
        
        const result = await callClaudeAPI([
          { role: 'user', content: userMessage }
        ], systemPrompt);

        setToolOutput(result);
      } catch (error) {
        console.error('Error:', error);
        setToolOutput(`ERROR: Failed to analyze text.\n\n${error.message}`);
      } finally {
        setToolLoading(false);
      }
    };

    return (
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="bg-white border-b border-slate-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">{tool.replace(/_/g, ' ')}</h2>
              <p className="text-sm text-slate-600 mt-1">
                {editorText ? `Analyzing ${editorText.split(/\s+/).filter(w => w.length > 0).length} words from Editor` : 'No text in Editor'}
              </p>
            </div>
            <button
              onClick={analyzeWithTool}
              disabled={toolLoading || !editorText.trim()}
              className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 font-medium"
            >
              {toolLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                  Analyzing...
                </>
              ) : (
                <>
                  Analyze with {tool.split('_')[0]}
                  <ChevronRight size={16} />
                </>
              )}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-6 bg-slate-50">
          {!toolOutput && !toolLoading && (
            <div className="text-center py-16">
              <div className="text-slate-400 mb-4">
                <FileText size={64} className="mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-slate-700 mb-2">Ready to Analyze</h3>
              <p className="text-slate-500 mb-6">
                {editorText 
                  ? 'Click "Analyze" to run the analysis on your text'
                  : 'Go to the Editor page and add some text first'}
              </p>
              {!editorText && (
                <button
                  onClick={() => setCurrentPage('editor')}
                  className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all"
                >
                  Go to Editor
                </button>
              )}
            </div>
          )}

          {toolOutput && (
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-lg border border-slate-200 p-6">
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-700">
                  {toolOutput}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  const ChaptersPage = () => (
    <div className="flex-1 overflow-auto bg-slate-50">
      <div className="max-w-6xl mx-auto p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Chapters</h2>
            <p className="text-slate-600 mt-1">Manage your story chapters</p>
          </div>
          <button
            onClick={() => setCurrentPage('editor')}
            className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all flex items-center gap-2"
          >
            <Plus size={16} />
            New Chapter
          </button>
        </div>

        {chapters.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border-2 border-dashed border-slate-300">
            <FileText size={48} className="mx-auto text-slate-400 mb-4" />
            <h3 className="text-xl font-semibold text-slate-700 mb-2">No chapters yet</h3>
            <p className="text-slate-500 mb-6">Start writing in the editor and save your chapters here</p>
            <button
              onClick={() => setCurrentPage('editor')}
              className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all"
            >
              Go to Editor
            </button>
          </div>
        ) : (
          <div className="grid gap-4">
            {chapters.map((chapter) => (
              <div key={chapter.id} className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg transition-all">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{chapter.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-slate-600">
                      <span className={`px-3 py-1 rounded-full font-medium ${
                        chapter.status === 'Final' || chapter.status === 'Published' 
                          ? 'bg-emerald-100 text-emerald-700' 
                          : 'bg-amber-100 text-amber-700'
                      }`}>
                        {chapter.status}
                      </span>
                      <span>{chapter.wordCount} words</span>
                      <span>{new Date(chapter.lastEdited).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditorText(chapter.text);
                        setChapterTitle(chapter.title);
                        if (chapter.output) setOutput(chapter.output);
                        setCurrentPage('editor');
                      }}
                      className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-all"
                    >
                      Open
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Delete "${chapter.title}"?`)) {
                          setChapters(prev => prev.filter(c => c.id !== chapter.id));
                        }
                      }}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const ReferencesPage = () => (
    <div className="flex-1 overflow-auto bg-slate-50">
      <div className="max-w-6xl mx-auto p-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Reference Library</h2>
        <p className="text-slate-600 mb-8">Upload reference materials to enhance analysis quality</p>

        <div className="grid md:grid-cols-2 gap-6">
          <ReferenceUploadCard
            title="Style Guide"
            description="Upload your style guide for editorial consistency"
            icon={FileText}
            file={references.styleGuide}
            onUpload={(e) => handleFileUpload(e, 'styleGuide')}
            onRemove={() => setReferences(prev => ({ ...prev, styleGuide: null }))}
          />
          <ReferenceUploadCard
            title="Story Bible"
            description="World bible and canonical information"
            icon={BookOpen}
            file={references.storyBible}
            onUpload={(e) => handleFileUpload(e, 'storyBible')}
            onRemove={() => setReferences(prev => ({ ...prev, storyBible: null }))}
          />
          <ReferenceUploadCard
            title="Timeline Document"
            description="Chronological events and story timeline"
            icon={Clock}
            file={references.timelineDoc}
            onUpload={(e) => handleFileUpload(e, 'timelineDoc')}
            onRemove={() => setReferences(prev => ({ ...prev, timelineDoc: null }))}
          />
          <ReferenceUploadCard
            title="Glossary"
            description="Terms, names, and naming conventions"
            icon={Search}
            file={references.glossary}
            onUpload={(e) => handleFileUpload(e, 'glossary')}
            onRemove={() => setReferences(prev => ({ ...prev, glossary: null }))}
          />
        </div>

        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <Users className="text-emerald-600" size={24} />
              <div>
                <h3 className="font-bold text-slate-900">Character Sheets</h3>
                <p className="text-sm text-slate-600">{references.characterSheets.length} uploaded</p>
              </div>
            </div>
            {references.characterSheets.length > 0 && (
              <div className="mb-4 space-y-2">
                {references.characterSheets.map((sheet, idx) => (
                  <div key={idx} className="flex items-center justify-between text-sm bg-slate-50 p-2 rounded">
                    <span className="text-slate-700">{sheet.name}</span>
                    <button
                      onClick={() => setReferences(prev => ({
                        ...prev,
                        characterSheets: prev.characterSheets.filter((_, i) => i !== idx)
                      }))}
                      className="text-red-600 hover:text-red-700"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
            <label className="block w-full px-4 py-3 bg-slate-50 text-slate-700 rounded-lg cursor-pointer hover:bg-slate-100 transition-all text-center border-2 border-dashed border-slate-300">
              <Upload size={16} className="inline mr-2" />
              Upload Character Sheet
              <input type="file" accept=".pdf,.docx,.txt,.md" onChange={(e) => handleFileUpload(e, 'characterSheets')} className="hidden" />
            </label>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="text-emerald-600" size={24} />
              <div>
                <h3 className="font-bold text-slate-900">Location Sheets</h3>
                <p className="text-sm text-slate-600">{references.locationSheets.length} uploaded</p>
              </div>
            </div>
            {references.locationSheets.length > 0 && (
              <div className="mb-4 space-y-2">
                {references.locationSheets.map((sheet, idx) => (
                  <div key={idx} className="flex items-center justify-between text-sm bg-slate-50 p-2 rounded">
                    <span className="text-slate-700">{sheet.name}</span>
                    <button
                      onClick={() => setReferences(prev => ({
                        ...prev,
                        locationSheets: prev.locationSheets.filter((_, i) => i !== idx)
                      }))}
                      className="text-red-600 hover:text-red-700"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
            <label className="block w-full px-4 py-3 bg-slate-50 text-slate-700 rounded-lg cursor-pointer hover:bg-slate-100 transition-all text-center border-2 border-dashed border-slate-300">
              <Upload size={16} className="inline mr-2" />
              Upload Location Sheet
              <input type="file" accept=".pdf,.docx,.txt,.md" onChange={(e) => handleFileUpload(e, 'locationSheets')} className="hidden" />
            </label>
          </div>
        </div>
      </div>
    </div>
  );

  const ReferenceUploadCard = ({ title, description, icon: Icon, file, onUpload, onRemove }) => (
    <div className="bg-white rounded-xl border border-slate-200 p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <Icon className="text-emerald-600" size={24} />
          <div>
            <h3 className="font-bold text-slate-900">{title}</h3>
            <p className="text-sm text-slate-600">{description}</p>
          </div>
        </div>
        {file && (
          <div className="flex items-center gap-2">
            <CheckCircle className="text-emerald-600" size={20} />
            <button onClick={onRemove} className="text-red-600 hover:text-red-700">
              <X size={16} />
            </button>
          </div>
        )}
      </div>
      {file && (
        <div className="mb-3 text-sm text-slate-600 bg-slate-50 p-2 rounded">
          {file.name}
        </div>
      )}
      <label className="block w-full px-4 py-3 bg-slate-50 text-slate-700 rounded-lg cursor-pointer hover:bg-slate-100 transition-all text-center border-2 border-dashed border-slate-300">
        <Upload size={16} className="inline mr-2" />
        {file ? 'Replace File' : 'Upload File'}
        <input type="file" accept=".pdf,.docx,.txt,.md" onChange={onUpload} className="hidden" />
      </label>
    </div>
  );

  const AdminPage = () => (
    <div className="flex-1 overflow-auto bg-slate-50">
      <div className="max-w-4xl mx-auto p-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Admin Settings</h2>
        <p className="text-slate-600 mb-8">Configure AI provider and model settings (Demo UI)</p>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6 flex items-start gap-3">
          <AlertCircle className="text-amber-600 flex-shrink-0 mt-0.5" size={20} />
          <div className="text-sm text-amber-800">
            <strong>Demo Mode:</strong> This admin interface is for demonstration purposes only. 
            The application currently uses the Claude API through your browser environment.
            Backend connections for API key storage will be implemented in Stage 2.
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
          <h3 className="text-lg font-bold text-slate-900 mb-4">API Configuration</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                API Provider
              </label>
              <select className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500">
                <option>Anthropic Claude</option>
                <option disabled>OpenAI (Coming Soon)</option>
                <option disabled>Google Gemini (Coming Soon)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                API Key
              </label>
              <input
                type="password"
                value={adminSettings.apiKey}
                onChange={(e) => setAdminSettings(prev => ({ ...prev, apiKey: e.target.value }))}
                placeholder="Not required in this environment"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                disabled
              />
              <p className="text-xs text-slate-500 mt-1">API authentication is handled by the environment</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Model Selection</h3>
          
          <div className="space-y-3">
            {[
              { id: 'claude-sonnet-4-20250514', name: 'Claude Sonnet 4', desc: 'Best balance of speed and intelligence (active)' },
              { id: 'claude-opus-4-20250514', name: 'Claude Opus 4', desc: 'Most capable model for complex analysis (coming soon)' },
              { id: 'claude-haiku-4-20250514', name: 'Claude Haiku 4', desc: 'Fastest responses for quick edits (coming soon)' }
            ].map(model => (
              <label key={model.id} className={`flex items-start gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                model.id === 'claude-sonnet-4-20250514'
                  ? 'border-emerald-500 bg-emerald-50'
                  : 'border-slate-200 opacity-50 cursor-not-allowed'
              }`}>
                <input
                  type="radio"
                  name="model"
                  value={model.id}
                  checked={adminSettings.model === model.id}
                  onChange={(e) => setAdminSettings(prev => ({ ...prev, model: e.target.value }))}
                  className="mt-1"
                  disabled={model.id !== 'claude-sonnet-4-20250514'}
                />
                <div>
                  <div className="font-medium text-slate-900">{model.name}</div>
                  <div className="text-sm text-slate-600">{model.desc}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <button 
            className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-all"
            onClick={() => setAdminSettings({ apiKey: '', model: 'claude-sonnet-4-20250514' })}
          >
            Reset to Defaults
          </button>
          <button className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all flex items-center gap-2">
            <Save size={16} />
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );

  // ============================================================================
  // MAIN RENDER
  // ============================================================================

  return (
    <div className="h-screen flex bg-slate-100 overflow-hidden font-sans">
      <Sidebar />
      
      {currentPage === 'editor' && <EditorPage />}
      {currentPage === 'chapters' && <ChaptersPage />}
      {currentPage === 'references' && <ReferencesPage />}
      {currentPage === 'admin' && <AdminPage />}
      
      {/* Tool pages */}
      {currentPage === 'proofing' && <ToolPage tool="PROOFING" />}
      {currentPage === 'canon' && <ToolPage tool="CANON" />}
      {currentPage === 'history' && <ToolPage tool="HISTORY" />}
      {currentPage === 'character_creator' && <ToolPage tool="CHARACTER_CREATOR" />}
      {currentPage === 'location_creator' && <ToolPage tool="LOCATION_CREATOR" />}
      {currentPage === 'timeline_generator' && <TimelineBuilder sourceText={editorText} />}
    </div>
  );
}
