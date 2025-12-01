'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { 
  BookOpen, 
  Edit3, 
  Library, 
  Globe, 
  Lightbulb, 
  FileText,
  Menu,
  X,
  ChevronRight
} from 'lucide-react';

export default function ProjectPage() {
  const router = useRouter();
  const params = useParams();
  const { user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (!user) {
    router.push('/login');
    return null;
  }

  const projectId = params.id as string;

  // Mobile-first navigation items
  const mobileItems = [
    { icon: FileText, label: 'Quick Draft', href: `/project/${projectId}/quick-draft`, primary: true },
    { icon: Lightbulb, label: 'Ideas', href: `/project/${projectId}/ideas`, primary: true },
    { icon: BookOpen, label: 'Reader Mode', href: `/project/${projectId}/reader`, primary: true },
  ];

  const desktopItems = [
    { icon: Edit3, label: 'Editor', href: `/project/${projectId}/editor` },
    { icon: BookOpen, label: 'Chapters', href: `/project/${projectId}/chapters` },
    { icon: Library, label: 'References', href: `/project/${projectId}/references` },
    { icon: Globe, label: 'World Builder', href: `/project/${projectId}/world-builder` },
  ];

  return (
    <div className="min-h-screen bg-[#090b10]">
      {/* Mobile Header */}
      <header className="bg-[#121623] border-b border-[#232a40] sticky top-0 z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => router.push('/dashboard')}
            className="text-[#c1c6d4] hover:text-[#f4f6fb]"
          >
            ← Back
          </button>
          <h1 className="text-lg font-bold text-[#f4f6fb]">Workbench</h1>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-[#c1c6d4] hover:text-[#f4f6fb] md:hidden"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && isMobile && (
        <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setMobileMenuOpen(false)}>
          <div 
            className="absolute right-0 top-[57px] bottom-0 w-64 bg-[#121623] border-l border-[#232a40] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="space-y-2">
              {desktopItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => {
                    router.push(item.href);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 text-[#c1c6d4] hover:text-[#f4f6fb] hover:bg-[#1b2134] rounded-lg transition"
                >
                  <item.icon size={20} />
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Mobile-First Section */}
        {isMobile && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-[#f4f6fb] mb-4">Quick Access</h2>
            <div className="space-y-3">
              {mobileItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => router.push(item.href)}
                  className="w-full flex items-center justify-between p-4 bg-[#121623] border border-[#232a40] rounded-xl hover:border-emerald-500/50 transition"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-emerald-500/10 rounded-lg">
                      <item.icon size={24} className="text-emerald-500" />
                    </div>
                    <span className="text-[#f4f6fb] font-medium">{item.label}</span>
                  </div>
                  <ChevronRight size={20} className="text-[#959bb0]" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Desktop Workbench */}
        <div className="hidden md:block">
          <h2 className="text-2xl font-bold text-[#f4f6fb] mb-6">Workbench</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {desktopItems.map((item) => (
              <button
                key={item.label}
                onClick={() => router.push(item.href)}
                className="p-6 bg-[#121623] border border-[#232a40] rounded-xl hover:border-emerald-500/50 hover:shadow-lg transition text-center"
              >
                <div className="inline-flex p-3 bg-emerald-500/10 rounded-lg mb-3">
                  <item.icon size={28} className="text-emerald-500" />
                </div>
                <h3 className="text-[#f4f6fb] font-medium">{item.label}</h3>
              </button>
            ))}
          </div>

          {/* Mobile Tools on Desktop */}
          <h3 className="text-xl font-bold text-[#f4f6fb] mb-4">Mobile Tools</h3>
          <div className="grid grid-cols-3 gap-4">
            {mobileItems.map((item) => (
              <button
                key={item.label}
                onClick={() => router.push(item.href)}
                className="p-6 bg-[#121623] border border-[#232a40] rounded-xl hover:border-emerald-500/50 hover:shadow-lg transition text-center"
              >
                <div className="inline-flex p-3 bg-emerald-500/10 rounded-lg mb-3">
                  <item.icon size={28} className="text-emerald-500" />
                </div>
                <h3 className="text-[#f4f6fb] font-medium">{item.label}</h3>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-8">
          <h3 className="text-xl font-bold text-[#f4f6fb] mb-4">Recent Activity</h3>
          <div className="bg-[#121623] border border-[#232a40] rounded-xl p-6">
            <p className="text-[#959bb0] text-center py-8">
              No recent activity yet. Start writing to see your progress here.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
