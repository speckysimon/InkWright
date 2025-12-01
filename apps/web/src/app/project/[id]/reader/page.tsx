'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { ChevronLeft, ChevronRight, Settings } from 'lucide-react';

interface Chapter {
  id: string;
  title: string;
  chapterNumber: number;
  content: string;
  status: string;
  wordCount: number;
}

export default function ReaderModePage() {
  const router = useRouter();
  const params = useParams();
  const { user } = useAuth();
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);
  const [showSettings, setShowSettings] = useState(false);

  if (!user) {
    router.push('/login');
    return null;
  }

  const projectId = params.id as string;
  const currentChapter = chapters[currentChapterIndex];

  const goToPrevious = () => {
    if (currentChapterIndex > 0) {
      setCurrentChapterIndex(currentChapterIndex - 1);
    }
  };

  const goToNext = () => {
    if (currentChapterIndex < chapters.length - 1) {
      setCurrentChapterIndex(currentChapterIndex + 1);
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-background)' }}>
      {/* Header */}
      <header style={{ backgroundColor: 'var(--color-card-background)', borderBottom: '1px solid var(--color-border)' }} className="sticky top-0 z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => router.push(`/project/${projectId}`)}
            style={{ color: 'var(--color-text-secondary)' }}
            className="hover:opacity-80"
          >
            <ChevronLeft size={20} />
          </button>
          <h1 className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>
            Reader Mode
          </h1>
          <button
            onClick={() => setShowSettings(!showSettings)}
            style={{ color: 'var(--color-text-secondary)' }}
            className="hover:opacity-80"
          >
            <Settings size={20} />
          </button>
        </div>
      </header>

      {/* Settings Panel */}
      {showSettings && (
        <div className="p-4 border-b" style={{ backgroundColor: 'var(--color-card-background)', borderColor: 'var(--color-border)' }}>
          <h3 className="text-sm font-medium mb-3" style={{ color: 'var(--color-text-primary)' }}>
            Reading Settings
          </h3>
          <div className="space-y-3 text-sm">
            <div>
              <label style={{ color: 'var(--color-text-secondary)' }}>Font Size</label>
              <input type="range" min="14" max="24" defaultValue="18" className="w-full" />
            </div>
            <div>
              <label style={{ color: 'var(--color-text-secondary)' }}>Line Height</label>
              <input type="range" min="1.2" max="2.0" step="0.1" defaultValue="1.6" className="w-full" />
            </div>
            <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
              More settings coming soon...
            </p>
          </div>
        </div>
      )}

      {/* Content */}
      <main className="max-w-2xl mx-auto px-4 py-8">
        {chapters.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">📖</div>
            <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--color-text-primary)' }}>
              No chapters to read
            </h3>
            <p className="mb-6 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
              Only polished and published chapters appear in Reader Mode
            </p>
            <button
              onClick={() => router.push(`/project/${projectId}/editor`)}
              className="px-6 py-3 text-white font-medium rounded-lg"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              Go to Editor
            </button>
          </div>
        ) : (
          <>
            {/* Chapter Header */}
            <div className="mb-8">
              <div className="text-sm mb-2" style={{ color: 'var(--color-text-muted)' }}>
                Chapter {currentChapter.chapterNumber}
              </div>
              <h1 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-text-primary)' }}>
                {currentChapter.title}
              </h1>
              <div className="flex items-center gap-3 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                <span>{currentChapter.wordCount} words</span>
                <span>•</span>
                <span className="capitalize">{currentChapter.status}</span>
              </div>
            </div>

            {/* Chapter Content */}
            <div 
              className="prose prose-lg max-w-none mb-12"
              style={{ 
                color: 'var(--color-text-primary)',
                lineHeight: '1.8'
              }}
            >
              {currentChapter.content.split('\n\n').map((paragraph, index) => (
                <p key={index} className="mb-4">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between py-6 border-t" style={{ borderColor: 'var(--color-border)' }}>
              <button
                onClick={goToPrevious}
                disabled={currentChapterIndex === 0}
                className="flex items-center gap-2 px-4 py-2 rounded-lg disabled:opacity-30 disabled:cursor-not-allowed"
                style={{ 
                  backgroundColor: 'var(--color-card-background)',
                  border: '1px solid var(--color-border)',
                  color: 'var(--color-text-primary)'
                }}
              >
                <ChevronLeft size={16} />
                Previous
              </button>

              <span className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                {currentChapterIndex + 1} of {chapters.length}
              </span>

              <button
                onClick={goToNext}
                disabled={currentChapterIndex === chapters.length - 1}
                className="flex items-center gap-2 px-4 py-2 rounded-lg disabled:opacity-30 disabled:cursor-not-allowed"
                style={{ 
                  backgroundColor: 'var(--color-card-background)',
                  border: '1px solid var(--color-border)',
                  color: 'var(--color-text-primary)'
                }}
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
