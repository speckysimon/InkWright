'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import ProjectLayout from '@/components/ProjectLayout';
import { Plus, MoreVertical, Edit3, Trash2, GripVertical } from 'lucide-react';

interface Chapter {
  id: string;
  title: string;
  chapterNumber: number;
  status: 'draft' | 'edited' | 'polished' | 'published';
  wordCount: number;
  lastScore?: number;
  updatedAt: string;
}

export default function ChaptersPage() {
  const router = useRouter();
  const params = useParams();
  const { user } = useAuth();
  const projectId = params.id as string;

  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [selectedChapter, setSelectedChapter] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState<string | null>(null);

  if (!user) {
    router.push('/login');
    return null;
  }

  const breadcrumbs = [
    { label: 'Workbench', href: `/project/${projectId}` },
    { label: 'Chapters' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published':
        return 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20';
      case 'polished':
        return 'bg-green-500/10 text-green-600 border-green-500/20';
      case 'edited':
        return 'bg-blue-500/10 text-blue-600 border-blue-500/20';
      case 'draft':
      default:
        return 'bg-gray-500/10 text-gray-600 border-gray-500/20';
    }
  };

  const headerActions = (
    <button
      onClick={() => router.push(`/project/${projectId}/workbench/editor`)}
      className="px-4 py-2 text-white font-medium rounded-lg flex items-center gap-2"
      style={{ backgroundColor: 'var(--color-accent)' }}
    >
      <Plus size={16} />
      New Chapter
    </button>
  );

  return (
    <ProjectLayout breadcrumbs={breadcrumbs} title="Chapters" headerActions={headerActions}>
      <div className="flex h-[calc(100vh-73px)]">
        {/* Left: Chapter List */}
        <div
          className="w-80 border-r flex flex-col"
          style={{
            backgroundColor: 'var(--color-card-background)',
            borderColor: 'var(--color-border)',
          }}
        >
          <div className="p-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
            <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
              {chapters.length} chapters • Drag to reorder
            </p>
          </div>

          <div className="flex-1 overflow-auto">
            {chapters.length === 0 ? (
              <div className="text-center py-12 px-4">
                <div className="text-4xl mb-4">📚</div>
                <h3 className="font-medium mb-2" style={{ color: 'var(--color-text-primary)' }}>
                  No chapters yet
                </h3>
                <p className="text-sm mb-4" style={{ color: 'var(--color-text-secondary)' }}>
                  Create your first chapter to get started
                </p>
                <button
                  onClick={() => router.push(`/project/${projectId}/workbench/editor`)}
                  className="px-4 py-2 text-white font-medium rounded-lg text-sm"
                  style={{ backgroundColor: 'var(--color-accent)' }}
                >
                  Create Chapter
                </button>
              </div>
            ) : (
              <ul className="p-2 space-y-1">
                {chapters.map((chapter) => (
                  <li key={chapter.id} className="relative">
                    <button
                      onClick={() => setSelectedChapter(chapter.id)}
                      className={`w-full p-3 rounded-lg text-left transition flex items-start gap-2 ${
                        selectedChapter === chapter.id ? 'ring-2' : ''
                      }`}
                      style={{
                        backgroundColor:
                          selectedChapter === chapter.id
                            ? 'var(--color-accent)'
                            : 'transparent',
                        color:
                          selectedChapter === chapter.id
                            ? 'white'
                            : 'var(--color-text-primary)',
                        // Ring color handled by Tailwind class
                      }}
                    >
                      <GripVertical
                        size={16}
                        className="mt-1 cursor-grab opacity-50"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs opacity-70 mb-0.5">
                          Chapter {chapter.chapterNumber}
                        </div>
                        <div className="font-medium truncate">{chapter.title}</div>
                        <div className="flex items-center gap-2 mt-1 text-xs opacity-70">
                          <span>{chapter.wordCount} words</span>
                          <span
                            className={`px-1.5 py-0.5 rounded border uppercase text-[10px] ${getStatusColor(
                              chapter.status
                            )}`}
                          >
                            {chapter.status}
                          </span>
                        </div>
                      </div>
                    </button>

                    {/* Chapter Menu */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setMenuOpen(menuOpen === chapter.id ? null : chapter.id);
                      }}
                      className="absolute top-3 right-3 p-1 rounded hover:bg-black/10"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      <MoreVertical size={16} />
                    </button>

                    {menuOpen === chapter.id && (
                      <div
                        className="absolute top-10 right-3 w-36 rounded-lg shadow-lg border z-10"
                        style={{
                          backgroundColor: 'var(--color-card-background)',
                          borderColor: 'var(--color-border)',
                        }}
                      >
                        <button
                          onClick={() => {
                            router.push(
                              `/project/${projectId}/workbench/editor?chapter=${chapter.id}`
                            );
                            setMenuOpen(null);
                          }}
                          className="w-full px-3 py-2 text-left text-sm flex items-center gap-2 hover:bg-black/5"
                          style={{ color: 'var(--color-text-primary)' }}
                        >
                          <Edit3 size={14} />
                          Edit
                        </button>
                        <button
                          onClick={() => {
                            // TODO: Delete chapter
                            setMenuOpen(null);
                          }}
                          className="w-full px-3 py-2 text-left text-sm flex items-center gap-2 hover:bg-black/5 text-red-600"
                        >
                          <Trash2 size={14} />
                          Delete
                        </button>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Right: Chapter Preview / Details */}
        <div className="flex-1 p-6 overflow-auto">
          {selectedChapter ? (
            <div>
              {/* Chapter details would go here */}
              <p style={{ color: 'var(--color-text-secondary)' }}>
                Chapter preview and details will appear here.
              </p>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <div className="text-5xl mb-4">📖</div>
                <h3 className="font-medium mb-2" style={{ color: 'var(--color-text-primary)' }}>
                  Select a chapter
                </h3>
                <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  Choose a chapter from the list to view details
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </ProjectLayout>
  );
}
