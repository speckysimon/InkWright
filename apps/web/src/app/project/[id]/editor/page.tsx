'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

export default function EditorPage() {
  const router = useRouter();
  const params = useParams();
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [title, setTitle] = useState('');

  if (!user) {
    router.push('/login');
    return null;
  }

  const projectId = params.id as string;
  const wordCount = content.trim().split(/\s+/).filter(w => w.length > 0).length;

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
          <div className="text-center">
            <h1 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>
              Editor
            </h1>
            <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
              {wordCount} words
            </p>
          </div>
          <button
            className="px-4 py-2 text-white font-medium rounded-lg text-sm"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            Save
          </button>
        </div>
      </header>

      {/* Editor */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        <div className="space-y-4">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Chapter title..."
            className="w-full px-4 py-3 rounded-lg text-2xl font-bold outline-none"
            style={{ backgroundColor: 'var(--color-card-background)', border: '1px solid var(--color-border)', color: 'var(--color-text-primary)' }}
          />

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Start writing your chapter..."
            className="w-full min-h-[calc(100vh-250px)] px-4 py-3 rounded-lg resize-none outline-none leading-relaxed text-lg"
            style={{ backgroundColor: 'var(--color-card-background)', border: '1px solid var(--color-border)', color: 'var(--color-text-primary)' }}
          />
        </div>

        {/* Status Info */}
        <div className="mt-6 p-4 rounded-lg" style={{ backgroundColor: 'var(--color-card-background)', border: '1px solid var(--color-border)' }}>
          <div className="flex items-center justify-between text-sm">
            <div>
              <span style={{ color: 'var(--color-text-muted)' }}>Status:</span>
              <span className="ml-2 px-2 py-1 rounded text-xs" style={{ backgroundColor: 'var(--color-accent)', color: 'white' }}>
                DRAFT
              </span>
            </div>
            <div style={{ color: 'var(--color-text-muted)' }}>
              Auto-saved just now
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
