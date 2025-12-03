'use client';

import { useRouter, usePathname, useParams } from 'next/navigation';
import {
  LayoutDashboard,
  Edit3,
  BookOpen,
  Library,
  Smartphone,
  Users,
  MapPin,
  Calendar,
  Zap,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
} from 'lucide-react';
import { useState, useEffect } from 'react';

interface NavItem {
  icon: React.ElementType;
  label: string;
  href: string;
  mobileOnly?: boolean;
}

interface NavSection {
  heading: string;
  items: NavItem[];
  mobileOnly?: boolean;
}

interface SidebarProps {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export default function Sidebar({ mobileOpen, onMobileClose }: SidebarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const projectId = params.id as string;
  const [collapsed, setCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Mobile shows only Mobile Tools section
  const mobileSection: NavSection = {
    heading: 'Mobile Tools',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard', href: `/project/${projectId}` },
      { icon: Smartphone, label: 'Mobile Tools', href: `/project/${projectId}/workbench/mobile-tools` },
    ],
  };

  // Desktop shows full navigation
  const desktopSections: NavSection[] = [
    {
      heading: 'Workbench',
      items: [
        { icon: LayoutDashboard, label: 'Dashboard', href: `/project/${projectId}` },
        { icon: Edit3, label: 'Editor', href: `/project/${projectId}/workbench/editor` },
        { icon: BookOpen, label: 'Chapters', href: `/project/${projectId}/workbench/chapters` },
        { icon: Library, label: 'References', href: `/project/${projectId}/workbench/references` },
        { icon: Smartphone, label: 'Mobile Tools', href: `/project/${projectId}/workbench/mobile-tools` },
      ],
    },
    {
      heading: 'World Builder',
      items: [
        { icon: Users, label: 'Character Outlines', href: `/project/${projectId}/worldbuilder/characters` },
        { icon: MapPin, label: 'Location Outlines', href: `/project/${projectId}/worldbuilder/locations` },
        { icon: Calendar, label: 'Timeline Builder', href: `/project/${projectId}/worldbuilder/timeline` },
        { icon: Zap, label: 'Event Builder', href: `/project/${projectId}/worldbuilder/events` },
      ],
    },
  ];

  const sections = isMobile ? [mobileSection] : desktopSections;

  const isActive = (href: string) => {
    if (href === `/project/${projectId}`) {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  // On mobile, hide sidebar unless mobileOpen is true
  if (isMobile && !mobileOpen) {
    return null;
  }

  const handleNavClick = (href: string) => {
    router.push(href);
    if (isMobile && onMobileClose) {
      onMobileClose();
    }
  };

  return (
    <>
      {/* Mobile overlay backdrop */}
      {isMobile && mobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40"
          onClick={onMobileClose}
        />
      )}
      
      <aside
        className={`${isMobile ? 'fixed left-0 top-0 z-50' : 'sticky top-0'} h-screen flex flex-col border-r transition-all duration-300 ${
          collapsed && !isMobile ? 'w-16' : 'w-64'
        }`}
        style={{
          backgroundColor: 'var(--color-card-background)',
          borderColor: 'var(--color-border)',
        }}
      >
        {/* Logo / Brand */}
        <div
          className="flex items-center justify-between px-4 py-4 border-b"
          style={{ borderColor: 'var(--color-border)' }}
        >
          {(!collapsed || isMobile) && (
            <h1 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>
              InkWright
            </h1>
          )}
          {isMobile ? (
            <button
              onClick={onMobileClose}
              className="p-1 rounded hover:bg-black/10 transition"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              <X size={20} />
            </button>
          ) : (
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-1 rounded hover:bg-black/10 transition"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
            </button>
          )}
        </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4">
        {sections.map((section) => (
          <div key={section.heading} className="mb-6">
            {!collapsed && (
              <h2
                className="px-4 mb-2 text-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--color-text-muted)' }}
              >
                {section.heading}
              </h2>
            )}
            <ul className="space-y-1 px-2">
              {section.items.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <button
                      onClick={() => handleNavClick(item.href)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition ${
                        active ? 'font-medium' : ''
                      }`}
                      style={{
                        backgroundColor: active ? 'var(--color-accent)' : 'transparent',
                        color: active ? 'white' : 'var(--color-text-secondary)',
                      }}
                      title={collapsed ? item.label : undefined}
                    >
                      <item.icon size={20} />
                      {!collapsed && <span>{item.label}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Back to Projects */}
      <div className="p-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
        <button
          onClick={() => router.push('/dashboard')}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg transition hover:bg-black/10"
          style={{ color: 'var(--color-text-secondary)' }}
          title={collapsed ? 'All Projects' : undefined}
        >
          <ChevronLeft size={20} />
          {!collapsed && <span>All Projects</span>}
        </button>
      </div>
      </aside>
    </>
  );
}
