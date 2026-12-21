import type { Metadata } from 'next';
import React from 'react';
import { TravelBuddyPanel } from '../../components/TravelBuddyPanel';

export const metadata: Metadata = {
  title: 'Vegan Dating & Meetups — Kindred',
  description:
    'Connect with plant-based friends, sanctuary volunteers, and local zero-waste supper clubs.',
};

const MEETUPS = [
  {
    title: 'Catskill Sanctuary Volunteer Day',
    location: 'Saugerties, NY · Saturday 10:00 AM',
    spots: '14 going',
    tag: 'SANCTUARY',
    desc: 'Morning barn care, rescued calf feeding, and a community plant-based picnic.',
  },
  {
    title: 'Mission District Vegan Supper Club',
    location: 'San Francisco, CA · Friday 7:30 PM',
    spots: '22 going',
    tag: 'SOCIAL',
    desc: 'Zero-waste 5-course fermented plant-based tasting with local climate founders.',
  },
  {
    title: 'Peepal Farm Recovery Walk & Chai',
    location: 'Dharamsala, India · Sunday 4:00 PM',
    spots: '18 going',
    tag: 'COMMUNITY',
    desc: 'Meet fellow rescuers, socialize recovering street dogs, and share vegan chai.',
  },
  {
    title: 'London Plant-Based Founders Mixer',
    location: 'Shoreditch, UK · Thursday 6:30 PM',
    spots: '31 going',
    tag: 'CAREERS',
    desc: 'Casual evening for ethical food, biomaterial, and climate-tech builders.',
  },
];

export default function VeganMeetPage() {
  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '44px 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: '44px' }}>
        <span
          style={{
            background: 'rgba(255, 107, 139, 0.14)',
            color: '#FF6B8B',
            fontSize: '11px',
            fontWeight: 800,
            letterSpacing: '0.08em',
            padding: '5px 12px',
            borderRadius: '12px',
            border: '1px solid rgba(255, 107, 139, 0.35)',
          }}
        >
          COMMUNITY &amp; COMPASSIONATE DATING
        </span>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.9rem)', fontWeight: 800, marginTop: '16px', marginBottom: '12px', letterSpacing: '-0.03em' }}>
          Vegan Dating &amp; Meetups
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.68)', fontSize: '16.5px', maxWidth: '660px', margin: '0 auto' }}>
          Meet mission-aligned friends, sanctuary volunteers, and plant-based partners through verified local events.
        </p>
      </div>

      <TravelBuddyPanel />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(360px, 100%), 1fr))',
          gap: '18px',
          marginBottom: '36px',
        }}
      >
        {MEETUPS.map(m => (
          <div key={m.title} className="glass-card" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <span style={{ fontSize: '10px', fontWeight: 800, color: '#FF6B8B', letterSpacing: '0.08em' }}>
                {m.tag}
              </span>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#38EF7D' }}>{m.spots}</span>
            </div>
            <h2 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '6px' }}>{m.title}</h2>
            <div style={{ fontSize: '12.5px', color: 'rgba(255,255,255,0.55)', marginBottom: '10px' }}>{m.location}</div>
            <p style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.68)', lineHeight: 1.55 }}>{m.desc}</p>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center' }}>
        <a
          href="kindred://home"
          style={{
            display: 'inline-block',
            background: '#FF6B8B',
            color: '#0A0F1D',
            padding: '13px 26px',
            borderRadius: '14px',
            fontWeight: 800,
            fontSize: '14px',
          }}
        >
          RSVP &amp; Match in Kindred App
        </a>
      </div>
    </div>
  );
}
