'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { authApi } from '@/lib/api';
import { MoreVertical, Edit3, Trash2, X } from 'lucide-react';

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
  const [menuOpen, setMenuOpen] = useState<string | null>(null);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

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
              <div
                key={project.id}
                className="relative bg-[#121623] p-6 rounded-xl border border-[#232a40] shadow-lg hover:shadow-xl hover:border-emerald-500/50 transition"
              >
                {/* 3-dot Menu Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setMenuOpen(menuOpen === project.id ? null : project.id);
                  }}
                  className="absolute top-3 left-3 p-1.5 rounded-lg hover:bg-[#1b2134] transition text-[#959bb0] hover:text-[#f4f6fb]"
                >
                  <MoreVertical size={18} />
                </button>

                {/* Dropdown Menu */}
                {menuOpen === project.id && (
                  <div className="absolute top-10 left-3 w-36 bg-[#1b2134] border border-[#232a40] rounded-lg shadow-xl z-10">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingProject(project);
                        setMenuOpen(null);
                      }}
                      className="w-full px-3 py-2 text-left text-sm flex items-center gap-2 text-[#c1c6d4] hover:bg-[#232a40] hover:text-[#f4f6fb] rounded-t-lg"
                    >
                      <Edit3 size={14} />
                      Edit
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setDeleteConfirm(project.id);
                        setMenuOpen(null);
                      }}
                      className="w-full px-3 py-2 text-left text-sm flex items-center gap-2 text-red-400 hover:bg-red-500/10 rounded-b-lg"
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  </div>
                )}

                {/* Card Content (clickable) */}
                <button
                  onClick={() => router.push(`/project/${project.id}`)}
                  className="w-full text-left pt-4"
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
              </div>
            ))}
          </div>
        )}

        {/* Edit Project Modal */}
        {editingProject && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setEditingProject(null)}>
            <div 
              className="bg-[#121623] p-6 rounded-xl border border-[#232a40] shadow-xl w-full max-w-md mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-[#f4f6fb]">Edit Project</h3>
                <button onClick={() => setEditingProject(null)} className="text-[#959bb0] hover:text-[#f4f6fb]">
                  <X size={20} />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#f4f6fb] mb-2">Title</label>
                  <input
                    type="text"
                    value={editingProject.title}
                    onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                    className="w-full px-4 py-3 bg-[#1b2134] border border-[#232a40] text-[#f4f6fb] rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#f4f6fb] mb-2">Description</label>
                  <textarea
                    value={editingProject.description || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                    className="w-full px-4 py-3 bg-[#1b2134] border border-[#232a40] text-[#f4f6fb] rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none resize-none"
                    rows={3}
                  />
                </div>
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => {
                      // TODO: Call API to update project
                      setEditingProject(null);
                      loadProjects();
                    }}
                    className="flex-1 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg transition"
                  >
                    Save Changes
                  </button>
                  <button
                    onClick={() => setEditingProject(null)}
                    className="px-4 py-2 bg-[#1b2134] hover:bg-[#232a40] text-[#f4f6fb] font-medium rounded-lg transition"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {deleteConfirm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setDeleteConfirm(null)}>
            <div 
              className="bg-[#121623] p-6 rounded-xl border border-[#232a40] shadow-xl w-full max-w-sm mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-lg font-bold text-[#f4f6fb] mb-2">Delete Project?</h3>
              <p className="text-[#c1c6d4] text-sm mb-6">
                This action cannot be undone. All chapters, references, and data will be permanently deleted.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    // TODO: Call API to delete project
                    setDeleteConfirm(null);
                    loadProjects();
                  }}
                  className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition"
                >
                  Delete
                </button>
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1 px-4 py-2 bg-[#1b2134] hover:bg-[#232a40] text-[#f4f6fb] font-medium rounded-lg transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
