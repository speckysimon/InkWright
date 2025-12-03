'use client';

import { ReactNode, useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Breadcrumb, { BreadcrumbItem } from './Breadcrumb';
import { Menu } from 'lucide-react';

interface ProjectLayoutProps {
  children: ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  title?: string;
  headerActions?: ReactNode;
}

export default function ProjectLayout({
  children,
  breadcrumbs,
  title,
  headerActions,
}: ProjectLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: 'var(--color-background)' }}>
      {/* Sidebar - hidden on mobile, shown via overlay when menu open */}
      <Sidebar mobileOpen={mobileMenuOpen} onMobileClose={() => setMobileMenuOpen(false)} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header with Breadcrumb */}
        <header
          className="sticky top-0 z-30 px-4 md:px-6 py-4 border-b"
          style={{
            backgroundColor: 'var(--color-card-background)',
            borderColor: 'var(--color-border)',
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* Mobile hamburger menu */}
              {isMobile && (
                <button
                  onClick={() => setMobileMenuOpen(true)}
                  className="p-2 -ml-2 rounded-lg transition hover:bg-black/10"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  <Menu size={24} />
                </button>
              )}
              <div className="space-y-1">
                {breadcrumbs && <Breadcrumb items={breadcrumbs} />}
                {title && (
                  <h1
                    className="text-xl font-bold"
                    style={{ color: 'var(--color-text-primary)' }}
                  >
                    {title}
                  </h1>
                )}
              </div>
            </div>
            {headerActions && <div className="flex items-center gap-3">{headerActions}</div>}
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
