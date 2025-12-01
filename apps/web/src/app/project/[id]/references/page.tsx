'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Upload } from 'lucide-react';

const categories = [
  'Character Outlines',
  'Location Outlines',
  'Timelines',
  'Story Canon',
  'Style Guide',
  'Other'
];

export default function ReferencesPage() {
  const router = useRouter();
  const params = useParams();
  const { user } = useAuth();
  const [activeCategory, setActiveCategory] = useState('Character Outlines');

  if (!user) {
    router.push('/login');
    return null;
  }

  const projectId = params.id as string;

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
            References
          </h1>
          <button
            style={{ color: 'var(--color-accent)' }}
            className="hover:opacity-80"
          >
            <Upload size={20} />
          </button>
        </div>
      </header>

      {/* Categories */}
      <div className="overflow-x-auto border-b" style={{ borderColor: 'var(--color-border)' }}>
        <div className="flex px-4 gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-3 whitespace-nowrap text-sm font-medium transition border-b-2 ${
                activeCategory === category ? '' : 'border-transparent'
              }`}
              style={{
                color: activeCategory === category ? 'var(--color-accent)' : 'var(--color-text-secondary)',
                borderColor: activeCategory === category ? 'var(--color-accent)' : 'transparent'
              }}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <main className="p-4">
        <div className="text-center py-16">
          <div className="text-5xl mb-4">📁</div>
          <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--color-text-primary)' }}>
            No {activeCategory.toLowerCase()} yet
          </h3>
          <p className="mb-6 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
            Upload reference documents to help with consistency
          </p>
          <button
            className="px-6 py-3 text-white font-medium rounded-lg"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            Upload Document
          </button>
        </div>
      </main>
    </div>
  );
}
