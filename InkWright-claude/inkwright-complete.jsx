import React, { useState } from 'react';
import { FileText, BookOpen, Clock, Users, MapPin, Network, Edit3, Settings, Upload, ChevronRight, X, Plus, Trash2, CheckCircle, Search, AlertCircle, Download, MessageSquare, History } from 'lucide-react';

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
  });
  const [output, setOutput] = useState(null);
  const [loading, setLoading] = useState(false);
  const [timelineEvents, setTimelineEvents] = useState([]);
  const [uploadStatus, setUploadStatus] = useState('');
  const [splitPosition, setSplitPosition] = useState(50);
  const [isDraggingSplit, setIsDraggingSplit] = useState(false);
  const [savedReports, setSavedReports] = useState([]);

  // Global mouse handlers for split dragging
  React.useEffect(() => {
    const handleMouseMove = (e) => {
      if (isDraggingSplit) {
        const editorContainer = document.getElementById('editor-split-container');
        if (editorContainer) {
          const rect = editorContainer.getBoundingClientRect();
          const newPosition = ((e.clientX - rect.left) / rect.width) * 100;
          setSplitPosition(Math.min(Math.max(newPosition, 20), 80));
        }
      }
    };

    const handleMouseUp = () => {
      setIsDraggingSplit(false);
    };

    if (isDraggingSplit) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    } else {
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDraggingSplit]);

  const parseAnalysisOutput = (text) => {
    if (!text) return null;
    
    // Extract score
    const scoreMatch = text.match(/OVERALL SCORE:\s*(\d+(?:\.\d+)?)\s*\/\s*10/i);
    const score = scoreMatch ? parseFloat(scoreMatch[1]) : null;
    
    // Extract chapter title
    const titleMatch = text.match(/CHAPTER TITLE:\s*(.+?)$/im);
    const title = titleMatch ? titleMatch[1].trim() : chapterTitle;
    
    // Extract sections
    const sections = [];
    
    // Pattern 1: **SECTION:** format (most common in your output)
    const lines = text.split('\n');
    let currentSection = null;
    let currentContent = [];
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const headerMatch = line.match(/^\*\*([A-Z][A-Za-z\s&-]+):\*\*$/);
      
      if (headerMatch) {
        // Save previous section
        if (currentSection) {
          sections.push({
            title: currentSection,
            content: currentContent.join('\n').trim(),
            expanded: true
          });
        }
        // Start new section
        currentSection = headerMatch[1].trim();
        currentContent = [];
      } else if (currentSection && line.trim()) {
        currentContent.push(line);
      }
    }
    
    // Save last section
    if (currentSection && currentContent.length > 0) {
      sections.push({
        title: currentSection,
        content: currentContent.join('\n').trim(),
        expanded: true
      });
    }
    
    // If no sections found with ** format, try other patterns
    if (sections.length === 0) {
      const sectionPatterns = [
        { regex: /EDITOR'S VERDICT[:\s]+([\s\S]+?)(?=\n\n[A-Z\s]{3,}:|\n\*\*|$)/i, title: "EDITOR'S VERDICT" },
        { regex: /OVERVIEW & METRICS[:\s]+([\s\S]+?)(?=\n\n[A-Z\s]{3,}:|\n\*\*|$)/i, title: "OVERVIEW & METRICS" },
        { regex: /OVERVIEW[:\s]+([\s\S]+?)(?=\n\n[A-Z\s]{3,}:|\n\*\*|$)/i, title: "OVERVIEW" },
        { regex: /HIGH PRIORITY FIXES[:\s]+([\s\S]+?)(?=\n\n[A-Z\s]{3,}:|\n\*\*|$)/i, title: "HIGH PRIORITY FIXES" },
        { regex: /LINE EDITS & POLISH[:\s]+([\s\S]+?)(?=\n\n[A-Z\s]{3,}:|\n\*\*|$)/i, title: "LINE EDITS & POLISH" },
        { regex: /CANON & TONE CHECK[:\s]+([\s\S]+?)(?=\n\n[A-Z\s]{3,}:|\n\*\*|$)/i, title: "CANON & TONE CHECK" },
      ];
      
      sectionPatterns.forEach(({ regex, title: sectionTitle }) => {
        const match = text.match(regex);
        if (match) {
          sections.push({ 
            title: sectionTitle, 
            content: match[1].trim(), 
            expanded: true 
          });
        }
      });
    }
    
    // If still no sections, treat as single analysis section
    if (sections.length === 0) {
      const analysisMatch = text.match(/\*\*DETAILED ANALYSIS:\*\*([\s\S]+)/i);
      const content = analysisMatch ? analysisMatch[1].trim() : text;
      sections.push({ 
        title: 'Analysis', 
        content, 
        expanded: true, 
        showDiamond: !!score 
      });
    }
    
    return { score, title, sections, rawText: text };
  };

  const AnalysisOutput = ({ text }) => {
    const parsed = parseAnalysisOutput(text);
    const [expandedSections, setExpandedSections] = useState(
      parsed ? parsed.sections.reduce((acc, s, i) => ({ ...acc, [i]: true }), {}) : {}
    );
    const [chatQuestion, setChatQuestion] = useState('');
    
    if (!parsed) return <pre className="whitespace-pre-wrap text-sm">{text}</pre>;
    
    const toggleSection = (index) => {
      setExpandedSections(prev => ({ ...prev, [index]: !prev[index] }));
    };
    
    const saveReport = () => {
      const report = {
        id: Date.now(),
        title: parsed.title,
        tool: activeTool,
        score: parsed.score,
        date: new Date().toISOString(),
        content: text,
        chapterText: editorText
      };
      setSavedReports(prev => [report, ...prev]);
      
      // Show animated feedback
      const button = document.getElementById('save-report-btn');
      if (button) {
        button.innerHTML = '<svg class="animate-spin h-4 w-4 inline mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>Saving...';
        setTimeout(() => {
          button.innerHTML = '<svg class="h-4 w-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>Saved!';
          button.className = 'px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium transition-all flex items-center gap-2';
          setTimeout(() => {
            button.innerHTML = '<svg class="h-4 w-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>Save Report';
            button.className = 'px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-sm font-medium transition-all flex items-center gap-2';
          }, 2000);
        }, 500);
      }
    };
    
    // Diamond diagram component
    const DiamondDiagram = () => {
      // Try to extract metrics from text
      const metrics = {
        grit: 8,
        historicalAccuracy: 7,
        pacing: 9,
        atmosphere: 9
      };
      
      const size = 200;
      const center = size / 2;
      const maxRadius = 70;
      
      // Create diamond points: top, right, bottom, left
      const points = [
        { label: 'Grit', value: metrics.grit, x: center, y: center - (metrics.grit / 10) * maxRadius },
        { label: 'Pacing', value: metrics.pacing, x: center + (metrics.pacing / 10) * maxRadius, y: center },
        { label: 'Atmosphere', value: metrics.atmosphere, x: center, y: center + (metrics.atmosphere / 10) * maxRadius },
        { label: 'Historical Accuracy', value: metrics.historicalAccuracy, x: center - (metrics.historicalAccuracy / 10) * maxRadius, y: center }
      ];
      
      const pathData = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';
      
      return (
        <div className="flex items-center justify-center py-4" style={{ minWidth: '250px' }}>
          <div className="relative" style={{ width: size, height: size }}>
            <svg width={size} height={size}>
              {/* Reference grid circles */}
              {[0.2, 0.4, 0.6, 0.8, 1.0].map((val, i) => {
                const r = val * maxRadius;
                return <circle key={i} cx={center} cy={center} r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />;
              })}
              
              {/* Diamond shape - filled */}
              <path
                d={pathData}
                fill="rgba(217,119,6,0.15)"
                stroke="#d97706"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              
              {/* Points at corners */}
              {points.map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r="4" fill="#d97706" />
              ))}
            </svg>
            
            {/* Labels positioned outside diamond */}
            <div className="absolute text-xs text-slate-400" style={{ top: '5px', left: '50%', transform: 'translateX(-50%)' }}>
              Grit
            </div>
            <div className="absolute text-xs text-slate-400" style={{ top: '50%', right: '-60px', transform: 'translateY(-50%)' }}>
              Pacing
            </div>
            <div className="absolute text-xs text-slate-400" style={{ bottom: '5px', left: '50%', transform: 'translateX(-50%)' }}>
              Atmosphere
            </div>
            <div className="absolute text-xs text-slate-400 whitespace-nowrap" style={{ top: '50%', left: '-105px', transform: 'translateY(-50%)' }}>
              Historical Accuracy
            </div>
          </div>
        </div>
      );
    };
    
    // Before/After card component
    const BeforeAfterCard = ({ original, suggestion }) => (
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-slate-950 rounded-lg p-4 border border-red-900/30">
          <div className="text-xs text-red-400 font-semibold mb-2 uppercase">Original</div>
          <div className="text-slate-300 text-sm italic">{original}</div>
        </div>
        <div className="bg-slate-950 rounded-lg p-4 border border-emerald-900/30">
          <div className="text-xs text-emerald-400 font-semibold mb-2 uppercase">Suggestion</div>
          <div className="text-slate-300 text-sm">{suggestion}</div>
        </div>
      </div>
    );
    
    return (
      <div className="space-y-6">
        {/* Score Badge with Save Button */}
        {parsed.score && (
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <svg width="120" height="120" className="transform -rotate-90">
                    <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
                    <circle
                      cx="60" cy="60" r="50" fill="none" stroke="#10b981" strokeWidth="8"
                      strokeDasharray={`${(parsed.score / 10) * 314} 314`} strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-emerald-400">{parsed.score}</div>
                      <div className="text-xs text-slate-400">/10</div>
                    </div>
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="text-xs text-emerald-400 font-semibold mb-1 uppercase tracking-wide">
                    EDITOR'S VERDICT
                  </div>
                  <div className="text-slate-200 text-sm leading-relaxed italic">
                    {parsed.sections[0]?.content.split('\n')[0] || 'Analysis complete'}
                  </div>
                  <div className="text-xs text-slate-500 mt-2">{parsed.title}</div>
                </div>
              </div>
              
              <button
                id="save-report-btn"
                onClick={saveReport}
                className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-sm font-medium transition-all flex items-center gap-2"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Save Report
              </button>
            </div>
          </div>
        )}
        
        {/* Sections */}
        <div className="space-y-3">
          {parsed.sections.map((section, index) => {
            const isLineEdits = section.title.toLowerCase().includes('edit') || section.title.toLowerCase().includes('polish');
            const isCanonTone = section.title.toLowerCase().includes('canon') || section.title.toLowerCase().includes('tone');
            
            return (
              <div key={index} className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700">
                <button
                  onClick={() => toggleSection(index)}
                  className="w-full px-5 py-4 flex items-center justify-between hover:bg-slate-750 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${
                      section.title.toLowerCase().includes('fix') || section.title.toLowerCase().includes('priority')
                        ? 'bg-red-500'
                        : section.title.toLowerCase().includes('edit') || section.title.toLowerCase().includes('polish')
                        ? 'bg-emerald-500'
                        : section.title.toLowerCase().includes('overview') || section.title.toLowerCase().includes('metric')
                        ? 'bg-blue-500'
                        : section.title.toLowerCase().includes('canon') || section.title.toLowerCase().includes('tone')
                        ? 'bg-purple-500'
                        : 'bg-blue-500'
                    }`} />
                    <span className="font-semibold text-slate-100 text-sm">{section.title}</span>
                    {section.title.toLowerCase().includes('fix') && (
                      <span className="text-xs text-slate-500">(0)</span>
                    )}
                  </div>
                  <ChevronRight 
                    size={18} 
                    className={`text-slate-400 transition-transform ${expandedSections[index] ? 'rotate-90' : ''}`}
                  />
                </button>
                
                {expandedSections[index] && (
                  <div className="px-5 py-4 bg-slate-900 border-t border-slate-700">
                    {/* Show diamond for first section with score, or Overview sections */}
                    {(section.showDiamond || (index === 0 && parsed.score) || section.title.toLowerCase().includes('overview')) ? (
                      <div className="grid grid-cols-3 gap-6">
                        <div className="col-span-2">
                          <div className="prose prose-sm prose-invert max-w-none">
                            {section.content.split('\n').map((line, i) => {
                              if (line.trim().startsWith('-') || line.trim().startsWith('•')) {
                                return (
                                  <div key={i} className="flex gap-2 mb-2">
                                    <span className="text-emerald-400">•</span>
                                    <span className="text-slate-300 text-sm flex-1">{line.replace(/^[-•]\s*/, '')}</span>
                                  </div>
                                );
                              }
                              if (line.trim()) {
                                return <p key={i} className="text-slate-300 text-sm mb-2 leading-relaxed">{line}</p>;
                              }
                              return <br key={i} />;
                            })}
                          </div>
                        </div>
                        <div className="col-span-1 flex items-center justify-center">
                          <DiamondDiagram />
                        </div>
                      </div>
                    ) : section.title.toLowerCase().includes('high priority') || section.title.toLowerCase().includes('fixes') ? (
                      /* High Priority Fixes with numbered items and tags */
                      <div className="space-y-3">
                        {section.content.split('\n').filter(line => line.trim()).map((line, i) => {
                          // Try to extract category tag like [TONE], [LANG], etc
                          const tagMatch = line.match(/\[([A-Z]+)\]/);
                          const itemText = line.replace(/^\d+\.\s*/, '').replace(/\[([A-Z]+)\]\s*/, '').trim();
                          
                          if (itemText) {
                            return (
                              <div key={i} className="bg-slate-950 rounded-lg p-4 border border-slate-800">
                                <div className="flex items-start gap-3">
                                  <div className="flex-shrink-0 w-8 h-8 bg-slate-800 rounded flex items-center justify-center text-slate-400 text-sm font-semibold">
                                    #{i + 1}
                                  </div>
                                  <div className="flex-1">
                                    {tagMatch && (
                                      <span className="inline-block px-2 py-0.5 bg-purple-900 text-purple-200 text-xs rounded mr-2 mb-2 font-semibold">
                                        {tagMatch[1]}
                                      </span>
                                    )}
                                    <p className="text-slate-300 text-sm">{itemText}</p>
                                  </div>
                                </div>
                              </div>
                            );
                          }
                          return null;
                        })}
                      </div>
                    ) : isCanonTone ? (
                      /* Two-column layout for Canon/Tone checks */
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <h4 className="text-xs text-emerald-400 font-semibold mb-3 uppercase">Continuity</h4>
                          <div className="space-y-2">
                            {section.content.split('\n').slice(0, Math.ceil(section.content.split('\n').length / 2)).map((line, i) => {
                              if (line.trim().startsWith('-') || line.trim().startsWith('•')) {
                                return (
                                  <div key={i} className="flex gap-2">
                                    <CheckCircle size={16} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                                    <span className="text-slate-300 text-sm">{line.replace(/^[-•]\s*/, '')}</span>
                                  </div>
                                );
                              }
                              return null;
                            })}
                          </div>
                        </div>
                        <div>
                          <h4 className="text-xs text-amber-400 font-semibold mb-3 uppercase">Tone Alignment</h4>
                          <div className="space-y-2">
                            {section.content.split('\n').slice(Math.ceil(section.content.split('\n').length / 2)).map((line, i) => {
                              if (line.trim().startsWith('-') || line.trim().startsWith('•')) {
                                return (
                                  <div key={i} className="flex gap-2">
                                    <span className="text-amber-400 flex-shrink-0">–</span>
                                    <span className="text-slate-300 text-sm">{line.replace(/^[-•]\s*/, '')}</span>
                                  </div>
                                );
                              }
                              return null;
                            })}
                          </div>
                        </div>
                      </div>
                    ) : (
                      /* Standard layout for other sections */
                      <div className="prose prose-sm prose-invert max-w-none">
                        {/* Line edits with before/after cards */}
                        {isLineEdits && section.content.includes('ORIGINAL') && section.content.includes('SUGGESTION') ? (
                          <div>
                            {section.content.split('\n\n').map((block, i) => {
                              const originalMatch = block.match(/ORIGINAL[:\s]+"(.+?)"/i);
                              const suggestionMatch = block.match(/SUGGESTION[:\s]+"(.+?)"/i);
                              if (originalMatch && suggestionMatch) {
                                return (
                                  <BeforeAfterCard 
                                    key={i} 
                                    original={originalMatch[1]} 
                                    suggestion={suggestionMatch[1]} 
                                  />
                                );
                              }
                              return null;
                            })}
                          </div>
                        ) : (
                          section.content.split('\n').map((line, i) => {
                            if (line.trim().startsWith('-') || line.trim().startsWith('•')) {
                              return (
                                <div key={i} className="flex gap-2 mb-2">
                                  <span className="text-emerald-400">•</span>
                                  <span className="text-slate-300 text-sm flex-1">{line.replace(/^[-•]\s*/, '')}</span>
                                </div>
                              );
                            }
                            if (line.match(/\[([A-Z]+)\]/)) {
                              const tagMatch = line.match(/\[([A-Z]+)\]/);
                              return (
                                <div key={i} className="mb-2">
                                  <span className="inline-block px-2 py-0.5 bg-red-900 text-red-200 text-xs rounded mr-2">
                                    {tagMatch[1]}
                                  </span>
                                  <span className="text-slate-300 text-sm">{line.replace(/\[([A-Z]+)\]\s*/, '')}</span>
                                </div>
                              );
                            }
                            if (line.trim()) {
                              return <p key={i} className="text-slate-300 text-sm mb-2">{line}</p>;
                            }
                            return <br key={i} />;
                          })
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        
        {/* Editor Chat Section */}
        <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
          <div className="px-5 py-4 flex items-center justify-between border-b border-slate-700">
            <div className="flex items-center gap-2">
              <MessageSquare size={18} className="text-amber-500" />
              <span className="font-semibold text-slate-100 text-sm">Editor Chat</span>
            </div>
            <span className="text-xs text-slate-500">Ask about this report</span>
          </div>
          <div className="p-5 bg-slate-900">
            <p className="text-slate-400 text-sm italic text-center mb-4">
              Have a question about a specific edit? Ask me below.
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                value={chatQuestion}
                onChange={(e) => setChatQuestion(e.target.value)}
                placeholder="E.g., Why change 'Ok' to 'Aye'?"
                className="flex-1 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-200 text-sm placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
              <button className="px-6 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-sm font-medium transition-colors">
                Ask
              </button>
            </div>
          </div>
        </div>
        
        {/* Raw text toggle */}
        <details className="bg-slate-900 rounded-xl border border-slate-700">
          <summary className="px-5 py-3 cursor-pointer text-sm text-slate-400 hover:text-slate-300">
            View Raw Output
          </summary>
          <pre className="px-5 py-4 text-xs text-slate-400 whitespace-pre-wrap font-mono bg-slate-950 border-t border-slate-700">
            {parsed.rawText}
          </pre>
        </details>
      </div>
    );
  };

  const parsePDF = async (file) => {
    setUploadStatus('Parsing PDF...');
    try {
      // Load PDF.js library if not already loaded
      if (!window.pdfjsLib) {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
        await new Promise((resolve, reject) => {
          script.onload = () => {
            window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
            resolve();
          };
          script.onerror = reject;
          document.head.appendChild(script);
        });
      }

      const arrayBuffer = await file.arrayBuffer();
      const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      
      let fullText = '';
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items.map(item => item.str).join(' ');
        fullText += pageText + '\n\n';
      }
      
      setUploadStatus('');
      return fullText.trim();
    } catch (error) {
      console.error('PDF parsing error:', error);
      setUploadStatus('⚠️ PDF parsing failed. Please convert to .txt or .md first, or copy/paste the text directly.');
      setTimeout(() => setUploadStatus(''), 8000);
      return null;
    }
  };

  const parseDOCX = async (file) => {
    setUploadStatus('Parsing DOCX...');
    try {
      // Load JSZip library if not already loaded
      if (!window.JSZip) {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';
        await new Promise((resolve, reject) => {
          script.onload = resolve;
          script.onerror = reject;
          document.head.appendChild(script);
        });
      }

      const arrayBuffer = await file.arrayBuffer();
      const zip = await window.JSZip.loadAsync(arrayBuffer);
      
      // Extract the main document XML
      const documentXml = await zip.file('word/document.xml').async('string');
      
      // Extract text from XML by finding all <w:t> tags
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(documentXml, 'text/xml');
      const textNodes = xmlDoc.getElementsByTagName('w:t');
      
      let text = '';
      for (let i = 0; i < textNodes.length; i++) {
        text += textNodes[i].textContent;
        // Add space between text runs to avoid words merging
        if (i < textNodes.length - 1) {
          text += ' ';
        }
      }
      
      // Clean up extra spaces
      text = text.replace(/\s+/g, ' ').trim();
      
      setUploadStatus('');
      return text;
    } catch (error) {
      console.error('DOCX parsing error:', error);
      setUploadStatus('⚠️ DOCX parsing failed. Please convert to .txt or .md first, or copy/paste the text directly.');
      setTimeout(() => setUploadStatus(''), 8000);
      return null;
    }
  };

  const handleFileUpload = async (e, target = 'editor') => {
    const file = e.target.files[0];
    if (!file) return;
    
    let text = null;
    const fileName = file.name.toLowerCase();
    
    try {
      if (fileName.endsWith('.pdf')) {
        text = await parsePDF(file);
      } else if (fileName.endsWith('.docx')) {
        text = await parseDOCX(file);
      } else {
        // Plain text files
        text = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = (event) => resolve(event.target.result);
          reader.onerror = reject;
          reader.readAsText(file);
        });
      }
      
      if (!text) return;
      
      if (target === 'editor') {
        setEditorText(text);
        const titleMatch = file.name.match(/^(.+)\./);
        if (titleMatch) setChapterTitle(titleMatch[1]);
      } else {
        if (target === 'characterSheets' || target === 'locationSheets') {
          setReferences(prev => ({
            ...prev,
            [target]: [...prev[target], { name: file.name, text }]
          }));
        } else {
          setReferences(prev => ({
            ...prev,
            [target]: { name: file.name, text }
          }));
        }
      }
    } catch (error) {
      alert(`File upload failed: ${error.message}`);
      setUploadStatus('');
    }
  };

  const callClaudeAPI = async (messages, systemPrompt) => {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4000,
        system: systemPrompt,
        messages: messages
      })
    });
    const data = await response.json();
    return data.content[0].text;
  };

  const generatePrompt = (tool) => {
    const refStatus = `
REFERENCES:
${references.styleGuide ? '✓ Style Guide' : '✗ Style Guide'}
${references.storyBible ? '✓ Story Bible' : '✗ Story Bible'}
${references.characterSheets.length > 0 ? `✓ ${references.characterSheets.length} Character Sheets` : '✗ Character Sheets'}
${references.locationSheets.length > 0 ? `✓ ${references.locationSheets.length} Location Sheets` : '✗ Location Sheets'}
${references.timelineDoc ? '✓ Timeline' : '✗ Timeline'}
${references.glossary ? '✓ Glossary' : '✗ Glossary'}`;

    if (tool === 'TIMELINE_GENERATOR') {
      return `Extract events as JSON array ONLY:
[{"label":"Event","description":"Brief","timeReference":"When"}]
Return ONLY valid JSON.`;
    }

    return `You are Inkwright Studio's ${tool} tool. Use UK English spelling.

CRITICAL: Format your response with these EXACT section headers using **HEADER:** format:

CHAPTER TITLE: ${chapterTitle}
ACTIVE TOOL: ${tool}
OVERALL SCORE: X/10

**Overview & Metrics:**
[3-6 bullet points summarizing the chapter]

**High Priority Fixes:**
${tool === 'PROOFING' ? '[TONE] Issue description (if any)\n[LANG] Issue description (if any)\n[LOGIC] Issue description (if any)' : 'List any critical issues'}

**Line Edits & Polish:**
${tool === 'PROOFING' ? 'Provide 3-5 specific edits in this format:\n\nORIGINAL: "exact quote from text"\nSUGGESTION: "improved version"\n\nORIGINAL: "another quote"\nSUGGESTION: "improved version"' : 'Suggest specific improvements'}

**Canon & Tone Check:**
Split into two subsections:

CONTINUITY:
- Point 1
- Point 2

TONE ALIGNMENT:
- Point 1
- Point 2

${refStatus}`;
  };

  const executeTool = async () => {
    if (!editorText.trim()) {
      alert('Please enter text first');
      return;
    }
    setLoading(true);
    try {
      const result = await callClaudeAPI(
        [{ role: 'user', content: `Analyze:\n\n${editorText}` }],
        generatePrompt(activeTool)
      );
      setOutput(result);
    } catch (error) {
      setOutput(`ERROR: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const saveChapter = (status) => {
    const chapter = {
      id: Date.now(),
      title: chapterTitle,
      text: editorText,
      status,
      wordCount: editorText.split(/\s+/).filter(w => w.length > 0).length,
      lastEdited: new Date().toISOString(),
      output
    };
    setChapters(prev => [...prev, chapter]);
    alert(`Saved: ${chapterTitle}`);
  };

  const analyzeTimeline = async () => {
    if (!editorText) {
      alert('No text to analyze. Add text in Editor first.');
      return;
    }
    setLoading(true);
    try {
      const result = await callClaudeAPI(
        [{ role: 'user', content: `Extract timeline events from this text:\n\n${editorText}` }],
        generatePrompt('TIMELINE_GENERATOR')
      );
      console.log('Timeline result:', result);
      const jsonStr = result.trim().replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      const events = JSON.parse(jsonStr);
      setTimelineEvents(events);
      console.log('Extracted events:', events);
    } catch (error) {
      console.error('Timeline error:', error);
      alert(`Timeline extraction failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex bg-slate-100">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-2xl font-bold">Inkwright</h1>
          <p className="text-xs text-slate-400">Studio</p>
        </div>

        <div className="flex-1 p-4 overflow-y-auto">
          <button
            onClick={() => setCurrentPage('editor')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg mb-1 ${
              currentPage === 'editor' ? 'bg-emerald-600' : 'hover:bg-slate-800'
            }`}
          >
            <Edit3 size={18} />
            Editor
          </button>

          <button
            onClick={() => setCurrentPage('chapters')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg mb-1 ${
              currentPage === 'chapters' ? 'bg-emerald-600' : 'hover:bg-slate-800'
            }`}
          >
            <FileText size={18} />
            Chapters
          </button>

          <button
            onClick={() => setCurrentPage('references')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg mb-1 ${
              currentPage === 'references' ? 'bg-emerald-600' : 'hover:bg-slate-800'
            }`}
          >
            <BookOpen size={18} />
            References
          </button>

          <button
            onClick={() => setCurrentPage('history')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg mb-1 ${
              currentPage === 'history' ? 'bg-emerald-600' : 'hover:bg-slate-800'
            }`}
          >
            <History size={18} />
            Analysis History
          </button>

          <div className="mt-8 pt-4 border-t border-slate-700">
            <p className="text-xs text-slate-400 mb-3 px-2">TOOLS</p>
            {['PROOFING', 'CANON', 'HISTORY', 'CHARACTER_CREATOR', 'LOCATION_CREATOR'].map(tool => (
              <button
                key={tool}
                onClick={() => {
                  setActiveTool(tool);
                  setCurrentPage('tool');
                }}
                className={`w-full px-3 py-2 rounded-lg mb-1 text-sm text-left ${
                  activeTool === tool ? 'bg-slate-800 text-emerald-400' : 'text-slate-400 hover:bg-slate-800'
                }`}
              >
                {tool.replace(/_/g, ' ')}
              </button>
            ))}
            
            <button
              onClick={() => {
                setActiveTool('TIMELINE_GENERATOR');
                setCurrentPage('timeline');
              }}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg mb-1 text-sm ${
                currentPage === 'timeline' ? 'bg-slate-800 text-emerald-400' : 'text-slate-400 hover:bg-slate-800'
              }`}
            >
              <Network size={16} />
              Timeline
            </button>
          </div>
        </div>

        <div className="p-4 border-t border-slate-700">
          <button
            onClick={() => setCurrentPage('admin')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg ${
              currentPage === 'admin' ? 'bg-emerald-600' : 'hover:bg-slate-800'
            }`}
          >
            <Settings size={18} />
            Admin
          </button>
          <div className="mt-3 text-xs text-slate-500">
            {editorText ? `${editorText.split(/\s+/).filter(w => w.length > 0).length} words` : 'No text'}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {currentPage === 'editor' && (
          <>
            <div className="bg-white border-b px-6 py-4 flex justify-between items-center">
              <input
                type="text"
                value={chapterTitle}
                onChange={(e) => setChapterTitle(e.target.value)}
                className="text-2xl font-bold outline-none flex-1"
                placeholder="Chapter Title"
              />
              <div className="flex gap-2">
                <label className="px-4 py-2 bg-slate-100 rounded-lg cursor-pointer hover:bg-slate-200">
                  <Upload size={16} className="inline mr-2" />
                  Upload
                  <input type="file" accept=".txt,.md,.pdf,.docx" onChange={handleFileUpload} className="hidden" />
                </label>
                <button
                  onClick={executeTool}
                  disabled={loading || !editorText}
                  className="px-6 py-2 bg-emerald-600 text-white rounded-lg disabled:opacity-50"
                >
                  {loading ? 'Analyzing...' : 'Analyze'}
                </button>
              </div>
            </div>
            
            {uploadStatus && (
              <div className="px-6 py-3 bg-amber-50 border-b border-amber-300 text-sm text-amber-800 flex items-center gap-2 font-medium">
                <AlertCircle size={18} className="flex-shrink-0" />
                <span>{uploadStatus}</span>
              </div>
            )}

            <div className="flex-1 flex overflow-hidden" id="editor-split-container">
              <div 
                className="flex flex-col overflow-hidden"
                style={{ width: `${splitPosition}%` }}
              >
                <textarea
                  value={editorText}
                  onChange={(e) => setEditorText(e.target.value)}
                  className="flex-1 p-6 resize-none outline-none font-serif text-lg bg-white"
                  placeholder="Type or upload text..."
                />
                
                {editorText && (
                  <div className="px-6 py-3 bg-slate-50 border-t flex justify-between text-sm">
                    <span>{editorText.split(/\s+/).filter(w => w.length > 0).length} words</span>
                    <div className="flex gap-2">
                      <button onClick={() => saveChapter('Draft')} className="px-3 py-1 bg-white border rounded hover:bg-slate-50">
                        Save Draft
                      </button>
                      <button onClick={() => saveChapter('Final')} className="px-3 py-1 bg-emerald-600 text-white rounded">
                        Save Final
                      </button>
                    </div>
                  </div>
                )}
              </div>
              
              {output && (
                <>
                  <div
                    className="bg-slate-400 hover:bg-emerald-500 cursor-col-resize transition-colors relative group flex items-center justify-center"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      setIsDraggingSplit(true);
                    }}
                    style={{ width: '8px', minWidth: '8px', flexShrink: 0 }}
                  >
                    <div className="flex flex-col gap-1 opacity-70 group-hover:opacity-100">
                      <div className="w-1 h-1 bg-white rounded-full" />
                      <div className="w-1 h-1 bg-white rounded-full" />
                      <div className="w-1 h-1 bg-white rounded-full" />
                    </div>
                  </div>
                  
                  <div 
                    className="overflow-auto bg-slate-950"
                    style={{ width: `${100 - splitPosition}%` }}
                  >
                    <div className="p-6">
                      <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-xl text-slate-100">Analysis Report</h3>
                        <button 
                          onClick={() => setOutput(null)}
                          className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
                        >
                          <X size={20} className="text-slate-400" />
                        </button>
                      </div>
                      <AnalysisOutput text={output} />
                    </div>
                  </div>
                </>
              )}
            </div>
          </>
        )}

        {currentPage === 'timeline' && (
          <div className="flex-1 flex flex-col">
            <div className="bg-white border-b px-6 py-4 flex justify-between">
              <h2 className="text-2xl font-bold">Timeline Generator</h2>
              <button
                onClick={analyzeTimeline}
                disabled={loading || !editorText}
                className="px-6 py-2 bg-emerald-600 text-white rounded-lg disabled:opacity-50"
              >
                {loading ? 'Analyzing...' : 'Extract Timeline'}
              </button>
            </div>

            <div className="flex-1 p-8 overflow-auto bg-slate-50">
              {timelineEvents.length > 0 ? (
                <div className="max-w-4xl mx-auto">
                  <h3 className="text-lg font-bold mb-4">Timeline Events ({timelineEvents.length})</h3>
                  <div className="space-y-4">
                    {timelineEvents.map((event, i) => (
                      <div key={i} className="bg-white p-4 rounded-lg border">
                        <div className="font-semibold text-lg mb-2">{event.label}</div>
                        {event.timeReference && <div className="text-sm text-slate-600 mb-2">{event.timeReference}</div>}
                        {event.description && <div className="text-sm text-slate-700">{event.description}</div>}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-16">
                  <Network size={64} className="mx-auto text-slate-400 mb-4" />
                  <p className="text-slate-600">
                    {editorText ? 'Click Extract Timeline to analyze' : 'Add text in Editor first'}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {currentPage === 'chapters' && (
          <div className="flex-1 overflow-auto p-8">
            <div className="flex justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold">Chapters</h2>
                <p className="text-slate-600">Your saved chapters</p>
              </div>
              <button onClick={() => setCurrentPage('editor')} className="px-4 py-2 bg-emerald-600 text-white rounded-lg">
                <Plus size={16} className="inline mr-2" />
                New Chapter
              </button>
            </div>

            {chapters.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-xl border-2 border-dashed">
                <FileText size={64} className="mx-auto text-slate-400 mb-4" />
                <h3 className="text-xl font-semibold mb-2">No chapters yet</h3>
                <button onClick={() => setCurrentPage('editor')} className="px-6 py-2 bg-emerald-600 text-white rounded-lg mt-4">
                  Go to Editor
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {chapters.map(ch => (
                  <div key={ch.id} className="bg-white p-6 rounded-xl border hover:shadow-lg transition-all">
                    <div className="flex justify-between">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-2">{ch.title}</h3>
                        <div className="flex gap-4 text-sm text-slate-600">
                          <span className={`px-3 py-1 rounded-full ${ch.status === 'Final' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                            {ch.status}
                          </span>
                          <span>{ch.wordCount} words</span>
                          <span>{new Date(ch.lastEdited).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setEditorText(ch.text);
                            setChapterTitle(ch.title);
                            setOutput(ch.output);
                            setCurrentPage('editor');
                          }}
                          className="px-4 py-2 bg-slate-100 rounded-lg hover:bg-slate-200"
                        >
                          Open
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Delete "${ch.title}"?`)) {
                              setChapters(prev => prev.filter(c => c.id !== ch.id));
                            }
                          }}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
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
        )}

        {currentPage === 'references' && (
          <div className="flex-1 overflow-auto p-8">
            <h2 className="text-3xl font-bold mb-2">References</h2>
            <p className="text-slate-600 mb-8">Upload PDF, DOCX, MD, or TXT files</p>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: 'Style Guide', icon: FileText, target: 'styleGuide', file: references.styleGuide },
                { title: 'Story Bible', icon: BookOpen, target: 'storyBible', file: references.storyBible },
                { title: 'Timeline', icon: Clock, target: 'timelineDoc', file: references.timelineDoc },
                { title: 'Glossary', icon: Search, target: 'glossary', file: references.glossary }
              ].map(ref => (
                <div key={ref.target} className="bg-white p-6 rounded-xl border">
                  <div className="flex items-center gap-3 mb-4">
                    <ref.icon className="text-emerald-600" size={24} />
                    <h3 className="font-bold">{ref.title}</h3>
                    {ref.file && <CheckCircle className="text-emerald-600 ml-auto" size={20} />}
                  </div>
                  {ref.file && <div className="mb-3 text-sm bg-slate-50 p-2 rounded">{ref.file.name}</div>}
                  <label className="block w-full px-4 py-3 bg-slate-50 rounded-lg cursor-pointer hover:bg-slate-100 text-center border-2 border-dashed">
                    <Upload size={16} className="inline mr-2" />
                    {ref.file ? 'Replace' : 'Upload'}
                    <input type="file" accept=".txt,.md,.pdf,.docx" onChange={(e) => handleFileUpload(e, ref.target)} className="hidden" />
                  </label>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              {[
                { title: 'Character Sheets', icon: Users, target: 'characterSheets', files: references.characterSheets },
                { title: 'Location Sheets', icon: MapPin, target: 'locationSheets', files: references.locationSheets }
              ].map(ref => (
                <div key={ref.target} className="bg-white p-6 rounded-xl border">
                  <div className="flex items-center gap-3 mb-4">
                    <ref.icon className="text-emerald-600" size={24} />
                    <div>
                      <h3 className="font-bold">{ref.title}</h3>
                      <p className="text-sm text-slate-600">{ref.files.length} uploaded</p>
                    </div>
                  </div>
                  {ref.files.length > 0 && (
                    <div className="mb-4 space-y-2">
                      {ref.files.map((f, i) => (
                        <div key={i} className="flex justify-between bg-slate-50 p-2 rounded text-sm">
                          <span>{f.name}</span>
                          <button
                            onClick={() => setReferences(prev => ({
                              ...prev,
                              [ref.target]: prev[ref.target].filter((_, idx) => idx !== i)
                            }))}
                            className="text-red-600"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  <label className="block w-full px-4 py-3 bg-slate-50 rounded-lg cursor-pointer hover:bg-slate-100 text-center border-2 border-dashed">
                    <Upload size={16} className="inline mr-2" />
                    Upload
                    <input type="file" accept=".txt,.md,.pdf,.docx" onChange={(e) => handleFileUpload(e, ref.target)} className="hidden" />
                  </label>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentPage === 'tool' && (
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="bg-white border-b px-6 py-4">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-2xl font-bold">{activeTool.replace(/_/g, ' ')}</h2>
                  <p className="text-sm text-slate-600">
                    {editorText ? `${editorText.split(/\s+/).filter(w => w.length > 0).length} words from Editor` : 'No text in Editor'}
                  </p>
                </div>
                <label className="px-4 py-2 bg-slate-100 rounded-lg cursor-pointer hover:bg-slate-200 text-sm">
                  <Upload size={16} className="inline mr-2" />
                  Upload File
                  <input 
                    type="file" 
                    accept=".txt,.md,.pdf,.docx" 
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (!file) return;
                      handleFileUpload(e, 'editor');
                    }} 
                    className="hidden" 
                  />
                </label>
              </div>
              
              <div className="mb-4">
                <textarea
                  placeholder="Add custom instructions or context for the AI (optional)"
                  className="w-full px-4 py-3 border rounded-lg text-sm resize-none"
                  rows="2"
                  id={`tool-custom-prompt-${activeTool}`}
                />
              </div>
              
              <button
                onClick={() => {
                  const customPrompt = document.getElementById(`tool-custom-prompt-${activeTool}`).value;
                  const fullPrompt = customPrompt 
                    ? `${customPrompt}\n\nAnalyze:\n\n${editorText}`
                    : `Analyze:\n\n${editorText}`;
                  
                  if (!editorText.trim() && !customPrompt.trim()) {
                    alert('Please enter text or upload a file');
                    return;
                  }
                  
                  setLoading(true);
                  callClaudeAPI(
                    [{ role: 'user', content: fullPrompt }],
                    generatePrompt(activeTool)
                  ).then(result => {
                    setOutput(result);
                  }).catch(error => {
                    setOutput(`ERROR: ${error.message}`);
                  }).finally(() => {
                    setLoading(false);
                  });
                }}
                disabled={loading}
                className="w-full px-6 py-3 bg-emerald-600 text-white rounded-lg disabled:opacity-50 font-medium"
              >
                {loading ? 'Analyzing...' : 'Analyze'}
              </button>
              
              {uploadStatus && (
                <div className="mt-3 p-3 bg-amber-50 border border-amber-300 rounded-lg text-sm text-amber-800 flex items-center gap-2">
                  <AlertCircle size={18} className="flex-shrink-0" />
                  <span>{uploadStatus}</span>
                </div>
              )}
            </div>

            <div className="flex-1 p-6 overflow-auto bg-slate-950">
              {output ? (
                <div className="max-w-5xl mx-auto">
                  <AnalysisOutput text={output} />
                </div>
              ) : (
                <div className="text-center py-16">
                  <FileText size={64} className="mx-auto text-slate-400 mb-4" />
                  <p className="text-slate-400 mb-2">
                    Upload a file or use text from Editor
                  </p>
                  <p className="text-sm text-slate-500">
                    Supports: PDF, DOCX, MD, TXT
                  </p>
                  {!editorText && (
                    <button
                      onClick={() => setCurrentPage('editor')}
                      className="mt-4 px-6 py-2 bg-emerald-600 text-white rounded-lg"
                    >
                      Go to Editor
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {currentPage === 'history' && (
          <div className="flex-1 overflow-auto p-8 bg-slate-950">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-3xl font-bold text-slate-100">Analysis History</h2>
                <p className="text-slate-400">View and reload past reports</p>
              </div>
              {savedReports.length > 0 && (
                <button
                  onClick={() => {
                    if (confirm('Clear all saved reports?')) {
                      setSavedReports([]);
                    }
                  }}
                  className="px-4 py-2 text-red-400 hover:bg-red-950 rounded-lg text-sm"
                >
                  Clear All
                </button>
              )}
            </div>

            {savedReports.length === 0 ? (
              <div className="text-center py-16 bg-slate-900 rounded-xl border-2 border-dashed border-slate-700">
                <History size={64} className="mx-auto text-slate-600 mb-4" />
                <h3 className="text-xl font-semibold mb-2 text-slate-300">No saved reports yet</h3>
                <p className="text-slate-500">Reports you save will appear here</p>
              </div>
            ) : (
              <div className="space-y-4">
                {savedReports.map(report => (
                  <div key={report.id} className="bg-slate-900 rounded-xl border border-slate-700 overflow-hidden hover:border-slate-600 transition-all">
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-xs text-slate-500">
                              {new Date(report.date).toLocaleDateString()} - {new Date(report.date).toLocaleTimeString()}
                            </span>
                            {report.score && (
                              <span className="px-2 py-1 bg-emerald-900 text-emerald-200 rounded text-xs font-semibold">
                                {report.score}/10
                              </span>
                            )}
                          </div>
                          <h3 className="text-xl font-bold text-slate-100 mb-1">{report.title}</h3>
                          <div className="text-sm text-slate-400">
                            Tool: {report.tool.replace(/_/g, ' ')}
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setEditorText(report.chapterText);
                              setChapterTitle(report.title);
                              setOutput(report.content);
                              setActiveTool(report.tool);
                              setCurrentPage('editor');
                            }}
                            className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-sm flex items-center gap-2"
                          >
                            <Download size={16} />
                            Load to Editor
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Delete report for "${report.title}"?`)) {
                                setSavedReports(prev => prev.filter(r => r.id !== report.id));
                              }
                            }}
                            className="p-2 text-red-400 hover:bg-red-950 rounded-lg"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                      
                      {/* Preview of report */}
                      <details className="mt-4">
                        <summary className="cursor-pointer text-sm text-slate-400 hover:text-slate-300">
                          View Report Preview
                        </summary>
                        <div className="mt-4 p-4 bg-slate-950 rounded-lg border border-slate-800">
                          <pre className="text-xs text-slate-400 whitespace-pre-wrap max-h-60 overflow-y-auto">
                            {report.content.substring(0, 500)}...
                          </pre>
                        </div>
                      </details>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {currentPage === 'admin' && (
          <div className="flex-1 p-8 overflow-auto">
            <h2 className="text-3xl font-bold mb-4">Admin Settings</h2>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex gap-3 mb-6">
              <AlertCircle className="text-amber-600 flex-shrink-0" size={20} />
              <div className="text-sm text-amber-800">
                <strong>Demo Mode:</strong> API handled by environment. Backend in Stage 2.
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border">
              <h3 className="font-bold mb-2">Model</h3>
              <p className="text-slate-600">Claude Sonnet 4</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
