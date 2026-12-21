'use client';

import React, { useMemo, useState } from 'react';
import { useQueryState } from 'nuqs';
import { useSavedItems } from '../lib/useSavedItems';
import { BookmarkButton } from './BookmarkButton';

export interface JobItem {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  category: string;
  description: string;
  datePosted: string;
}

const CATEGORIES = [
  'All',
  'Food Science & Alt-Protein',
  'Animal Advocacy & Sanctuaries',
  'Biomaterials & Fashion',
];

export function JobsExplorer({ jobs }: { jobs: JobItem[] }) {
  const [query, setQuery] = useQueryState('q', { defaultValue: '' });
  const [category, setCategory] = useQueryState('category', { defaultValue: 'All' });
  const [savedOnly, setSavedOnly] = useState(false);
  const { count: savedCount, isSaved, toggle: toggleSaved } = useSavedItems('kindred-saved-jobs');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter(job => {
      if (savedOnly && !isSaved(job.id)) return false;
      const catMatch = category === 'All' || job.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.description.toLowerCase().includes(q)
      );
    });
  }, [jobs, query, category, savedOnly, isSaved]);

  return (
    <div>
      {/* Responsive Search + Category Filter Bar */}
      <div
        className="glass-card"
        style={{
          padding: '18px 20px',
          marginBottom: '22px',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
        }}
      >
        <input
          type="search"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search roles, sanctuaries, Remote..."
          aria-label="Search cruelty-free jobs"
          style={{
            width: '100%',
            padding: '11px 14px',
            borderRadius: '12px',
            background: 'rgba(8, 12, 16, 0.55)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            color: '#FFFFFF',
            fontSize: '14px',
            outline: 'none',
          }}
        />
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
          {CATEGORIES.map(cat => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`ui-chip${active ? ' ui-chip-active' : ''}`}
              >
                {cat}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setSavedOnly(prev => !prev)}
            aria-pressed={savedOnly}
            className={`ui-chip${savedOnly ? ' ui-chip-active' : ''}`}
          >
            Saved ({savedCount})
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="glass-card" style={{ padding: '32px', textAlign: 'center', color: 'rgba(255,255,255,0.65)' }}>
          No matching roles found.{' '}
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All');
            }}
            style={{
              background: 'none',
              border: 'none',
              color: '#38EF7D',
              fontWeight: 700,
              cursor: 'pointer',
              textDecoration: 'underline',
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {filtered.map(job => (
            <div
              key={job.id}
              className="glass-card"
              style={{
                padding: '24px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '16px',
              }}
            >
              <div style={{ flex: '1', minWidth: 'min(260px, 100%)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
                  <span style={{ color: '#38EF7D', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase' }}>
                    {job.company}
                  </span>
                  <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px' }}>•</span>
                  <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '12px' }}>{job.location}</span>
                </div>
                <h2 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '8px', color: '#fff' }}>
                  {job.title}
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', marginBottom: '12px', maxWidth: '640px' }}>
                  {job.description}
                </p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <span style={{ background: 'rgba(255,255,255,0.08)', padding: '4px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: 600 }}>
                    {job.salary}
                  </span>
                  <span style={{ background: 'rgba(255,255,255,0.08)', padding: '4px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: 600 }}>
                    {job.type}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <BookmarkButton
                  saved={isSaved(job.id)}
                  label={job.title}
                  onToggle={() => toggleSaved(job.id)}
                />
                <a
                  href="kindred://jobs"
                  style={{
                    background: '#38EF7D',
                    color: '#0A0F1D',
                    padding: '12px 24px',
                    borderRadius: '12px',
                    fontWeight: 800,
                    fontSize: '14px',
                    display: 'inline-block',
                  }}
                >
                  1-Click Apply →
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
