'use client';

import { useState, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import ProjectLayout from '@/components/ProjectLayout';
import { Upload, FileText, X, File, Loader2 } from 'lucide-react';

const categories = [
  'Character Outlines',
  'Location Outlines',
  'Timelines',
  'Story Canon',
  'Style Guide',
  'Other',
];

interface ReferenceFile {
  id: string;
  name: string;
  category: string;
  size: number;
  uploadedAt: string;
}

export default function ReferencesPage() {
  const router = useRouter();
  const params = useParams();
  const { user } = useAuth();
  const projectId = params.id as string;

  const [activeCategory, setActiveCategory] = useState('Character Outlines');
  const [references, setReferences] = useState<ReferenceFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  if (!user) {
    router.push('/login');
    return null;
  }

  const breadcrumbs = [
    { label: 'Workbench', href: `/project/${projectId}` },
    { label: 'References' },
  ];

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    async (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const files = Array.from(e.dataTransfer.files);
      await handleUpload(files);
    },
    [activeCategory]
  );

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    await handleUpload(files);
    e.target.value = ''; // Reset input
  };

  const handleUpload = async (files: File[]) => {
    if (files.length === 0) return;

    setIsUploading(true);

    // Filter valid file types
    const validTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/markdown',
      'text/plain',
    ];
    const validFiles = files.filter(
      (f) => validTypes.includes(f.type) || f.name.endsWith('.md')
    );

    if (validFiles.length === 0) {
      alert('Please upload PDF, DOCX, or Markdown files only.');
      setIsUploading(false);
      return;
    }

    // TODO: Implement actual upload to backend
    // For now, simulate upload
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const newRefs: ReferenceFile[] = validFiles.map((file, index) => ({
      id: `ref-${Date.now()}-${index}`,
      name: file.name,
      category: activeCategory,
      size: file.size,
      uploadedAt: new Date().toISOString(),
    }));

    setReferences((prev) => [...prev, ...newRefs]);
    setIsUploading(false);
  };

  const filteredReferences = references.filter((r) => r.category === activeCategory);

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const headerActions = (
    <label className="cursor-pointer">
      <input
        type="file"
        multiple
        accept=".pdf,.docx,.md,.txt"
        onChange={handleFileSelect}
        className="hidden"
      />
      <span
        className="px-4 py-2 text-white font-medium rounded-lg flex items-center gap-2 cursor-pointer"
        style={{ backgroundColor: 'var(--color-accent)' }}
      >
        <Upload size={16} />
        Upload
      </span>
    </label>
  );

  return (
    <ProjectLayout breadcrumbs={breadcrumbs} title="References" headerActions={headerActions}>
      <div className="flex h-[calc(100vh-73px)]">
        {/* Left: Categories */}
        <div
          className="w-56 border-r flex flex-col"
          style={{
            backgroundColor: 'var(--color-card-background)',
            borderColor: 'var(--color-border)',
          }}
        >
          <div className="p-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
            <p className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>
              Categories
            </p>
          </div>
          <nav className="flex-1 p-2">
            {categories.map((category) => {
              const count = references.filter((r) => r.category === category).length;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`w-full px-3 py-2 rounded-lg text-left text-sm flex items-center justify-between transition ${
                    activeCategory === category ? 'font-medium' : ''
                  }`}
                  style={{
                    backgroundColor:
                      activeCategory === category ? 'var(--color-accent)' : 'transparent',
                    color: activeCategory === category ? 'white' : 'var(--color-text-secondary)',
                  }}
                >
                  <span>{category}</span>
                  {count > 0 && (
                    <span
                      className="text-xs px-1.5 py-0.5 rounded"
                      style={{
                        backgroundColor:
                          activeCategory === category ? 'rgba(255,255,255,0.2)' : 'var(--color-border)',
                      }}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right: Files + Drop Zone */}
        <div className="flex-1 p-6 overflow-auto">
          {/* Drag & Drop Zone */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-8 mb-6 text-center transition ${
              isDragging ? 'border-emerald-500 bg-emerald-500/5' : ''
            }`}
            style={{
              borderColor: isDragging ? undefined : 'var(--color-border)',
            }}
          >
            {isUploading ? (
              <div className="flex flex-col items-center">
                <Loader2 size={40} className="animate-spin mb-4" style={{ color: 'var(--color-accent)' }} />
                <p style={{ color: 'var(--color-text-primary)' }}>Uploading...</p>
              </div>
            ) : (
              <>
                <Upload
                  size={40}
                  className="mx-auto mb-4"
                  style={{ color: isDragging ? 'var(--color-accent)' : 'var(--color-text-muted)' }}
                />
                <p className="font-medium mb-1" style={{ color: 'var(--color-text-primary)' }}>
                  {isDragging ? 'Drop files here' : 'Drag & drop files here'}
                </p>
                <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  or click Upload to browse • PDF, DOCX, Markdown
                </p>
              </>
            )}
          </div>

          {/* Files List */}
          {filteredReferences.length === 0 ? (
            <div className="text-center py-12">
              <FileText size={48} className="mx-auto mb-4" style={{ color: 'var(--color-text-muted)' }} />
              <h3 className="font-medium mb-2" style={{ color: 'var(--color-text-primary)' }}>
                No {activeCategory.toLowerCase()} yet
              </h3>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                Upload reference documents to help with consistency
              </p>
            </div>
          ) : (
            <div className="grid gap-3">
              {filteredReferences.map((ref) => (
                <div
                  key={ref.id}
                  className="p-4 rounded-lg border flex items-center justify-between"
                  style={{
                    backgroundColor: 'var(--color-card-background)',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  <div className="flex items-center gap-3">
                    <File size={24} style={{ color: 'var(--color-accent)' }} />
                    <div>
                      <p className="font-medium" style={{ color: 'var(--color-text-primary)' }}>
                        {ref.name}
                      </p>
                      <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                        {formatFileSize(ref.size)} • {new Date(ref.uploadedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setReferences((prev) => prev.filter((r) => r.id !== ref.id))}
                    className="p-2 rounded hover:bg-black/10 transition"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </ProjectLayout>
  );
}
