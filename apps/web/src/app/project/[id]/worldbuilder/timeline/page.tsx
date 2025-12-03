'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import ProjectLayout from '@/components/ProjectLayout';
import { Plus, Calendar, ZoomIn, ZoomOut, Move } from 'lucide-react';

export default function TimelineBuilderPage() {
  const router = useRouter();
  const params = useParams();
  const { user } = useAuth();
  const projectId = params.id as string;

  const [zoom, setZoom] = useState(100);

  if (!user) {
    router.push('/login');
    return null;
  }

  const breadcrumbs = [
    { label: 'World Builder' },
    { label: 'Timeline Builder' },
  ];

  const headerActions = (
    <div className="flex items-center gap-2">
      <button
        onClick={() => setZoom(Math.max(50, zoom - 10))}
        className="p-2 rounded-lg transition hover:bg-black/10"
        style={{ color: 'var(--color-text-secondary)' }}
        title="Zoom Out"
      >
        <ZoomOut size={18} />
      </button>
      <span className="text-sm px-2" style={{ color: 'var(--color-text-muted)' }}>
        {zoom}%
      </span>
      <button
        onClick={() => setZoom(Math.min(200, zoom + 10))}
        className="p-2 rounded-lg transition hover:bg-black/10"
        style={{ color: 'var(--color-text-secondary)' }}
        title="Zoom In"
      >
        <ZoomIn size={18} />
      </button>
      <div className="w-px h-6 mx-2" style={{ backgroundColor: 'var(--color-border)' }} />
      <button
        className="px-4 py-2 text-white font-medium rounded-lg flex items-center gap-2"
        style={{ backgroundColor: 'var(--color-accent)' }}
      >
        <Plus size={16} />
        Add Event
      </button>
    </div>
  );

  return (
    <ProjectLayout breadcrumbs={breadcrumbs} title="Timeline Builder" headerActions={headerActions}>
      <div className="h-[calc(100vh-73px)] flex flex-col">
        {/* Canvas Area */}
        <div
          className="flex-1 overflow-auto relative"
          style={{ backgroundColor: 'var(--color-background)' }}
        >
          {/* Empty State */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <Calendar size={64} className="mx-auto mb-4" style={{ color: 'var(--color-text-muted)' }} />
              <h3 className="text-xl font-medium mb-2" style={{ color: 'var(--color-text-primary)' }}>
                Timeline Canvas
              </h3>
              <p className="mb-4 max-w-md" style={{ color: 'var(--color-text-secondary)' }}>
                Create an infinite canvas with draggable event nodes. Connect events to visualize your story's timeline.
              </p>
              <div className="flex items-center justify-center gap-2 text-sm" style={{ color: 'var(--color-text-muted)' }}>
                <Move size={16} />
                <span>Click and drag to pan • Scroll to zoom</span>
              </div>
            </div>
          </div>

          {/* Grid Background (visual only) */}
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage: `
                linear-gradient(var(--color-border) 1px, transparent 1px),
                linear-gradient(90deg, var(--color-border) 1px, transparent 1px)
              `,
              backgroundSize: `${20 * (zoom / 100)}px ${20 * (zoom / 100)}px`,
            }}
          />
        </div>

        {/* Bottom Toolbar */}
        <div
          className="px-4 py-3 border-t flex items-center justify-between"
          style={{
            backgroundColor: 'var(--color-card-background)',
            borderColor: 'var(--color-border)',
          }}
        >
          <div className="flex items-center gap-4 text-sm" style={{ color: 'var(--color-text-muted)' }}>
            <span>0 events</span>
            <span>•</span>
            <span>0 connections</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
              Node types:
            </span>
            {['Event', 'Scene', 'Arc', 'Thread'].map((type) => (
              <span
                key={type}
                className="text-xs px-2 py-1 rounded"
                style={{
                  backgroundColor: 'var(--color-background)',
                  color: 'var(--color-text-secondary)',
                }}
              >
                {type}
              </span>
            ))}
          </div>
        </div>
      </div>
    </ProjectLayout>
  );
}
