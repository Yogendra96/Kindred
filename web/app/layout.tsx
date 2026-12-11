import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SpaceBackdrop } from '../components/SpaceBackdrop';
import {
  LeafEmblemIcon,
  BriefcaseIcon,
  StorefrontIcon,
  HouseIcon,
  PawIcon,
  GlobeIcon,
  QrCardIcon,
  BroadcastIcon,
  ShieldCheckIcon,
} from '../components/KindredIcons';

export const metadata: Metadata = {
  title: 'Kindred — Vegan Discovery, Carbon Tracking & Cruelty-Free Ecosystem',
  description:
    'Discover cruelty-free careers, plant-based products, vegan travel destinations, ethical stays, and transparent animal rescue sponsorship with Kindred.',
  openGraph: {
    title: 'Kindred — Cruelty-Free Discovery & Animal Sanctuary Impact',
    description:
      'Ethical careers, 100% plant-based marketplace, vegan travel guides, and micro-funded sanctuary rescue sponsorships.',
    type: 'website',
  },
};

const NAV_ITEMS = [
  { href: '/jobs', label: 'Careers', Icon: BriefcaseIcon, color: '#38EF7D' },
  { href: '/veggregator', label: 'Veggregator', Icon: StorefrontIcon, color: '#00B4DB' },
  { href: '/stays', label: 'Stays', Icon: HouseIcon, color: '#A78BFA' },
  { href: '/rescues', label: 'Rescues', Icon: PawIcon, color: '#FF6B8B' },
  { href: '/travel', label: 'Travel', Icon: GlobeIcon, color: '#38BDF8' },
  { href: '/card', label: 'Card', Icon: QrCardIcon, color: '#38EF7D' },
  { href: '/beacon', label: 'Beacon', Icon: BroadcastIcon, color: '#38EF7D' },
  { href: '/assurance', label: 'Assurance', Icon: ShieldCheckIcon, color: '#38EF7D' },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#080C10" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <style>{globalCss}</style>
      </head>
      <body>
        <SpaceBackdrop />

        <div className="app-shell">
          {/* Spatial Glass Navigation Header */}
          <header className="navbar">
            <div className="nav-container">
              <Link href="/" className="logo">
                <span className="logo-emblem" aria-hidden="true">
                  <LeafEmblemIcon size={18} />
                </span>
                <span className="logo-text">Kindred</span>
                <span className="logo-badge">SPATIAL</span>
              </Link>

              <nav className="nav-links" aria-label="Main navigation">
                {NAV_ITEMS.map(({ href, label, Icon, color }) => (
                  <Link key={href} href={href} className="nav-item">
                    <span className="nav-icon" style={{ color }}>
                      <Icon size={15} />
                    </span>
                    <span>{label}</span>
                  </Link>
                ))}
              </nav>

              <a href="kindred://home" className="btn-get-app">
                Open App
              </a>
            </div>
            <nav className="mobile-nav-strip" aria-label="Mobile navigation">
              {NAV_ITEMS.map(({ href, label, Icon, color }) => (
                <Link key={href} href={href} className="mobile-nav-pill">
                  <span style={{ color, display: 'inline-flex' }}>
                    <Icon size={14} />
                  </span>
                  <span>{label}</span>
                </Link>
              ))}
            </nav>
          </header>

          {/* Main Content */}
          <main className="main-content">{children}</main>

          {/* Spatial Obsidian Footer */}
          <footer className="footer">
            <div className="footer-container">
              <div className="footer-col">
                <Link href="/" className="logo" style={{ marginBottom: '12px' }}>
                  <span className="logo-emblem" aria-hidden="true">
                    <LeafEmblemIcon size={17} />
                  </span>
                  <span className="logo-text">Kindred</span>
                </Link>
                <p className="footer-desc">
                  Building verified digital ecosystems for climate transparency, privacy-first community, and direct animal sanctuary rescue.
                </p>
              </div>
              <div className="footer-col">
                <h4>Discovery</h4>
                <ul>
                  <li><a href="/jobs">Cruelty-Free Jobs</a></li>
                  <li><a href="/veggregator">Veggregator Shop</a></li>
                  <li><a href="/stays">Vegan Stays &amp; Sanctuaries</a></li>
                  <li><a href="/travel">Vegan World Travel</a></li>
                  <li><a href="/meet">Vegan Dating &amp; Meetups</a></li>
                  <li><a href="/launchpad">Ethical Launchpad</a></li>
                </ul>
              </div>
              <div className="footer-col">
                <h4>Impact &amp; Trust</h4>
                <ul>
                  <li><a href="/rescues">Sponsor Sanctuary Meals</a></li>
                  <li><a href="/assurance">Sanctuary Assurance Pool</a></li>
                  <li><a href="/twin">Spatial Carbon Twin</a></li>
                  <li><a href="/scanner">Reality Lens Scanner</a></li>
                  <li><a href="/wallet">Impact Wallet</a></li>
                  <li><a href="/card">Ethical Bio Card</a></li>
                  <li><a href="/beacon">Kindred Beacon Radar</a></li>
                  <li><a href="/auth">Account &amp; Sync</a></li>
                  <li><a href="/privacy">Privacy Policy (DPDP &amp; GDPR)</a></li>
                  <li><a href="/terms">Terms of Service</a></li>
                </ul>
              </div>
              <div className="footer-col">
                <h4>Mobile Experience</h4>
                <p className="footer-sub">Download the spatial dark-mode app for iOS &amp; Android.</p>
                <div className="store-buttons">
                  <a href="/#mobile-app" className="store-pill">App Store</a>
                  <a href="/#mobile-app" className="store-pill">Google Play</a>
                </div>
              </div>
            </div>
            <div className="footer-bottom">
              <p>&copy; {new Date().getFullYear()} Kindred Earth Inc. · Built for the planet and every living being.</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}

const globalCss = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html {
    background-color: #080C10;
    color: #FFFFFF;
    scroll-behavior: smooth;
  }
  body {
    background: linear-gradient(180deg, #080C10 0%, #0F161E 60%, #17222E 100%);
    background-attachment: fixed;
    color: #FFFFFF;
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', Roboto, sans-serif;
    -webkit-font-smoothing: antialiased;
    min-height: 100vh;
    line-height: 1.55;
    overflow-x: hidden;
  }
  a { color: inherit; text-decoration: none; }

  /* Mobile SpaceBackground Replica */
  .space-backdrop {
    position: fixed;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
    z-index: 0;
  }
  .space-nebula-emerald {
    position: absolute;
    top: -120px;
    left: -140px;
    width: 560px;
    height: 560px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(17, 153, 142, 0.16) 0%, rgba(56, 239, 125, 0.05) 45%, transparent 72%);
    filter: blur(20px);
  }
  .space-nebula-air {
    position: absolute;
    bottom: -140px;
    right: -120px;
    width: 580px;
    height: 580px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0, 180, 219, 0.14) 0%, rgba(0, 131, 176, 0.04) 50%, transparent 72%);
    filter: blur(24px);
  }
  .space-earth-wrap {
    position: absolute;
    top: 76px;
    right: -85px;
    width: 300px;
    height: 300px;
    opacity: 0.78;
    animation: earthSpin 52s linear infinite;
  }
  .space-earth-svg {
    width: 100%;
    height: 100%;
    filter: drop-shadow(0 0 36px rgba(37, 117, 252, 0.25));
  }
  .space-star {
    position: absolute;
    border-radius: 50%;
    animation: starTwinkle 2.8s ease-in-out infinite alternate;
  }
  @keyframes cometPass {
    0% { opacity: 0; transform: translate3d(0, 0, 0) rotate(32deg); }
    8% { opacity: 0.78; }
    24% { opacity: 0; transform: translate3d(125vw, 55vh, 0) rotate(32deg); }
    100% { opacity: 0; }
  }
  .space-comet {
    position: absolute;
    top: 16%;
    left: -140px;
    width: 120px;
    height: 2px;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.78), #38EF7D);
    border-radius: 999px;
    transform: rotate(32deg);
    opacity: 0;
    animation: cometPass 10s ease-in-out 0.4s infinite;
  }
  @keyframes earthSpin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes starTwinkle {
    0% { opacity: 0.15; transform: scale(0.9); }
    100% { opacity: 0.85; transform: scale(1.1); }
  }
  @media (prefers-reduced-motion: reduce) {
    .space-earth-wrap, .space-star, .space-comet { animation: none; }
  }

  .app-shell {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    min-height: 100vh;
  }

  /* Shared Spatial GlassSurface matching src/components/common/GlassCard.tsx */
  .glass-card {
    background: rgba(255, 255, 255, 0.045);
    backdrop-filter: blur(22px) saturate(165%);
    -webkit-backdrop-filter: blur(22px) saturate(165%);
    border: 1px solid rgba(255, 255, 255, 0.085);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 18px 42px rgba(0, 0, 0, 0.35);
    border-radius: 20px;
  }

  /* Header Navbar */
  .navbar {
    position: sticky;
    top: 0;
    z-index: 50;
    backdrop-filter: blur(24px) saturate(180%);
    -webkit-backdrop-filter: blur(24px) saturate(180%);
    background: rgba(8, 12, 16, 0.72);
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }
  .nav-container {
    max-width: 1240px;
    margin: 0 auto;
    padding: 12px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .logo {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-weight: 800;
    font-size: 19px;
    letter-spacing: -0.03em;
    flex-shrink: 0;
  }
  .logo-emblem {
    width: 32px;
    height: 32px;
    border-radius: 10px;
    background: linear-gradient(135deg, rgba(17, 153, 142, 0.28), rgba(56, 239, 125, 0.16));
    border: 1px solid rgba(56, 239, 125, 0.35);
    color: #38EF7D;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .logo-badge {
    background: rgba(56, 239, 125, 0.12);
    color: #38EF7D;
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 0.08em;
    padding: 2px 7px;
    border-radius: 999px;
    border: 1px solid rgba(56, 239, 125, 0.35);
  }
  .nav-links {
    display: flex;
    align-items: center;
    gap: 4px;
    white-space: nowrap;
  }
  .nav-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 9px;
    border-radius: 999px;
    font-size: 13px;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.78);
    transition: background 0.18s ease, color 0.18s ease;
    white-space: nowrap;
  }
  .nav-item:hover {
    background: rgba(255, 255, 255, 0.07);
    color: #FFFFFF;
  }
  .nav-icon {
    display: inline-flex;
    align-items: center;
  }
  .btn-get-app {
    background: linear-gradient(135deg, #38EF7D, #11998E);
    color: #061014;
    padding: 8px 18px;
    border-radius: 999px;
    font-weight: 800;
    font-size: 13px;
    white-space: nowrap;
    flex-shrink: 0;
    box-shadow: 0 6px 20px rgba(56, 239, 125, 0.25);
    transition: transform 0.15s ease, box-shadow 0.15s ease;
  }
  .btn-get-app:hover {
    transform: translateY(-1px);
    box-shadow: 0 10px 26px rgba(56, 239, 125, 0.35);
  }

  .mobile-nav-strip {
    display: none;
    overflow-x: auto;
    scrollbar-width: none;
    -ms-overflow-style: none;
    gap: 8px;
    padding: 8px 16px 12px;
    border-top: 1px solid rgba(255, 255, 255, 0.06);
    -webkit-overflow-scrolling: touch;
  }
  .mobile-nav-strip::-webkit-scrollbar {
    display: none;
  }
  .mobile-nav-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    white-space: nowrap;
    background: rgba(255, 255, 255, 0.055);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: rgba(255, 255, 255, 0.88);
    padding: 6px 12px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 600;
    flex-shrink: 0;
  }
  .mobile-nav-pill:hover {
    color: #FFFFFF;
    border-color: rgba(56, 239, 125, 0.45);
  }

  .main-content {
    flex: 1;
  }
  /* Elevate legacy inline-styled subpage panels & CTAs into 2026 Spatial Glass */
  .main-content [style*="rgba(255, 255, 255, 0.04)"],
  .main-content [style*="rgba(255,255,255,0.04)"],
  .main-content [style*="rgba(255, 255, 255, 0.03)"],
  .main-content [style*="rgba(255,255,255,0.03)"],
  .main-content [style*="rgba(255, 255, 255, 0.05)"],
  .main-content [style*="rgba(255,255,255,0.05)"] {
    backdrop-filter: blur(22px) saturate(165%);
    -webkit-backdrop-filter: blur(22px) saturate(165%);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.11), 0 16px 38px rgba(0, 0, 0, 0.32);
  }
  .main-content a[style*="#38EF7D"][style*="padding"],
  .main-content button[style*="#38EF7D"] {
    background: linear-gradient(135deg, #38EF7D, #11998E) !important;
    color: #061014 !important;
    box-shadow: 0 8px 24px rgba(56, 239, 125, 0.24);
    transition: transform 0.15s ease, box-shadow 0.15s ease;
  }
  .main-content a[style*="#FF6B8B"][style*="padding"],
  .main-content button[style*="#FF6B8B"] {
    background: linear-gradient(135deg, #FF6B8B, #FF8E53) !important;
    color: #090C12 !important;
    box-shadow: 0 8px 24px rgba(255, 107, 139, 0.24);
    transition: transform 0.15s ease, box-shadow 0.15s ease;
  }
  /* Keep top status pills crisp & opaque enough when stars animate behind them */
  .main-content span[style*="border-radius: 12px"],
  .main-content span[style*="borderRadius"] {
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
  }

  /* Footer */
  .footer {
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    background: rgba(8, 12, 16, 0.78);
    backdrop-filter: blur(18px);
    padding: 52px 24px 28px;
    margin-top: 88px;
  }
  .footer-container {
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 40px;
  }
  .footer-desc { color: rgba(255, 255, 255, 0.58); font-size: 13.5px; line-height: 1.6; }
  .footer-col h4 { font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: rgba(255, 255, 255, 0.45); margin-bottom: 14px; font-weight: 800; }
  .footer-col ul { list-style: none; display: flex; flex-direction: column; gap: 9px; font-size: 14px; color: rgba(255, 255, 255, 0.76); }
  .footer-col ul a:hover { color: #38EF7D; }
  .footer-sub { font-size: 13px; color: rgba(255, 255, 255, 0.58); margin-bottom: 14px; }
  .store-buttons { display: flex; gap: 10px; flex-wrap: wrap; }
  .store-pill {
    background: rgba(255, 255, 255, 0.06);
    padding: 8px 14px;
    border-radius: 10px;
    font-size: 12px;
    font-weight: 700;
    border: 1px solid rgba(255, 255, 255, 0.12);
    transition: border-color 0.18s ease, background 0.18s ease;
  }
  .store-pill:hover {
    border-color: rgba(56, 239, 125, 0.45);
    background: rgba(56, 239, 125, 0.08);
  }
  .footer-bottom {
    max-width: 1200px;
    margin: 40px auto 0;
    padding-top: 20px;
    border-top: 1px solid rgba(255, 255, 255, 0.06);
    text-align: center;
    color: rgba(255, 255, 255, 0.42);
    font-size: 12px;
  }

  @media (max-width: 1024px) {
    .nav-links { display: none; }
    .mobile-nav-strip { display: flex; }
  }
  @media (max-width: 768px) {
    .footer-container { grid-template-columns: 1fr; }
    .space-earth-wrap { width: 220px; height: 220px; top: 96px; right: -70px; opacity: 0.55; }
  }
`;
