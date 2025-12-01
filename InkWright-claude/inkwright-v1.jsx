import React, { useState } from 'react';
import { FileText, BookOpen, Clock, Users, MapPin, Edit3, Settings, Upload, ChevronRight, X, Plus, Trash2 } from 'lucide-react';

export default function InkwrightStudio() {
  const [currentPage, setCurrentPage] = useState('editor');
  const [activeTool, setActiveTool] = useState('PROOFING');
  const [editorText, setEditorText] = useState('');
  const [chapterTitle, setChapterTitle] = useState('Untitled Chapter');
  const [output, setOutput] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      setEditorText(event.target.result);
      const titleMatch = file.name.match(/^(.+)\./);
      if (titleMatch) setChapterTitle(titleMatch[1]);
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
    return `You are Inkwright Studio's ${tool} tool.

Start with:
CHAPTER TITLE: ${chapterTitle}
ACTIVE TOOL: ${tool}
OVERALL SCORE: X/10

Provide detailed analysis.

End with:
CHANGELOG ENTRY
- summary
- outcome
- score`;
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

  return (
    <div className="h-screen flex bg-slate-100">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-2xl font-bold">Inkwright</h1>
          <p className="text-xs text-slate-400">Studio</p>
        </div>

        <div className="flex-1 p-4">
          <button
            onClick={() => setCurrentPage('editor')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg mb-2 ${
              currentPage === 'editor' ? 'bg-emerald-600' : 'hover:bg-slate-800'
            }`}
          >
            <Edit3 size={18} />
            Editor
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
      <div className="flex-1 flex flex-col">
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

            <div className="flex-1 flex">
              <textarea
                value={editorText}
                onChange={(e) => setEditorText(e.target.value)}
                className="flex-1 p-6 resize-none outline-none font-serif text-lg"
                placeholder="Type or upload text..."
              />
              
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

        {currentPage === 'tool' && (
          <div className="flex-1 flex flex-col">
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
          <div className="flex-1 p-8">
            <h2 className="text-3xl font-bold mb-4">Admin Settings</h2>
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
