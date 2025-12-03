'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import ProjectLayout from '@/components/ProjectLayout';
import { 
  Save, 
  Play, 
  MessageSquare, 
  ChevronLeft, 
  ChevronRight,
  FileText,
  CheckCircle,
  AlertCircle,
  Sparkles,
  GripVertical,
  Loader2
} from 'lucide-react';

export default function EditorPage() {
  const router = useRouter();
  const params = useParams();
  const { user } = useAuth();
  const projectId = params.id as string;

  const [content, setContent] = useState('');
  const [title, setTitle] = useState('');
  const [analysisPanelOpen, setAnalysisPanelOpen] = useState(true);
  const [analysisTab, setAnalysisTab] = useState<'proofing' | 'canon' | 'history' | 'chat'>('proofing');
  const [saving, setSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [hasChanges, setHasChanges] = useState(false);
  
  // Resizable pane state
  const [panelWidth, setPanelWidth] = useState(384); // 24rem = 384px
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const minPanelWidth = 280;
  const maxPanelWidth = 600;

  // Handle mouse drag for resizing
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging || !containerRef.current) return;
    
    const containerRect = containerRef.current.getBoundingClientRect();
    const newWidth = containerRect.right - e.clientX;
    
    if (newWidth >= minPanelWidth && newWidth <= maxPanelWidth) {
      setPanelWidth(newWidth);
    }
  }, [isDragging]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    }
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
  }, [isDragging, handleMouseMove, handleMouseUp]);

  // Track changes
  useEffect(() => {
    setHasChanges(true);
  }, [content, title]);

  // Save function
  const handleSave = async () => {
    if (!hasChanges) return;
    
    setSaving(true);
    try {
      // TODO: Implement actual API call to save chapter
      // await fetch(`/api/projects/${projectId}/chapters/${chapterId}`, {
      //   method: 'PUT',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ title, content }),
      // });
      
      // Simulate save delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setLastSaved(new Date());
      setHasChanges(false);
    } catch (error) {
      console.error('Failed to save:', error);
    } finally {
      setSaving(false);
    }
  };

  // Auto-save on Ctrl+S
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 's') {
        e.preventDefault();
        handleSave();
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [content, title, hasChanges]);

  if (!user) {
    router.push('/login');
    return null;
  }

  const wordCount = content.trim().split(/\s+/).filter(w => w.length > 0).length;

  const breadcrumbs = [
    { label: 'Workbench', href: `/project/${projectId}` },
    { label: 'Editor' },
  ];

  const headerActions = (
    <>
      <button
        onClick={() => setAnalysisPanelOpen(!analysisPanelOpen)}
        className="p-2 rounded-lg transition hover:bg-black/10"
        style={{ color: 'var(--color-text-secondary)' }}
        title={analysisPanelOpen ? 'Hide Analysis' : 'Show Analysis'}
      >
        {analysisPanelOpen ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
      </button>
      <button
        onClick={handleSave}
        disabled={saving || !hasChanges}
        className="px-4 py-2 text-white font-medium rounded-lg flex items-center gap-2 disabled:opacity-50 transition"
        style={{ backgroundColor: 'var(--color-accent)' }}
      >
        {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
        {saving ? 'Saving...' : hasChanges ? 'Save' : 'Saved'}
      </button>
    </>
  );

  return (
    <ProjectLayout breadcrumbs={breadcrumbs} title="Editor" headerActions={headerActions}>
      <div ref={containerRef} className="flex h-[calc(100vh-73px)]">
        {/* Left: Text Editor */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Chapter Title */}
          <div className="p-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Chapter title..."
              className="w-full text-2xl font-bold outline-none bg-transparent"
              style={{ color: 'var(--color-text-primary)' }}
            />
          </div>

          {/* Editor Area */}
          <div className="flex-1 p-4 overflow-auto">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Start writing your chapter..."
              className="w-full h-full resize-none outline-none bg-transparent leading-relaxed text-lg"
              style={{ color: 'var(--color-text-primary)' }}
            />
          </div>

          {/* Status Bar */}
          <div
            className="px-4 py-2 border-t flex items-center justify-between text-sm"
            style={{
              backgroundColor: 'var(--color-card-background)',
              borderColor: 'var(--color-border)',
            }}
          >
            <div className="flex items-center gap-4">
              <span style={{ color: 'var(--color-text-muted)' }}>{wordCount} words</span>
              <span
                className="px-2 py-0.5 rounded text-xs font-medium"
                style={{ backgroundColor: 'var(--color-accent)', color: 'white' }}
              >
                DRAFT
              </span>
            </div>
            <span style={{ color: 'var(--color-text-muted)' }}>
              {lastSaved ? `Saved ${lastSaved.toLocaleTimeString()}` : 'Not saved yet'}
            </span>
          </div>
        </div>

        {/* Right: Analysis Panel with Draggable Divider */}
        {analysisPanelOpen && (
          <>
            {/* Draggable Divider */}
            <div
              onMouseDown={handleMouseDown}
              className={`w-1 cursor-col-resize flex items-center justify-center group hover:bg-blue-500/20 transition ${
                isDragging ? 'bg-blue-500/30' : ''
              }`}
              style={{ borderColor: 'var(--color-border)' }}
            >
              <div className="w-4 h-8 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <GripVertical size={12} style={{ color: 'var(--color-text-muted)' }} />
              </div>
            </div>
            
            <div
              className="flex flex-col flex-shrink-0"
              style={{
                width: `${panelWidth}px`,
                backgroundColor: 'var(--color-card-background)',
                borderColor: 'var(--color-border)',
              }}
            >
            {/* Analysis Tabs */}
            <div className="flex border-b" style={{ borderColor: 'var(--color-border)' }}>
              {[
                { id: 'proofing', label: 'Proofing', icon: FileText },
                { id: 'canon', label: 'Canon', icon: CheckCircle },
                { id: 'history', label: 'History', icon: AlertCircle },
                { id: 'chat', label: 'Chat', icon: MessageSquare },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setAnalysisTab(tab.id as typeof analysisTab)}
                  className={`flex-1 px-3 py-3 text-xs font-medium flex items-center justify-center gap-1 border-b-2 transition ${
                    analysisTab === tab.id ? '' : 'border-transparent'
                  }`}
                  style={{
                    color: analysisTab === tab.id ? 'var(--color-accent)' : 'var(--color-text-secondary)',
                    borderColor: analysisTab === tab.id ? 'var(--color-accent)' : 'transparent',
                  }}
                >
                  <tab.icon size={14} />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Analysis Content */}
            <div className="flex-1 p-4 overflow-auto">
              {content.length === 0 ? (
                <div className="text-center py-12">
                  <Sparkles size={40} className="mx-auto mb-4" style={{ color: 'var(--color-text-muted)' }} />
                  <h3 className="font-medium mb-2" style={{ color: 'var(--color-text-primary)' }}>
                    Ready to Analyze
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                    Start writing to enable AI analysis tools
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <button
                    className="w-full px-4 py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition hover:opacity-90"
                    style={{ backgroundColor: 'var(--color-accent)', color: 'white' }}
                  >
                    <Play size={16} />
                    Run {analysisTab.charAt(0).toUpperCase() + analysisTab.slice(1)} Analysis
                  </button>

                  <div
                    className="p-4 rounded-lg border"
                    style={{
                      backgroundColor: 'var(--color-background)',
                      borderColor: 'var(--color-border)',
                    }}
                  >
                    <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                      Analysis results will appear here after running the {analysisTab} tool.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Editor Chat Input */}
            {analysisTab === 'chat' && (
              <div className="p-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Ask a follow-up question..."
                    className="flex-1 px-3 py-2 rounded-lg text-sm outline-none"
                    style={{
                      backgroundColor: 'var(--color-background)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-text-primary)',
                    }}
                  />
                  <button
                    className="px-4 py-2 rounded-lg"
                    style={{ backgroundColor: 'var(--color-accent)', color: 'white' }}
                  >
                    Send
                  </button>
                </div>
              </div>
            )}
            </div>
          </>
        )}
      </div>
    </ProjectLayout>
  );
}
