'use client';

import React, { useMemo, useState } from 'react';
import { Globe, ShieldCheck, ShareNetwork, Check, UsersThree } from '@phosphor-icons/react';

type BuddyIntent = 'all' | 'meal' | 'tour' | 'grocery';

interface LocalHost {
  id: string;
  name: string;
  city: string;
  country: string;
  languages: string;
  intent: Exclude<BuddyIntent, 'all'>;
  verified: boolean;
  womenNonBinary: boolean;
  note: string;
}

const LOCAL_HOSTS: LocalHost[] = [
  { id: 'h1', name: 'Mei Lin', city: 'Shanghai', country: 'China', languages: 'EN · Mandarin', intent: 'tour', verified: true, womenNonBinary: true, note: 'Happy to walk you through Jing’an Temple vegan noodle spots & help read sauce labels.' },
  { id: 'h2', name: 'Kenji Sato', city: 'Tokyo', country: 'Japan', languages: 'EN · Japanese', intent: 'meal', verified: true, womenNonBinary: false, note: 'Casual shojin ryori lunch or konbini snack check in Shibuya.' },
  { id: 'h3', name: 'Ananya Rao', city: 'Bengaluru', country: 'India', languages: 'EN · Hindi · Kannada', intent: 'grocery', verified: true, womenNonBinary: true, note: 'New-vegan grocery buddy runs in Indiranagar + favorite dairy-free cafes.' },
  { id: 'h4', name: 'Sofia Rossi', city: 'Milan', country: 'Italy', languages: 'EN · Italian', intent: 'meal', verified: true, womenNonBinary: true, note: 'Weekend plant-based trattoria dinner & aperitivo meetups in public venues.' },
  { id: 'h5', name: 'Lucas Meyer', city: 'Berlin', country: 'Germany', languages: 'EN · German', intent: 'tour', verified: true, womenNonBinary: false, note: 'Friedrichshain bakery crawl and ethical zero-waste shop tour.' },
];

export function TravelBuddyPanel() {
  const [destination, setDestination] = useState('');
  const [travelDates, setTravelDates] = useState('');
  const [intent, setIntent] = useState<BuddyIntent>('all');
  const [womenNbOnly, setWomenNbOnly] = useState(false);
  const [copiedPlan, setCopiedPlan] = useState(false);

  const hosts = useMemo(() => {
    const q = destination.trim().toLowerCase();
    return LOCAL_HOSTS.filter(h => {
      if (intent !== 'all' && h.intent !== intent) return false;
      if (womenNbOnly && !h.womenNonBinary) return false;
      if (!q) return true;
      return `${h.city} ${h.country} ${h.name} ${h.note}`.toLowerCase().includes(q);
    });
  }, [destination, intent, womenNbOnly]);

  const handleSharePlan = async () => {
    const label = destination.trim() || 'my upcoming trip';
    const text = `Checking in on Kindred Travel Buddy: planning a public vegan meetup in ${label}${travelDates ? ` (${travelDates})` : ''}.`;
    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({ title: 'Kindred Safe Meetup Plan', text });
        return;
      }
      await navigator.clipboard.writeText(text);
      setCopiedPlan(true);
      setTimeout(() => setCopiedPlan(false), 1800);
    } catch {
      // Ignored if cancelled or unsupported.
    }
  };

  return (
    <div className="glass-card" style={{ padding: '26px', marginBottom: '36px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '18px' }}>
        <div>
          <span style={{ fontSize: '10.5px', fontWeight: 800, color: '#38EF7D', letterSpacing: '0.08em', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
            <Globe size={14} weight="duotone" />
            DESTINATION MODE · STRICTLY PLATONIC
          </span>
          <h2 style={{ fontSize: '21px', fontWeight: 800, marginTop: '4px' }}>
            Travel Buddy &amp; Local Meal Hosts
          </h2>
          <p style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.65)', marginTop: '3px', maxWidth: '620px' }}>
            Meet verified local vegans before you land — share a meal, decode menus, or do a first grocery run together in public venues.
          </p>
        </div>

        <button
          type="button"
          className="ui-chip"
          onClick={handleSharePlan}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: copiedPlan ? '#38EF7D' : '#fff' }}
        >
          {copiedPlan ? <Check size={14} weight="bold" /> : <ShareNetwork size={14} weight="bold" />}
          <span>{copiedPlan ? 'Safety plan copied' : 'Share meetup plan'}</span>
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))', gap: '12px', marginBottom: '14px' }}>
        <input
          type="text"
          value={destination}
          onChange={e => setDestination(e.target.value)}
          placeholder="Destination city (e.g. Shanghai, Tokyo)..."
          aria-label="Destination city"
          className="ui-input"
        />
        <input
          type="text"
          value={travelDates}
          onChange={e => setTravelDates(e.target.value)}
          placeholder="Dates (e.g. Jun 10–20)"
          aria-label="Travel dates"
          className="ui-input"
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '18px' }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {(
            [
              { id: 'all', label: 'All Intents' },
              { id: 'meal', label: 'Share a Meal' },
              { id: 'tour', label: 'Food Tour' },
              { id: 'grocery', label: 'Grocery Buddy' },
            ] as Array<{ id: BuddyIntent; label: string }>
          ).map(opt => (
            <button
              key={opt.id}
              type="button"
              className={`ui-chip${intent === opt.id ? ' ui-chip-active' : ''}`}
              aria-pressed={intent === opt.id}
              onClick={() => setIntent(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          className={`ui-chip${womenNbOnly ? ' ui-chip-active' : ''}`}
          aria-pressed={womenNbOnly}
          onClick={() => setWomenNbOnly(prev => !prev)}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
        >
          <UsersThree size={14} weight="duotone" />
          <span>Women &amp; Non-Binary Only</span>
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(270px, 100%), 1fr))', gap: '14px' }}>
        {hosts.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '20px', color: 'rgba(255,255,255,0.6)' }}>
            No local hosts match that filter yet. Try clearing the city or intent filter.
          </div>
        ) : (
          hosts.map(host => (
            <div key={host.id} style={{ background: 'rgba(8,12,16,0.45)', border: '1px solid rgba(255,255,255,0.09)', borderRadius: '16px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                <strong style={{ fontSize: '15.5px' }}>{host.name}</strong>
                {host.verified && (
                  <span style={{ fontSize: '10.5px', fontWeight: 800, color: '#38EF7D', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <ShieldCheck size={13} weight="fill" />
                    Verified Host
                  </span>
                )}
              </div>
              <div style={{ fontSize: '12px', color: '#00B4DB', fontWeight: 600 }}>
                {host.city}, {host.country} · {host.languages}
              </div>
              <p style={{ fontSize: '12.5px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.45, flex: 1 }}>{host.note}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px' }}>
                <span style={{ fontSize: '11px', color: '#FF6B8B', fontWeight: 700, textTransform: 'uppercase' }}>
                  {host.intent === 'meal' ? 'Share a Meal' : host.intent === 'tour' ? 'Food Tour' : 'Grocery Buddy'}
                </span>
                <a href="kindred://meet" style={{ fontSize: '12px', fontWeight: 800, color: '#38EF7D' }}>
                  Connect →
                </a>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
