import React, { useState } from 'react';
import { FileText, BookOpen, Clock, Users, MapPin, Edit3, Settings, Upload, ChevronRight, X, Plus, Trash2, CheckCircle, Search, AlertCircle } from 'lucide-react';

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

  const handleFileUpload = (e, target = 'editor') => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target.result;
      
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
    };
    reader.readAsText(file);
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

    return `You are Inkwright Studio's ${tool} tool.

Start with:
CHAPTER TITLE: ${chapterTitle}
ACTIVE TOOL: ${tool}
OVERALL SCORE: X/10

Provide detailed analysis based on the tool type.

End with:
CHANGELOG ENTRY
- summary
- outcome
- score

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
                  <input type="file" accept=".txt,.md" onChange={handleFileUpload} className="hidden" />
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

            <div className="flex-1 flex overflow-hidden">
              <div className="flex-1 flex flex-col">
                <textarea
                  value={editorText}
                  onChange={(e) => setEditorText(e.target.value)}
                  className="flex-1 p-6 resize-none outline-none font-serif text-lg"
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
                <div className="w-1/2 border-l bg-slate-50 p-6 overflow-auto">
                  <div className="flex justify-between mb-4">
                    <h3 className="font-bold text-lg">Analysis</h3>
                    <button onClick={() => setOutput(null)}><X size={20} /></button>
                  </div>
                  <pre className="whitespace-pre-wrap text-sm bg-white p-4 rounded border">
                    {output}
                  </pre>
                </div>
              )}
            </div>
          </>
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
            <p className="text-slate-600 mb-8">Upload .txt or .md files</p>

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
                    <input type="file" accept=".txt,.md" onChange={(e) => handleFileUpload(e, ref.target)} className="hidden" />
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
                    <input type="file" accept=".txt,.md" onChange={(e) => handleFileUpload(e, ref.target)} className="hidden" />
                  </label>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentPage === 'tool' && (
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="bg-white border-b px-6 py-4 flex justify-between">
              <div>
                <h2 className="text-2xl font-bold">{activeTool.replace(/_/g, ' ')}</h2>
                <p className="text-sm text-slate-600">
                  {editorText ? `${editorText.split(/\s+/).filter(w => w.length > 0).length} words` : 'No text'}
                </p>
              </div>
              <button
                onClick={executeTool}
                disabled={loading || !editorText}
                className="px-6 py-2 bg-emerald-600 text-white rounded-lg disabled:opacity-50"
              >
                {loading ? 'Analyzing...' : 'Analyze'}
              </button>
            </div>

            <div className="flex-1 p-6 overflow-auto bg-slate-50">
              {output ? (
                <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl border">
                  <pre className="whitespace-pre-wrap text-sm">{output}</pre>
                </div>
              ) : (
                <div className="text-center py-16">
                  <FileText size={64} className="mx-auto text-slate-400 mb-4" />
                  <p className="text-slate-600">
                    {editorText ? 'Click Analyze' : 'Add text in Editor first'}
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
