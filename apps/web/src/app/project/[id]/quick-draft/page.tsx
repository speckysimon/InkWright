'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

interface QuickDraft {
  id: string;
  title: string;
  content: string;
  wordCount: number;
  isPushed: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function QuickDraftPage() {
  const router = useRouter();
  const params = useParams();
  const { user } = useAuth();
  const [drafts, setDrafts] = useState<QuickDraft[]>([]);
  const [showNew, setShowNew] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  if (!user) {
    router.push('/login');
    return null;
  }

  const projectId = params.id as string;
  const wordCount = content.trim().split(/\s+/).filter(w => w.length > 0).length;

  const handleSave = () => {
    // TODO: API call to save draft
    console.log('Saving draft:', { title, content, wordCount });
    setShowNew(false);
    setTitle('');
    setContent('');
  };

  return (
    <div className="min-h-screen bg-[#090b10]">
      {/* Mobile-Optimized Header */}
      <header className="bg-[#121623] border-b border-[#232a40] sticky top-0 z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => router.push(`/project/${projectId}`)}
            className="text-[#c1c6d4] hover:text-[#f4f6fb] text-sm"
          >
            ← Back
          </button>
          <h1 className="text-lg font-bold text-[#f4f6fb]">Quick Draft</h1>
          <button
            onClick={() => setShowNew(true)}
            className="text-emerald-500 hover:text-emerald-400 text-2xl font-bold"
          >
            +
          </button>
        </div>
      </header>

      {/* New Draft Modal/Page */}
      {showNew && (
        <div className="fixed inset-0 bg-[#090b10] z-50 overflow-y-auto">
          <div className="min-h-screen">
            {/* Header */}
            <div className="bg-[#121623] border-b border-[#232a40] sticky top-0 z-10">
              <div className="px-4 py-3 flex items-center justify-between">
                <button
                  onClick={() => {
                    setShowNew(false);
                    setTitle('');
                    setContent('');
                  }}
                  className="text-[#c1c6d4] hover:text-[#f4f6fb]"
                >
                  Cancel
                </button>
                <span className="text-sm text-[#959bb0]">{wordCount} words</span>
                <button
                  onClick={handleSave}
                  disabled={!title.trim() || !content.trim()}
                  className="text-emerald-500 hover:text-emerald-400 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Save
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-4 space-y-4">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Draft title..."
                className="w-full px-4 py-3 bg-[#121623] border border-[#232a40] text-[#f4f6fb] rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-lg font-medium placeholder:text-[#959bb0]"
                autoFocus
              />

              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Start writing your draft..."
                className="w-full min-h-[calc(100vh-200px)] px-4 py-3 bg-[#121623] border border-[#232a40] text-[#f4f6fb] rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none resize-none placeholder:text-[#959bb0] leading-relaxed"
              />
            </div>
          </div>
        </div>
      )}

      {/* Drafts List */}
      <main className="p-4 space-y-3">
        {drafts.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-[#959bb0] mb-4 text-5xl">📝</div>
            <h3 className="text-lg font-semibold text-[#f4f6fb] mb-2">No drafts yet</h3>
            <p className="text-[#c1c6d4] mb-6 text-sm">
              Capture your ideas on the go
            </p>
            <button
              onClick={() => setShowNew(true)}
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg transition"
            >
              Create First Draft
            </button>
          </div>
        ) : (
          drafts.map((draft) => (
            <button
              key={draft.id}
              onClick={() => {/* TODO: Open draft for editing */}}
              className="w-full p-4 bg-[#121623] border border-[#232a40] rounded-xl text-left hover:border-emerald-500/50 transition"
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-[#f4f6fb] font-medium">{draft.title}</h3>
                {draft.isPushed && (
                  <span className="text-xs px-2 py-1 bg-emerald-500/10 text-emerald-500 rounded">
                    Pushed
                  </span>
                )}
              </div>
              <p className="text-[#c1c6d4] text-sm line-clamp-2 mb-2">
                {draft.content}
              </p>
              <div className="flex items-center justify-between text-xs text-[#959bb0]">
                <span>{draft.wordCount} words</span>
                <span>{new Date(draft.updatedAt).toLocaleDateString()}</span>
              </div>
            </button>
          ))
        )}
      </main>
    </div>
  );
}
