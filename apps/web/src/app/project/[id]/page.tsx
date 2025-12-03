'use client';

import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import ProjectLayout from '@/components/ProjectLayout';
import { 
  BookOpen, 
  Edit3, 
  Library, 
  Lightbulb, 
  FileText,
  ChevronRight,
  Users,
  MapPin,
  Calendar,
  Zap,
  Smartphone
} from 'lucide-react';

export default function ProjectPage() {
  const router = useRouter();
  const params = useParams();
  const { user } = useAuth();

  if (!user) {
    router.push('/login');
    return null;
  }

  const projectId = params.id as string;

  // Workbench tools
  const workbenchTools = [
    { icon: Edit3, label: 'Editor', description: 'Write and edit chapters', href: `/project/${projectId}/workbench/editor` },
    { icon: BookOpen, label: 'Chapters', description: 'Organize your chapters', href: `/project/${projectId}/workbench/chapters` },
    { icon: Library, label: 'References', description: 'Manage reference documents', href: `/project/${projectId}/workbench/references` },
    { icon: Smartphone, label: 'Mobile Tools', description: 'Quick Draft, Ideas, Reader', href: `/project/${projectId}/workbench/mobile-tools` },
  ];

  // World Builder tools
  const worldBuilderTools = [
    { icon: Users, label: 'Characters', description: 'Create character outlines', href: `/project/${projectId}/worldbuilder/characters` },
    { icon: MapPin, label: 'Locations', description: 'Build location profiles', href: `/project/${projectId}/worldbuilder/locations` },
    { icon: Calendar, label: 'Timeline', description: 'Visual timeline builder', href: `/project/${projectId}/worldbuilder/timeline` },
    { icon: Zap, label: 'Events', description: 'Create story events', href: `/project/${projectId}/worldbuilder/events` },
  ];

  return (
    <ProjectLayout title="Dashboard">
      <div className="p-6 max-w-5xl mx-auto">
        {/* Workbench Section */}
        <section className="mb-10">
          <h2
            className="text-lg font-semibold mb-4"
            style={{ color: 'var(--color-text-primary)' }}
          >
            Workbench
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {workbenchTools.map((tool) => (
              <button
                key={tool.label}
                onClick={() => router.push(tool.href)}
                className="p-5 rounded-xl border text-left transition hover:shadow-lg"
                style={{
                  backgroundColor: 'var(--color-card-background)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <div
                  className="inline-flex p-3 rounded-lg mb-3"
                  style={{ backgroundColor: 'var(--color-accent)', opacity: 0.1 }}
                >
                  <tool.icon size={24} style={{ color: 'var(--color-accent)' }} />
                </div>
                <h3 className="font-medium mb-1" style={{ color: 'var(--color-text-primary)' }}>
                  {tool.label}
                </h3>
                <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  {tool.description}
                </p>
              </button>
            ))}
          </div>
        </section>

        {/* World Builder Section */}
        <section className="mb-10">
          <h2
            className="text-lg font-semibold mb-4"
            style={{ color: 'var(--color-text-primary)' }}
          >
            World Builder
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {worldBuilderTools.map((tool) => (
              <button
                key={tool.label}
                onClick={() => router.push(tool.href)}
                className="p-5 rounded-xl border text-left transition hover:shadow-lg"
                style={{
                  backgroundColor: 'var(--color-card-background)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <div
                  className="inline-flex p-3 rounded-lg mb-3"
                  style={{ backgroundColor: 'var(--color-accent)', opacity: 0.1 }}
                >
                  <tool.icon size={24} style={{ color: 'var(--color-accent)' }} />
                </div>
                <h3 className="font-medium mb-1" style={{ color: 'var(--color-text-primary)' }}>
                  {tool.label}
                </h3>
                <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  {tool.description}
                </p>
              </button>
            ))}
          </div>
        </section>

        {/* Recent Activity */}
        <section>
          <h2
            className="text-lg font-semibold mb-4"
            style={{ color: 'var(--color-text-primary)' }}
          >
            Recent Activity
          </h2>
          <div
            className="rounded-xl border p-6"
            style={{
              backgroundColor: 'var(--color-card-background)',
              borderColor: 'var(--color-border)',
            }}
          >
            <p className="text-center py-8" style={{ color: 'var(--color-text-muted)' }}>
              No recent activity yet. Start writing to see your progress here.
            </p>
          </div>
        </section>
      </div>
    </ProjectLayout>
  );
}
