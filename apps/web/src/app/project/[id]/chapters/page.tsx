'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Plus } from 'lucide-react';

interface Chapter {
  id: string;
  title: string;
  chapterNumber: number;
  status: string;
  wordCount: number;
  lastScore?: number;
  updatedAt: string;
}

export default function ChaptersPage() {
  const router = useRouter();
  const params = useParams();
  const { user } = useAuth();
  const [chapters, setChapters] = useState<Chapter[]>([]);

  if (!user) {
    router.push('/login');
    return null;
  }

  const projectId = params.id as string;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20';
      case 'polished': return 'bg-green-500/10 text-green-600 border-green-500/20';
      case 'edited': return 'bg-blue-500/10 text-blue-600 border-blue-500/20';
      case 'draft': return 'bg-gray-500/10 text-gray-600 border-gray-500/20';
      default: return 'bg-gray-500/10 text-gray-600 border-gray-500/20';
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
            className="text-sm hover:opacity-80"
          >
            ← Back
          </button>
          <h1 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>
            Chapters
          </h1>
          <button
            onClick={() => router.push(`/project/${projectId}/editor`)}
            style={{ color: 'var(--color-accent)' }}
            className="hover:opacity-80"
          >
            <Plus size={24} />
          </button>
        </div>
      </header>

      {/* Chapters List */}
      <main className="p-4 space-y-3">
        {chapters.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">📚</div>
            <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--color-text-primary)' }}>
              No chapters yet
            </h3>
            <p className="mb-6 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
              Start writing your first chapter
            </p>
            <button
              onClick={() => router.push(`/project/${projectId}/editor`)}
              className="px-6 py-3 text-white font-medium rounded-lg"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              Create Chapter
            </button>
          </div>
        ) : (
          chapters.map((chapter) => (
            <button
              key={chapter.id}
              onClick={() => router.push(`/project/${projectId}/editor?chapter=${chapter.id}`)}
              className="w-full p-4 rounded-xl text-left transition"
              style={{ backgroundColor: 'var(--color-card-background)', border: '1px solid var(--color-border)' }}
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="text-xs mb-1" style={{ color: 'var(--color-text-muted)' }}>
                    Chapter {chapter.chapterNumber}
                  </div>
                  <h3 className="font-medium" style={{ color: 'var(--color-text-primary)' }}>
                    {chapter.title}
                  </h3>
                </div>
                <span className={`text-xs px-2 py-1 rounded border uppercase ${getStatusColor(chapter.status)}`}>
                  {chapter.status}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs" style={{ color: 'var(--color-text-muted)' }}>
                <span>{chapter.wordCount} words</span>
                {chapter.lastScore && (
                  <>
                    <span>•</span>
                    <span>Score: {chapter.lastScore}/10</span>
                  </>
                )}
                <span>•</span>
                <span>{new Date(chapter.updatedAt).toLocaleDateString()}</span>
              </div>
            </button>
          ))
        )}
      </main>
    </div>
  );
}
