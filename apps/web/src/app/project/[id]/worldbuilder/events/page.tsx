'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import ProjectLayout from '@/components/ProjectLayout';
import { Plus, Zap, Sparkles, Save } from 'lucide-react';

export default function EventBuilderPage() {
  const router = useRouter();
  const params = useParams();
  const { user } = useAuth();
  const projectId = params.id as string;

  const [showCreator, setShowCreator] = useState(false);

  if (!user) {
    router.push('/login');
    return null;
  }

  const breadcrumbs = [
    { label: 'World Builder' },
    { label: 'Event Builder' },
  ];

  const headerActions = (
    <button
      onClick={() => setShowCreator(true)}
      className="px-4 py-2 text-white font-medium rounded-lg flex items-center gap-2"
      style={{ backgroundColor: 'var(--color-accent)' }}
    >
      <Plus size={16} />
      New Event
    </button>
  );

  return (
    <ProjectLayout breadcrumbs={breadcrumbs} title="Event Builder" headerActions={headerActions}>
      <div className="p-6">
        {!showCreator ? (
          <div className="text-center py-16">
            <Zap size={64} className="mx-auto mb-4" style={{ color: 'var(--color-text-muted)' }} />
            <h3 className="text-xl font-medium mb-2" style={{ color: 'var(--color-text-primary)' }}>
              No events yet
            </h3>
            <p className="mb-6" style={{ color: 'var(--color-text-secondary)' }}>
              Create story events that can be added to your timeline
            </p>
            <button
              onClick={() => setShowCreator(true)}
              className="px-6 py-3 text-white font-medium rounded-lg"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              Create Event
            </button>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto">
            <div
              className="rounded-xl border p-6"
              style={{
                backgroundColor: 'var(--color-card-background)',
                borderColor: 'var(--color-border)',
              }}
            >
              <h2 className="text-xl font-bold mb-6" style={{ color: 'var(--color-text-primary)' }}>
                Event Creator
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text-primary)' }}>
                    Event Title
                  </label>
                  <input
                    type="text"
                    placeholder="Enter event title..."
                    className="w-full px-4 py-3 rounded-lg outline-none"
                    style={{
                      backgroundColor: 'var(--color-background)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-text-primary)',
                    }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text-primary)' }}>
                      Event Type
                    </label>
                    <select
                      className="w-full px-4 py-3 rounded-lg outline-none"
                      style={{
                        backgroundColor: 'var(--color-background)',
                        border: '1px solid var(--color-border)',
                        color: 'var(--color-text-primary)',
                      }}
                    >
                      <option value="">Select type...</option>
                      <option value="plot">Plot Point</option>
                      <option value="character">Character Event</option>
                      <option value="world">World Event</option>
                      <option value="backstory">Backstory</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text-primary)' }}>
                      Timeline Position
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., Chapter 3, Day 5..."
                      className="w-full px-4 py-3 rounded-lg outline-none"
                      style={{
                        backgroundColor: 'var(--color-background)',
                        border: '1px solid var(--color-border)',
                        color: 'var(--color-text-primary)',
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text-primary)' }}>
                    Event Description
                  </label>
                  <textarea
                    placeholder="Describe what happens in this event..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg outline-none resize-none"
                    style={{
                      backgroundColor: 'var(--color-background)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-text-primary)',
                    }}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text-primary)' }}>
                    Characters Involved
                  </label>
                  <input
                    type="text"
                    placeholder="Tag characters (comma separated)..."
                    className="w-full px-4 py-3 rounded-lg outline-none"
                    style={{
                      backgroundColor: 'var(--color-background)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-text-primary)',
                    }}
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    className="flex-1 px-4 py-3 rounded-lg font-medium flex items-center justify-center gap-2"
                    style={{ backgroundColor: 'var(--color-accent)', color: 'white' }}
                  >
                    <Sparkles size={16} />
                    Expand with AI
                  </button>
                  <button
                    className="px-4 py-3 rounded-lg font-medium flex items-center justify-center gap-2"
                    style={{
                      backgroundColor: 'var(--color-background)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-text-primary)',
                    }}
                  >
                    <Save size={16} />
                    Save Event
                  </button>
                </div>

                <p className="text-xs text-center pt-2" style={{ color: 'var(--color-text-muted)' }}>
                  Events can be added to the Timeline Builder and pushed to References
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowCreator(false)}
              className="mt-4 text-sm"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              ← Back to list
            </button>
          </div>
        )}
      </div>
    </ProjectLayout>
  );
}
