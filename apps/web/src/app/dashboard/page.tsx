'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { authApi } from '@/lib/api';

interface Project {
  id: string;
  title: string;
  description?: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading: authLoading, logout } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showNewProject, setShowNewProject] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      loadProjects();
    }
  }, [user]);

  const loadProjects = async () => {
    try {
      const res = await authApi.getProjects();
      setProjects(res.data);
    } catch (err) {
      console.error('Failed to load projects', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      await authApi.createProject(newTitle, newDescription || undefined);
      setNewTitle('');
      setNewDescription('');
      setShowNewProject(false);
      loadProjects();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create project');
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#090b10]">
        <div className="text-[#c1c6d4]">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#090b10]">
      {/* Header */}
      <header className="bg-[#121623] border-b border-[#232a40]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#f4f6fb]">InkWright</h1>
            <p className="text-sm text-[#c1c6d4]">Welcome back, {user.name || user.email}</p>
          </div>
          <button
            onClick={logout}
            className="px-4 py-2 text-[#c1c6d4] hover:text-[#f4f6fb] transition"
          >
            Sign out
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-[#f4f6fb]">Your Projects</h2>
            <p className="text-[#c1c6d4] mt-1">
              {projects.length} of 3 active projects
            </p>
          </div>
          <button
            onClick={() => setShowNewProject(true)}
            disabled={projects.length >= 3}
            className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            New Project
          </button>
        </div>

        {/* New Project Form */}
        {showNewProject && (
          <div className="mb-8 bg-[#121623] p-6 rounded-xl border border-[#232a40] shadow-lg">
            <h3 className="text-lg font-bold text-[#f4f6fb] mb-4">Create New Project</h3>
            
            {error && (
              <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleCreateProject} className="space-y-4">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-[#f4f6fb] mb-2">
                  Project Title
                </label>
                <input
                  id="title"
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-4 py-3 bg-[#1b2134] border border-[#232a40] text-[#f4f6fb] rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none placeholder:text-[#959bb0]"
                  placeholder="My Novel"
                />
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium text-[#f4f6fb] mb-2">
                  Description (optional)
                </label>
                <textarea
                  id="description"
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full px-4 py-3 bg-[#1b2134] border border-[#232a40] text-[#f4f6fb] rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none resize-none placeholder:text-[#959bb0]"
                  rows={3}
                  placeholder="A brief description of your project..."
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg transition"
                >
                  Create
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowNewProject(false);
                    setNewTitle('');
                    setNewDescription('');
                    setError('');
                  }}
                  className="px-6 py-2 bg-[#1b2134] hover:bg-[#232a40] text-[#f4f6fb] font-medium rounded-lg transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Projects Grid */}
        {projects.length === 0 ? (
          <div className="text-center py-16 bg-[#121623] rounded-xl border-2 border-dashed border-[#232a40]">
            <div className="text-[#959bb0] mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-[#f4f6fb] mb-2">No projects yet</h3>
            <p className="text-[#c1c6d4] mb-6">Create your first project to get started</p>
            <button
              onClick={() => setShowNewProject(true)}
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg transition"
            >
              Create Project
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <button
                key={project.id}
                onClick={() => router.push(`/project/${project.id}`)}
                className="bg-[#121623] p-6 rounded-xl border border-[#232a40] shadow-lg hover:shadow-xl hover:border-emerald-500/50 transition text-left w-full"
              >
                <h3 className="text-xl font-bold text-[#f4f6fb] mb-2">{project.title}</h3>
                {project.description && (
                  <p className="text-[#c1c6d4] text-sm mb-4 line-clamp-2">{project.description}</p>
                )}
                <div className="flex items-center justify-between text-xs text-[#959bb0]">
                  <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded font-medium">
                    {project.status}
                  </span>
                  <span>
                    {new Date(project.updatedAt).toLocaleDateString()}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
