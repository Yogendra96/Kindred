import React from 'react';
import Link from 'next/link';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" style={{ marginBottom: '20px' }}>
      <ol
        style={{
          listStyle: 'none',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '8px',
          padding: 0,
          margin: 0,
          fontSize: '12.5px',
          color: 'rgba(255,255,255,0.58)',
        }}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              {idx > 0 && <span aria-hidden="true" style={{ opacity: 0.45 }}>/</span>}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  style={{ color: 'rgba(255,255,255,0.72)', fontWeight: 600 }}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  style={{ color: isLast ? '#38EF7D' : 'rgba(255,255,255,0.72)', fontWeight: isLast ? 700 : 600 }}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
