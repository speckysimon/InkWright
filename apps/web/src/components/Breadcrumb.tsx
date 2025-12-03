'use client';

import { useRouter } from 'next/navigation';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  const router = useRouter();

  return (
    <nav className="flex items-center gap-2 text-sm" aria-label="Breadcrumb">
      <button
        onClick={() => router.push('/dashboard')}
        className="flex items-center gap-1 hover:opacity-80 transition"
        style={{ color: 'var(--color-text-muted)' }}
      >
        <Home size={14} />
      </button>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <div key={index} className="flex items-center gap-2">
            <ChevronRight size={14} style={{ color: 'var(--color-text-muted)' }} />
            {item.href && !isLast ? (
              <button
                onClick={() => router.push(item.href!)}
                className="hover:opacity-80 transition"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                {item.label}
              </button>
            ) : (
              <span
                style={{
                  color: isLast ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                  fontWeight: isLast ? 500 : 400,
                }}
              >
                {item.label}
              </span>
            )}
          </div>
        );
      })}
    </nav>
  );
}
