import React from 'react';
import Link from 'next/link';
import { MotionReveal } from '../components/MotionPrimitives';
import {
  BriefcaseIcon,
  StorefrontIcon,
  HouseIcon,
  PawIcon,
  GlobeIcon,
  QrCardIcon,
  BroadcastIcon,
  ShieldCheckIcon,
  ArrowUpRightIcon,
  LeafEmblemIcon,
} from '../components/KindredIcons';

const PILLARS = [
  {
    Icon: PawIcon,
    badge: 'SPONSOR BILLS',
    title: 'Animal Rescue Micro-Sponsorship',
    desc: 'Sponsor verified sanctuary veterinary invoices, formula, and urgent medical care from $5 with direct Stripe transparency.',
    href: '/rescues',
    cta: 'View Open Cases',
    color: '#FF6B8B',
    tint: 'rgba(255, 107, 139, 0.14)',
  },
  {
    Icon: ShieldCheckIcon,
    badge: 'ASSURANCE POOL',
    title: 'Sanctuary Assurance Ledger',
    desc: 'Audited mutual reserves supporting emergency animal surgeries across partner sanctuaries with public on-chain proof hashes.',
    href: '/assurance',
    cta: 'Inspect Ledger',
    color: '#38EF7D',
    tint: 'rgba(56, 239, 125, 0.14)',
  },
  {
    Icon: QrCardIcon,
    badge: 'ZERO-WASTE HUB',
    title: 'Kindred Ethical Bio Card',
    desc: 'A climate-positive alternative to Linktree with live CO2 saved metrics, on-screen QR exchange, and 1-tap Apple/Google Contacts.',
    href: '/card',
    cta: 'Explore Bio Cards',
    color: '#38EF7D',
    tint: 'rgba(17, 153, 142, 0.18)',
  },
  {
    Icon: BroadcastIcon,
    badge: '350M PRIVACY',
    title: 'Crossed Paths Beacon',
    desc: 'Discover mission-aligned advocates nearby using 350m geohash fuzzing and Ghost Mode privacy — zero raw GPS history.',
    href: '/beacon',
    cta: 'Explore Privacy Shield',
    color: '#00B4DB',
    tint: 'rgba(0, 180, 219, 0.16)',
  },
  {
    Icon: BriefcaseIcon,
    badge: 'CAREERS',
    title: 'Cruelty-Free Career Board',
    desc: 'High-impact climate tech, plant-based food science, and sanctuary operations roles indexed with structured job schemas.',
    href: '/jobs',
    cta: 'Browse Open Roles',
    color: '#38EF7D',
    tint: 'rgba(56, 239, 125, 0.12)',
  },
  {
    Icon: StorefrontIcon,
    badge: 'ETHICAL COMMERCE',
    title: 'Veggregator Marketplace',
    desc: 'Compare vetted 100% cruelty-free nutrition, clean skincare, and biomaterials across transparent sustainability ratings.',
    href: '/veggregator',
    cta: 'Compare Catalog',
    color: '#F2C94C',
    tint: 'rgba(242, 201, 76, 0.14)',
  },
  {
    Icon: HouseIcon,
    badge: 'HOSPITALITY',
    title: 'Vegan Stays & Farmstays',
    desc: 'Book cruelty-free ecolodges, sanctuary farmstays, and plant-based retreats verified by local ethical hosts.',
    href: '/stays',
    cta: 'Explore Stays',
    color: '#A78BFA',
    tint: 'rgba(167, 139, 250, 0.15)',
  },
  {
    Icon: GlobeIcon,
    badge: 'WORLD GUIDES',
    title: 'Vegan World Travel',
    desc: 'Essential plant-based neighborhoods, zero-waste dining indexes, and cultural ordering cards across flagship vegan cities.',
    href: '/travel',
    cta: 'View Guides',
    color: '#38BDF8',
    tint: 'rgba(56, 189, 248, 0.14)',
  },
];

const ESG_METRICS = [
  { key: 'E', label: 'Environmental', val: 88, gradient: 'linear-gradient(90deg, #11998E, #38EF7D)' },
  { key: 'S', label: 'Social & Sanctuary', val: 92, gradient: 'linear-gradient(90deg, #0083B0, #00B4DB)' },
  { key: 'G', label: 'Governance & Audit', val: 84, gradient: 'linear-gradient(90deg, #7F5AF0, #38BDF8)' },
];

export default function HomePage() {
  return (
    <>
      <style>{homeCss}</style>

      <div className="home-wrap">
        {/* Split Spatial Hero matching Mobile HomeScreen */}
        <MotionReveal>
          <section className="hero-split">
          <div className="hero-copy">
            <div className="hero-status-pill">
              <span className="pulse-dot" />
              <span>SPATIAL ECOSYSTEM · WEB &amp; MOBILE SYNC</span>
            </div>

            <h1 className="hero-title">
              Track Every Footprint.
              <br />
              <span className="hero-gradient-text">Spare Every Life.</span>
            </h1>

            <p className="hero-subtitle">
              Kindred unites personal carbon intelligence, cruelty-free commerce, privacy-first community discovery, and verified animal sanctuary rescues inside one cohesive spatial platform.
            </p>

            <div className="hero-actions">
              <Link href="/rescues" className="btn-primary">
                <PawIcon size={17} />
                <span>Sponsor Sanctuary Bills</span>
              </Link>
              <Link href="/card" className="btn-secondary">
                <QrCardIcon size={17} />
                <span>Create Ethical Bio Card</span>
              </Link>
            </div>

            <div className="hero-trust-row">
              <span className="trust-pill"><strong>42K+</strong> Meals Funded</span>
              <span className="trust-pill"><strong>350m</strong> Geohash Shield</span>
              <span className="trust-pill"><strong>GDPR &amp; DPDP</strong> Compliant</span>
            </div>
          </div>

          {/* Right: Interactive-Style Mobile Spatial Dashboard Preview */}
          <div className="hero-preview-col">
            <div className="glass-card app-frame">
              <div className="app-frame-top">
                <div>
                  <div className="app-frame-eyebrow">LIVE KINDRED DASHBOARD</div>
                  <div className="app-frame-heading">Spatial Carbon Twin</div>
                </div>
                <div className="grade-badge" aria-label="ESG Grade A">A</div>
              </div>

              {/* SVG Ring Gauge matching HomeScreen.tsx */}
              <div className="gauge-panel">
                <div className="gauge-ring-wrap">
                  <svg viewBox="0 0 120 120" className="gauge-svg">
                    <defs>
                      <linearGradient id="webRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#38EF7D" />
                        <stop offset="100%" stopColor="#11998E" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="60"
                      cy="60"
                      r="48"
                      fill="none"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="9"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="48"
                      fill="none"
                      stroke="url(#webRingGrad)"
                      strokeWidth="9"
                      strokeLinecap="round"
                      strokeDasharray="301.6"
                      strokeDashoffset="217"
                      transform="rotate(-90 60 60)"
                    />
                  </svg>
                  <div className="gauge-center">
                    <span className="gauge-value">4.2</span>
                    <span className="gauge-unit">kg CO₂</span>
                  </div>
                </div>

                <div className="gauge-meta">
                  <div className="on-track-pill">
                    <LeafEmblemIcon size={13} />
                    <span>On Track · -58% today</span>
                  </div>
                  <p className="gauge-caption">
                    Daily ceiling: 10.0 kg CO₂e. Plant-based meals and zero-emission transit synced.
                  </p>
                </div>
              </div>

              {/* ESG Bars matching HomeScreen.tsx */}
              <div className="esg-panel">
                <div className="esg-panel-head">
                  <span>Your ESG Rating</span>
                  <span className="esg-total">88 / 100</span>
                </div>
                {ESG_METRICS.map(item => (
                  <div key={item.key} className="esg-bar-row">
                    <span className="esg-letter">{item.key}</span>
                    <div className="esg-track">
                      <div
                        className="esg-fill"
                        style={{ width: `${item.val}%`, background: item.gradient }}
                      />
                    </div>
                    <span className="esg-num">{item.val}</span>
                  </div>
                ))}
              </div>

              {/* Mini Quick Chips linking directly to live modules */}
              <div className="preview-chips">
                <Link href="/rescues" className="preview-chip preview-chip-rescue">
                  <PawIcon size={14} />
                  <span>Barnaby · $8.50 Formula</span>
                </Link>
                <Link href="/beacon" className="preview-chip preview-chip-beacon">
                  <BroadcastIcon size={14} />
                  <span>Beacon Shield Active</span>
                </Link>
              </div>
            </div>
          </div>
          </section>
        </MotionReveal>

        {/* Spatial Bento Pillars */}
        <MotionReveal delay={0.08}>
          <section className="section-block">
          <div className="section-head">
            <span className="section-eyebrow">ECOSYSTEM MODULES</span>
            <h2 className="section-title">Designed with the mobile spatial core</h2>
            <p className="section-sub">
              Explore live sanctuary sponsorship, encrypted proximity discovery, vegan commerce, and tree-free identity cards from any browser or launch straight into the native app.
            </p>
          </div>

          <div className="pillars-grid">
            {PILLARS.map(pillar => {
              const Icon = pillar.Icon;
              return (
                <Link key={pillar.href} href={pillar.href} className="glass-card pillar-card">
                  <div className="pillar-top">
                    <div
                      className="pillar-icon-wrap"
                      style={{
                        backgroundColor: pillar.tint,
                        color: pillar.color,
                        borderColor: `${pillar.color}33`,
                      }}
                    >
                      <Icon size={20} />
                    </div>
                    <span className="pillar-badge" style={{ color: pillar.color }}>
                      {pillar.badge}
                    </span>
                  </div>

                  <h3>{pillar.title}</h3>
                  <p>{pillar.desc}</p>

                  <div className="pillar-footer" style={{ color: pillar.color }}>
                    <span>{pillar.cta}</span>
                    <ArrowUpRightIcon size={16} />
                  </div>
                </Link>
              );
            })}
            </div>
          </section>
        </MotionReveal>

        {/* Mobile App Sync CTA Banner */}
        <section id="mobile-app" className="glass-card cta-banner">
          <div className="cta-copy">
            <div className="cta-pill">
              <LeafEmblemIcon size={14} />
              <span>iOS &amp; ANDROID · DARK SPATIAL EXPERIENCE</span>
            </div>
            <h2>Take Kindred in your pocket</h2>
            <p>
              Scan products with Reality Lens AI, swipe verified emergency sanctuary bills with Apple/Google Pay, and exchange tree-free QR business cards in person.
            </p>
          </div>
          <div className="cta-buttons">
            <a href="kindred://home" className="btn-primary">
              Launch Mobile App
            </a>
            <a href="mailto:hello@kindred.earth?subject=Kindred%20Mobile%20Beta%20Access" className="btn-secondary">
              Request iOS / Android Beta
            </a>
          </div>
        </section>
      </div>
    </>
  );
}

const homeCss = `
  .home-wrap {
    max-width: 1240px;
    margin: 0 auto;
    padding: 44px 24px 24px;
  }

  .hero-split {
    display: grid;
    grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
    gap: 44px;
    align-items: center;
    padding: 18px 0 64px;
  }

  .hero-status-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 14px;
    border-radius: 999px;
    background: rgba(56, 239, 125, 0.1);
    border: 1px solid rgba(56, 239, 125, 0.28);
    color: #38EF7D;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.08em;
    margin-bottom: 22px;
  }
  .pulse-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #38EF7D;
    box-shadow: 0 0 10px #38EF7D;
  }

  .hero-title {
    font-size: clamp(2.4rem, 4.6vw, 3.85rem);
    font-weight: 800;
    letter-spacing: -0.04em;
    line-height: 1.07;
    margin-bottom: 20px;
  }
  .hero-gradient-text {
    background: linear-gradient(135deg, #38EF7D 0%, #11998E 45%, #00B4DB 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .hero-subtitle {
    font-size: 17px;
    line-height: 1.65;
    color: rgba(255, 255, 255, 0.68);
    max-width: 560px;
    margin-bottom: 28px;
  }
  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 28px;
  }
  .btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: linear-gradient(135deg, #38EF7D, #11998E);
    color: #061014;
    padding: 13px 22px;
    border-radius: 14px;
    font-weight: 800;
    font-size: 14px;
    box-shadow: 0 10px 28px rgba(56, 239, 125, 0.24);
    transition: transform 0.16s ease, box-shadow 0.16s ease;
  }
  .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 34px rgba(56, 239, 125, 0.34);
  }
  .btn-secondary {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(255, 255, 255, 0.055);
    backdrop-filter: blur(14px);
    color: #FFFFFF;
    padding: 13px 20px;
    border-radius: 14px;
    font-weight: 700;
    font-size: 14px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    transition: background 0.16s ease, border-color 0.16s ease;
  }
  .btn-secondary:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(255, 255, 255, 0.24);
  }

  .hero-trust-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    font-size: 12.5px;
    color: rgba(255, 255, 255, 0.68);
  }
  .trust-pill {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 5px 11px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.045);
    border: 1px solid rgba(255, 255, 255, 0.09);
  }
  .trust-pill strong {
    color: #FFFFFF;
    font-weight: 800;
  }

  /* Live Spatial App Frame mirroring HomeScreen */
  .app-frame {
    padding: 22px;
    border-radius: 24px;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.065), rgba(255, 255, 255, 0.03));
  }
  .app-frame-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 18px;
  }
  .app-frame-eyebrow {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.09em;
    color: #38EF7D;
  }
  .app-frame-heading {
    font-size: 19px;
    font-weight: 800;
    letter-spacing: -0.02em;
  }
  .grade-badge {
    width: 36px;
    height: 36px;
    border-radius: 12px;
    background: rgba(56, 239, 125, 0.16);
    border: 1px solid rgba(56, 239, 125, 0.4);
    color: #38EF7D;
    font-weight: 800;
    font-size: 15px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .gauge-panel {
    display: flex;
    align-items: center;
    gap: 18px;
    padding: 16px;
    border-radius: 18px;
    background: rgba(8, 12, 16, 0.45);
    border: 1px solid rgba(255, 255, 255, 0.07);
    margin-bottom: 14px;
  }
  .gauge-ring-wrap {
    position: relative;
    width: 108px;
    height: 108px;
    flex-shrink: 0;
  }
  .gauge-svg { width: 100%; height: 100%; }
  .gauge-center {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
  .gauge-value { font-size: 24px; font-weight: 800; line-height: 1.05; }
  .gauge-unit { font-size: 11px; color: rgba(255, 255, 255, 0.6); font-weight: 600; }

  .on-track-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: rgba(56, 239, 125, 0.14);
    color: #38EF7D;
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 700;
    margin-bottom: 8px;
  }
  .gauge-caption {
    font-size: 12.5px;
    color: rgba(255, 255, 255, 0.62);
    line-height: 1.45;
  }

  .esg-panel {
    padding: 14px 16px;
    border-radius: 18px;
    background: rgba(8, 12, 16, 0.45);
    border: 1px solid rgba(255, 255, 255, 0.07);
    margin-bottom: 14px;
  }
  .esg-panel-head {
    display: flex;
    justify-content: space-between;
    font-size: 12.5px;
    font-weight: 700;
    margin-bottom: 10px;
    color: rgba(255, 255, 255, 0.85);
  }
  .esg-total { color: #38EF7D; font-weight: 800; }
  .esg-bar-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 7px;
  }
  .esg-bar-row:last-child { margin-bottom: 0; }
  .esg-letter {
    width: 16px;
    font-size: 11.5px;
    font-weight: 800;
    color: rgba(255, 255, 255, 0.65);
  }
  .esg-track {
    flex: 1;
    height: 7px;
    background: rgba(255, 255, 255, 0.07);
    border-radius: 999px;
    overflow: hidden;
  }
  .esg-fill {
    height: 100%;
    border-radius: 999px;
  }
  .esg-num {
    width: 24px;
    text-align: right;
    font-size: 11.5px;
    font-weight: 700;
    color: rgba(255, 255, 255, 0.78);
  }

  .preview-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .preview-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 12px;
    border-radius: 12px;
    font-size: 12px;
    font-weight: 700;
    transition: transform 0.15s ease;
  }
  .preview-chip:hover { transform: translateY(-1px); }
  .preview-chip-rescue {
    background: rgba(255, 107, 139, 0.14);
    border: 1px solid rgba(255, 107, 139, 0.3);
    color: #FF8DA6;
  }
  .preview-chip-beacon {
    background: rgba(0, 180, 219, 0.14);
    border: 1px solid rgba(0, 180, 219, 0.3);
    color: #5CE1FF;
  }

  /* Ecosystem Grid */
  .section-block { padding: 24px 0 48px; }
  .section-head {
    max-width: 680px;
    margin-bottom: 30px;
  }
  .section-eyebrow {
    display: inline-block;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.09em;
    color: #38EF7D;
    margin-bottom: 8px;
  }
  .section-title {
    font-size: clamp(1.7rem, 3vw, 2.3rem);
    font-weight: 800;
    letter-spacing: -0.03em;
    margin-bottom: 8px;
  }
  .section-sub {
    font-size: 15px;
    color: rgba(255, 255, 255, 0.62);
  }

  .pillars-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(265px, 1fr));
    gap: 18px;
  }
  .pillar-card {
    padding: 22px;
    display: flex;
    flex-direction: column;
    transition: transform 0.18s ease, border-color 0.18s ease, background 0.18s ease;
  }
  .pillar-card:hover {
    transform: translateY(-3px);
    background: rgba(255, 255, 255, 0.07);
    border-color: rgba(56, 239, 125, 0.35);
  }
  .pillar-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
  }
  .pillar-icon-wrap {
    width: 42px;
    height: 42px;
    border-radius: 13px;
    border: 1px solid;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .pillar-badge {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.08em;
  }
  .pillar-card h3 {
    font-size: 17px;
    font-weight: 800;
    letter-spacing: -0.02em;
    margin-bottom: 8px;
  }
  .pillar-card p {
    font-size: 13.5px;
    color: rgba(255, 255, 255, 0.62);
    line-height: 1.55;
    flex: 1;
    margin-bottom: 18px;
  }
  .pillar-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 12px;
    border-top: 1px solid rgba(255, 255, 255, 0.07);
    font-size: 13px;
    font-weight: 700;
  }

  /* CTA Banner */
  .cta-banner {
    margin-top: 24px;
    padding: 36px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    background: linear-gradient(135deg, rgba(17, 153, 142, 0.14), rgba(0, 180, 219, 0.08));
    border-color: rgba(56, 239, 125, 0.25);
  }
  .cta-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 10.5px;
    font-weight: 800;
    letter-spacing: 0.08em;
    color: #38EF7D;
    margin-bottom: 8px;
  }
  .cta-copy {
    max-width: 600px;
  }
  .cta-copy h2 {
    font-size: 26px;
    font-weight: 800;
    letter-spacing: -0.03em;
    margin-bottom: 8px;
  }
  .cta-copy p {
    font-size: 14.5px;
    color: rgba(255, 255, 255, 0.68);
  }
  .cta-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }

  @media (max-width: 960px) {
    .hero-split { grid-template-columns: 1fr; gap: 32px; padding-bottom: 42px; }
  }
  @media (max-width: 560px) {
    .home-wrap { padding: 28px 16px 16px; }
    .gauge-panel { flex-direction: column; align-items: flex-start; }
    .cta-banner { padding: 24px 20px; }
  }
`;
