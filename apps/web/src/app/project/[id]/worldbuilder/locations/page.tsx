'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import ProjectLayout from '@/components/ProjectLayout';
import { Plus, MapPin, Sparkles, Save } from 'lucide-react';

export default function LocationOutlinesPage() {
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
    { label: 'Location Outlines' },
  ];

  const headerActions = (
    <button
      onClick={() => setShowCreator(true)}
      className="px-4 py-2 text-white font-medium rounded-lg flex items-center gap-2"
      style={{ backgroundColor: 'var(--color-accent)' }}
    >
      <Plus size={16} />
      New Location
    </button>
  );

  return (
    <ProjectLayout breadcrumbs={breadcrumbs} title="Location Outlines" headerActions={headerActions}>
      <div className="p-6">
        {!showCreator ? (
          <div className="text-center py-16">
            <MapPin size={64} className="mx-auto mb-4" style={{ color: 'var(--color-text-muted)' }} />
            <h3 className="text-xl font-medium mb-2" style={{ color: 'var(--color-text-primary)' }}>
              No location outlines yet
            </h3>
            <p className="mb-6" style={{ color: 'var(--color-text-secondary)' }}>
              Create detailed location profiles with sensory details
            </p>
            <button
              onClick={() => setShowCreator(true)}
              className="px-6 py-3 text-white font-medium rounded-lg"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              Create Location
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
                Location Creator
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text-primary)' }}>
                    Location Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter location name..."
                    className="w-full px-4 py-3 rounded-lg outline-none"
                    style={{
                      backgroundColor: 'var(--color-background)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-text-primary)',
                    }}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text-primary)' }}>
                    Location Type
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
                    <option value="city">City/Town</option>
                    <option value="building">Building/Structure</option>
                    <option value="natural">Natural Landmark</option>
                    <option value="region">Region/Territory</option>
                    <option value="interior">Interior Space</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text-primary)' }}>
                    Brief Description
                  </label>
                  <textarea
                    placeholder="Describe the location..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg outline-none resize-none"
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
                    Generate with AI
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
                    Save Draft
                  </button>
                </div>

                <p className="text-xs text-center pt-2" style={{ color: 'var(--color-text-muted)' }}>
                  Generated locations can be pushed to References for use in other tools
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
