'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { toQR } from 'toqr';
import {
  Leaf,
  Briefcase,
  Storefront,
  House,
  PawPrint,
  Globe,
  QrCode,
  Broadcast,
  ShieldCheck,
  Heart,
  Sparkle,
  Cpu,
  Camera,
  Wallet,
  UserCircle,
  CaretDown,
  List,
  X,
  Copy,
  Check,
  DeviceMobile,
} from '@phosphor-icons/react';
import { CommandPalette } from './CommandPalette';

interface NavLinkItem {
  href: string;
  label: string;
  color: string;
  Icon: React.ComponentType<{ size?: number; weight?: 'duotone' | 'fill' | 'regular' | 'bold' }>;
}

const PRIMARY_NAV: NavLinkItem[] = [
  { href: '/jobs', label: 'Careers', color: '#38EF7D', Icon: Briefcase },
  { href: '/veggregator', label: 'Veggregator', color: '#00B4DB', Icon: Storefront },
  { href: '/stays', label: 'Stays', color: '#A78BFA', Icon: House },
  { href: '/rescues', label: 'Rescues', color: '#FF6B8B', Icon: PawPrint },
  { href: '/travel', label: 'Travel', color: '#38BDF8', Icon: Globe },
];

const EXPLORE_GROUPS: { title: string; items: NavLinkItem[] }[] = [
  {
    title: 'Identity & Trust',
    items: [
      { href: '/card', label: 'Ethical Bio Card', color: '#38EF7D', Icon: QrCode },
      { href: '/beacon', label: 'Beacon Radar', color: '#38EF7D', Icon: Broadcast },
      { href: '/assurance', label: 'Sanctuary Assurance', color: '#38EF7D', Icon: ShieldCheck },
      { href: '/auth', label: 'Account & Sync', color: '#38BDF8', Icon: UserCircle },
    ],
  },
  {
    title: 'Ecosystem',
    items: [
      { href: '/twin', label: 'Carbon Twin', color: '#38EF7D', Icon: Cpu },
      { href: '/scanner', label: 'Vision Scanner', color: '#00B4DB', Icon: Camera },
      { href: '/kitchen', label: 'Kitchen Lab', color: '#38EF7D', Icon: Storefront },
      { href: '/launchpad', label: 'Ethical Launchpad', color: '#A78BFA', Icon: Sparkle },
      { href: '/meet', label: 'Vegan Meet', color: '#FF6B8B', Icon: Heart },
      { href: '/wallet', label: 'Impact Wallet', color: '#F2C94C', Icon: Wallet },
    ],
  },
];

const DEEP_LINK_MAP: Record<string, string> = {
  '/': 'kindred://home',
  '/jobs': 'kindred://jobs',
  '/veggregator': 'kindred://veggregator',
  '/stays': 'kindred://stays',
  '/rescues': 'kindred://rescueswipe',
  '/travel': 'kindred://travel',
  '/card': 'kindred://card',
  '/beacon': 'kindred://crossedpaths',
  '/assurance': 'kindred://assurance',
  '/twin': 'kindred://carbontwin',
  '/scanner': 'kindred://scan',
  '/kitchen': 'kindred://home',
  '/launchpad': 'kindred://launchpad',
  '/meet': 'kindred://meet',
  '/wallet': 'kindred://wallet',
  '/auth': 'kindred://login',
};

function buildQrSvgPath(value: string): { gridSize: number; path: string } {
  try {
    const raw = toQR(value);
    const gridSize = Math.round(Math.sqrt(raw.length));
    let path = '';
    for (let y = 0; y < gridSize; y++) {
      for (let x = 0; x < gridSize; x++) {
        if (raw[y * gridSize + x]) {
          path += `M${x},${y}h1v1h-1z `;
        }
      }
    }
    return { gridSize, path };
  } catch {
    return { gridSize: 21, path: '' };
  }
}

export function SiteHeader() {
  const pathname = usePathname() || '/';
  const [exploreOpen, setExploreOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const exploreRef = useRef<HTMLDivElement>(null);

  const deepLink = useMemo(() => {
    if (pathname.startsWith('/u/')) return 'kindred://card';
    return DEEP_LINK_MAP[pathname] || 'kindred://home';
  }, [pathname]);

  const qrData = useMemo(() => buildQrSvgPath(deepLink), [deepLink]);

  useEffect(() => {
    setExploreOpen(false);
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExploreOpen(false);
        setDrawerOpen(false);
        setQrOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (exploreRef.current && !exploreRef.current.contains(e.target as Node)) {
        setExploreOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const handleOpenApp = () => {
    const isCoarse =
      typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
    if (isCoarse) {
      window.location.href = deepLink;
      return;
    }
    setQrOpen(true);
  };

  const handleCopyDeepLink = async () => {
    try {
      await navigator.clipboard.writeText(deepLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be blocked in insecure contexts.
    }
  };

  const isExploreActive = EXPLORE_GROUPS.some(group =>
    group.items.some(item => pathname === item.href),
  );

  return (
    <>
      <header className="navbar">
        <div className="nav-container">
          <Link href="/" className="logo">
            <span className="logo-emblem" aria-hidden="true">
              <Leaf size={18} weight="duotone" color="#38EF7D" />
            </span>
            <span className="logo-text">Kindred</span>
            <span className="logo-badge">SPATIAL</span>
          </Link>

          <nav className="nav-links" aria-label="Main navigation">
            {PRIMARY_NAV.map(({ href, label, Icon, color }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={`nav-item${active ? ' nav-item-active' : ''}`}
                >
                  <span className="nav-icon" style={{ color }}>
                    <Icon size={15} weight="duotone" />
                  </span>
                  <span>{label}</span>
                </Link>
              );
            })}

            <div className="nav-explore-wrap" ref={exploreRef}>
              <button
                type="button"
                className={`nav-explore-btn${isExploreActive ? ' nav-item-active' : ''}`}
                aria-expanded={exploreOpen}
                aria-haspopup="true"
                onClick={() => setExploreOpen(prev => !prev)}
              >
                <span>Explore</span>
                <CaretDown
                  size={13}
                  weight="bold"
                  style={{
                    transform: exploreOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.16s ease',
                  }}
                />
              </button>

              {exploreOpen && (
                <div className="explore-popover" role="menu">
                  {EXPLORE_GROUPS.map(group => (
                    <div key={group.title}>
                      <div className="explore-group-title">{group.title}</div>
                      {group.items.map(({ href, label, Icon, color }) => {
                        const active = pathname === href;
                        return (
                          <Link
                            key={href}
                            href={href}
                            role="menuitem"
                            aria-current={active ? 'page' : undefined}
                            className={`explore-link${active ? ' explore-link-active' : ''}`}
                          >
                            <span style={{ color, display: 'inline-flex' }}>
                              <Icon size={16} weight="duotone" />
                            </span>
                            <span>{label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div className="header-actions">
            <CommandPalette />
            <button type="button" className="btn-get-app" onClick={handleOpenApp}>
              Open App
            </button>
            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(prev => !prev)}
            >
              {drawerOpen ? <X size={19} weight="bold" /> : <List size={19} weight="bold" />}
            </button>
          </div>
        </div>

        {drawerOpen && (
          <nav className="mobile-drawer" aria-label="Mobile navigation">
            <div>
              <div className="explore-group-title">Core Discovery</div>
              <div className="mobile-drawer-grid">
                {PRIMARY_NAV.map(({ href, label, Icon, color }) => {
                  const active = pathname === href;
                  return (
                    <Link
                      key={href}
                      href={href}
                      aria-current={active ? 'page' : undefined}
                      className={`explore-link${active ? ' explore-link-active' : ''}`}
                    >
                      <span style={{ color, display: 'inline-flex' }}>
                        <Icon size={16} weight="duotone" />
                      </span>
                      <span>{label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
            {EXPLORE_GROUPS.map(group => (
              <div key={group.title}>
                <div className="explore-group-title">{group.title}</div>
                <div className="mobile-drawer-grid">
                  {group.items.map(({ href, label, Icon, color }) => {
                    const active = pathname === href;
                    return (
                      <Link
                        key={href}
                        href={href}
                        aria-current={active ? 'page' : undefined}
                        className={`explore-link${active ? ' explore-link-active' : ''}`}
                      >
                        <span style={{ color, display: 'inline-flex' }}>
                          <Icon size={16} weight="duotone" />
                        </span>
                        <span>{label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        )}
      </header>

      {qrOpen && (
        <div
          className="qr-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="open-app-qr-title"
          onClick={() => setQrOpen(false)}
        >
          <div className="qr-modal-card" onClick={e => e.stopPropagation()}>
            <button
              type="button"
              className="qr-modal-close"
              aria-label="Close modal"
              onClick={() => setQrOpen(false)}
            >
              <X size={16} weight="bold" />
            </button>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#38EF7D', fontSize: '12px', fontWeight: 800 }}>
              <DeviceMobile size={16} weight="duotone" />
              <span>CONTINUE ON MOBILE</span>
            </div>
            <h2 id="open-app-qr-title" style={{ fontSize: '20px', fontWeight: 800, marginTop: '8px' }}>
              Scan to Open in Kindred
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '13px', marginTop: '6px' }}>
              Point your phone camera at this code to jump straight to this screen in the native app.
            </p>
            <div className="qr-frame">
              <svg
                width="176"
                height="176"
                viewBox={`0 0 ${qrData.gridSize} ${qrData.gridSize}`}
                role="img"
                aria-label={`QR code for ${deepLink}`}
              >
                <rect width={qrData.gridSize} height={qrData.gridSize} fill="#FFFFFF" />
                <path d={qrData.path} fill="#080C10" />
              </svg>
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="ui-chip"
                onClick={handleCopyDeepLink}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '9px 14px' }}
              >
                {copied ? <Check size={14} weight="bold" color="#38EF7D" /> : <Copy size={14} weight="bold" />}
                <span>{copied ? 'Copied!' : 'Copy link'}</span>
              </button>
              <a
                href={deepLink}
                className="btn-get-app"
                style={{ padding: '9px 16px' }}
              >
                Launch Directly
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
