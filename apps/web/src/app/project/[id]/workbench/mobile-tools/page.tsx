'use client';

import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import ProjectLayout from '@/components/ProjectLayout';
import { FileText, Lightbulb, BookOpen, ChevronRight } from 'lucide-react';

export default function MobileToolsPage() {
  const router = useRouter();
  const params = useParams();
  const { user } = useAuth();
  const projectId = params.id as string;

  if (!user) {
    router.push('/login');
    return null;
  }

  const breadcrumbs = [
    { label: 'Workbench', href: `/project/${projectId}` },
    { label: 'Mobile Tools' },
  ];

  const tools = [
    {
      icon: FileText,
      label: 'Quick Draft',
      description: 'Capture ideas on the go with a distraction-free writing space',
      href: `/project/${projectId}/quick-draft`,
    },
    {
      icon: Lightbulb,
      label: 'Ideas',
      description: 'Jot down story ideas, character notes, and plot points',
      href: `/project/${projectId}/ideas`,
    },
    {
      icon: BookOpen,
      label: 'Reader Mode',
      description: 'Read your manuscript in a clean, focused view',
      href: `/project/${projectId}/reader`,
    },
  ];

  return (
    <ProjectLayout breadcrumbs={breadcrumbs} title="Mobile Tools">
      <div className="p-6 max-w-2xl mx-auto">
        <p className="mb-6" style={{ color: 'var(--color-text-secondary)' }}>
          These tools are optimized for mobile devices and quick capture workflows.
        </p>

        <div className="space-y-3">
          {tools.map((tool) => (
            <button
              key={tool.label}
              onClick={() => router.push(tool.href)}
              className="w-full p-4 rounded-xl border flex items-center justify-between transition hover:border-emerald-500/50"
              style={{
                backgroundColor: 'var(--color-card-background)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="flex items-center gap-4">
                <div
                  className="p-3 rounded-lg"
                  style={{ backgroundColor: 'var(--color-accent)', opacity: 0.1 }}
                >
                  <tool.icon size={24} style={{ color: 'var(--color-accent)' }} />
                </div>
                <div className="text-left">
                  <h3 className="font-medium" style={{ color: 'var(--color-text-primary)' }}>
                    {tool.label}
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                    {tool.description}
                  </p>
                </div>
              </div>
              <ChevronRight size={20} style={{ color: 'var(--color-text-muted)' }} />
            </button>
          ))}
        </div>
      </div>
    </ProjectLayout>
  );
}
