'use client';

import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Users, MapPin, Clock, Image, Package } from 'lucide-react';

export default function WorldBuilderPage() {
  const router = useRouter();
  const params = useParams();
  const { user } = useAuth();

  if (!user) {
    router.push('/login');
    return null;
  }

  const projectId = params.id as string;

  const tools = [
    { icon: Users, label: 'Character Creator', href: `/project/${projectId}/world-builder/characters`, color: 'text-blue-500' },
    { icon: MapPin, label: 'Location Creator', href: `/project/${projectId}/world-builder/locations`, color: 'text-green-500' },
    { icon: Clock, label: 'Timeline Builder', href: `/project/${projectId}/world-builder/timeline`, color: 'text-purple-500' },
    { icon: Image, label: 'Scene Visualizer', href: `/project/${projectId}/world-builder/visualizer`, color: 'text-orange-500' },
    { icon: Package, label: 'Key Objects', href: `/project/${projectId}/world-builder/objects`, color: 'text-pink-500' },
  ];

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
            World Builder
          </h1>
          <div className="w-16" />
        </div>
      </header>

      {/* Tools Grid */}
      <main className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tools.map((tool) => (
            <button
              key={tool.label}
              onClick={() => router.push(tool.href)}
              className="p-6 rounded-xl text-left transition hover:scale-105"
              style={{ backgroundColor: 'var(--color-card-background)', border: '1px solid var(--color-border)' }}
            >
              <div className={`inline-flex p-3 rounded-lg mb-4 ${tool.color}`} style={{ backgroundColor: 'var(--color-card-background)' }}>
                <tool.icon size={28} />
              </div>
              <h3 className="font-medium" style={{ color: 'var(--color-text-primary)' }}>
                {tool.label}
              </h3>
              <p className="text-sm mt-1" style={{ color: 'var(--color-text-muted)' }}>
                Coming soon...
              </p>
            </button>
          ))}
        </div>

        {/* Info */}
        <div className="mt-8 p-4 rounded-lg" style={{ backgroundColor: 'var(--color-card-background)', border: '1px solid var(--color-border)' }}>
          <h3 className="font-medium mb-2" style={{ color: 'var(--color-text-primary)' }}>
            World Builder Tools
          </h3>
          <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
            Create and manage your story world with AI-assisted tools for characters, locations, timelines, and more.
          </p>
        </div>
      </main>
    </div>
  );
}
