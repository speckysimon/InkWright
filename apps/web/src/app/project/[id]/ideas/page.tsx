'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

interface Idea {
  id: string;
  title: string;
  description: string;
  type: string;
  priority: string;
  status: string;
  tags: string[];
  createdAt: string;
}

const ideaTypes = ['plot', 'character', 'location', 'scene', 'dialogue', 'worldbuilding', 'other'];
const priorities = ['low', 'medium', 'high', 'urgent'];
const statuses = ['new', 'in_progress', 'used', 'archived'];

export default function IdeasPage() {
  const router = useRouter();
  const params = useParams();
  const { user } = useAuth();
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [showNew, setShowNew] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('plot');
  const [priority, setPriority] = useState('medium');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  if (!user) {
    router.push('/login');
    return null;
  }

  const projectId = params.id as string;

  const handleSave = () => {
    // TODO: API call to save idea
    console.log('Saving idea:', { title, description, type, priority });
    setShowNew(false);
    setTitle('');
    setDescription('');
    setType('plot');
    setPriority('medium');
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'high': return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
      case 'medium': return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'low': return 'bg-green-500/10 text-green-500 border-green-500/20';
      default: return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  const getPriorityEmoji = (priority: string) => {
    switch (priority) {
      case 'urgent': return '🔴';
      case 'high': return '🟡';
      case 'medium': return '🟢';
      case 'low': return '🔵';
      default: return '⚪';
    }
  };

  const getTypeEmoji = (type: string) => {
    switch (type) {
      case 'plot': return '📖';
      case 'character': return '👤';
      case 'location': return '📍';
      case 'scene': return '🎬';
      case 'dialogue': return '💬';
      case 'worldbuilding': return '🌍';
      default: return '💡';
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-background)' }}>
      {/* Mobile-Optimized Header */}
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
            Ideas
          </h1>
          <button
            onClick={() => setShowNew(true)}
            style={{ color: 'var(--color-accent)' }}
            className="text-2xl font-bold hover:opacity-80"
          >
            +
          </button>
        </div>
      </header>

      {/* New Idea Modal/Page */}
      {showNew && (
        <div className="fixed inset-0 z-50 overflow-y-auto" style={{ backgroundColor: 'var(--color-background)' }}>
          <div className="min-h-screen">
            {/* Header */}
            <div style={{ backgroundColor: 'var(--color-card-background)', borderBottom: '1px solid var(--color-border)' }} className="sticky top-0 z-10">
              <div className="px-4 py-3 flex items-center justify-between">
                <button
                  onClick={() => {
                    setShowNew(false);
                    setTitle('');
                    setDescription('');
                  }}
                  style={{ color: 'var(--color-text-secondary)' }}
                  className="hover:opacity-80"
                >
                  Cancel
                </button>
                <span className="text-sm" style={{ color: 'var(--color-text-muted)' }}>New Idea</span>
                <button
                  onClick={handleSave}
                  disabled={!title.trim() || !description.trim()}
                  style={{ color: 'var(--color-accent)' }}
                  className="font-medium hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed"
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
                placeholder="Idea title..."
                className="w-full px-4 py-3 rounded-lg text-lg font-medium outline-none"
                style={{ backgroundColor: 'var(--color-card-background)', border: '1px solid var(--color-border)', color: 'var(--color-text-primary)' }}
                autoFocus
              />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text-primary)' }}>
                    Type
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg outline-none capitalize"
                    style={{ backgroundColor: 'var(--color-card-background)', border: '1px solid var(--color-border)', color: 'var(--color-text-primary)' }}
                  >
                    {ideaTypes.map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text-primary)' }}>
                    Priority
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg outline-none capitalize"
                    style={{ backgroundColor: 'var(--color-card-background)', border: '1px solid var(--color-border)', color: 'var(--color-text-primary)' }}
                  >
                    {priorities.map(p => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
              </div>

              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your idea..."
                className="w-full min-h-[calc(100vh-350px)] px-4 py-3 rounded-lg resize-none outline-none leading-relaxed"
                style={{ backgroundColor: 'var(--color-card-background)', border: '1px solid var(--color-border)', color: 'var(--color-text-primary)' }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="p-4 space-y-3">
        <div className="flex gap-2 overflow-x-auto pb-2">
          <button
            onClick={() => setFilterType('all')}
            className={`px-3 py-1 rounded-lg text-sm whitespace-nowrap ${filterType === 'all' ? 'font-medium' : ''}`}
            style={{
              backgroundColor: filterType === 'all' ? 'var(--color-accent)' : 'var(--color-card-background)',
              color: filterType === 'all' ? 'white' : 'var(--color-text-secondary)',
              border: `1px solid ${filterType === 'all' ? 'var(--color-accent)' : 'var(--color-border)'}`
            }}
          >
            All
          </button>
          {ideaTypes.map(t => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className={`px-3 py-1 rounded-lg text-sm capitalize whitespace-nowrap ${filterType === t ? 'font-medium' : ''}`}
              style={{
                backgroundColor: filterType === t ? 'var(--color-accent)' : 'var(--color-card-background)',
                color: filterType === t ? 'white' : 'var(--color-text-secondary)',
                border: `1px solid ${filterType === t ? 'var(--color-accent)' : 'var(--color-border)'}`
              }}
            >
              {getTypeEmoji(t)} {t}
            </button>
          ))}
        </div>
      </div>

      {/* Ideas List */}
      <main className="p-4 space-y-3">
        {ideas.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">💡</div>
            <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--color-text-primary)' }}>
              No ideas yet
            </h3>
            <p className="mb-6 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
              Capture your brilliant ideas on the go
            </p>
            <button
              onClick={() => setShowNew(true)}
              className="px-6 py-3 text-white font-medium rounded-lg transition"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              Create First Idea
            </button>
          </div>
        ) : (
          ideas.map((idea) => (
            <button
              key={idea.id}
              onClick={() => {/* TODO: Open idea for editing */}}
              className="w-full p-4 rounded-xl text-left transition"
              style={{ backgroundColor: 'var(--color-card-background)', border: '1px solid var(--color-border)' }}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{getTypeEmoji(idea.type)}</span>
                  <h3 className="font-medium" style={{ color: 'var(--color-text-primary)' }}>
                    {idea.title}
                  </h3>
                </div>
                <span className={`text-xs px-2 py-1 rounded border ${getPriorityColor(idea.priority)}`}>
                  {getPriorityEmoji(idea.priority)} {idea.priority}
                </span>
              </div>
              <p className="text-sm line-clamp-2 mb-2" style={{ color: 'var(--color-text-secondary)' }}>
                {idea.description}
              </p>
              <div className="flex items-center justify-between text-xs" style={{ color: 'var(--color-text-muted)' }}>
                <span className="capitalize">{idea.type}</span>
                <span>{new Date(idea.createdAt).toLocaleDateString()}</span>
              </div>
            </button>
          ))
        )}
      </main>
    </div>
  );
}
