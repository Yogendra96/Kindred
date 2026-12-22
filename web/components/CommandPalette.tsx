'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  MagnifyingGlass,
  Briefcase,
  Storefront,
  House,
  PawPrint,
  Globe,
  QrCode,
  Broadcast,
  ShieldCheck,
  UserCircle,
  Cpu,
  Camera,
  Sparkle,
  Heart,
  Wallet,
  HouseSimple,
  ArrowRight,
  X,
} from '@phosphor-icons/react';

interface PaletteItem {
  id: string;
  label: string;
  subtitle: string;
  href: string;
  group: 'Navigate' | 'Identity & Trust' | 'Ecosystem';
  keywords: string;
  color: string;
  Icon: React.ComponentType<{ size?: number; weight?: 'duotone' | 'fill' | 'regular' | 'bold' }>;
}

const PALETTE_ITEMS: PaletteItem[] = [
  { id: 'home', label: 'Home', subtitle: 'Kindred Spatial overview & live impact', href: '/', group: 'Navigate', keywords: 'start main landing dashboard', color: '#38EF7D', Icon: HouseSimple },
  { id: 'jobs', label: 'Ethical Careers', subtitle: 'Browse vegan & climate jobs', href: '/jobs', group: 'Navigate', keywords: 'work hiring remote salary startup', color: '#38EF7D', Icon: Briefcase },
  { id: 'veggregator', label: 'Veggregator', subtitle: 'Compare plant-based stores & groceries', href: '/veggregator', group: 'Navigate', keywords: 'market shop vegan cheese milk food', color: '#00B4DB', Icon: Storefront },
  { id: 'stays', label: 'Vegan Stays', subtitle: 'Book ethical eco-stays & sanctuaries', href: '/stays', group: 'Navigate', keywords: 'hotel travel lodging host airbnb', color: '#A78BFA', Icon: House },
  { id: 'rescues', label: 'Animal Rescues', subtitle: 'Sponsor live sanctuary vet & meal bills', href: '/rescues', group: 'Navigate', keywords: 'donate shelter catskill peepal woodstock', color: '#FF6B8B', Icon: PawPrint },
  { id: 'travel', label: 'Travel Flashcards', subtitle: 'Native-script vegan waiter cards', href: '/travel', group: 'Navigate', keywords: 'translate language dining trip restaurant', color: '#38BDF8', Icon: Globe },
  { id: 'card', label: 'Ethical Bio Card', subtitle: 'Digital link hub & QR identity', href: '/card', group: 'Identity & Trust', keywords: 'qr vcard profile linktree share', color: '#38EF7D', Icon: QrCode },
  { id: 'beacon', label: 'Beacon Radar', subtitle: 'Proximity crossed-paths discovery', href: '/beacon', group: 'Identity & Trust', keywords: 'bluetooth nearby radar community', color: '#38EF7D', Icon: Broadcast },
  { id: 'assurance', label: 'Sanctuary Assurance', subtitle: 'Audited emergency vet pool & hashes', href: '/assurance', group: 'Identity & Trust', keywords: 'ledger sha256 crypto proof claims', color: '#38EF7D', Icon: ShieldCheck },
  { id: 'auth', label: 'Account & Sync', subtitle: 'Sign in & link mobile app data', href: '/auth', group: 'Identity & Trust', keywords: 'login register profile sync', color: '#38BDF8', Icon: UserCircle },
  { id: 'twin', label: 'Carbon Twin Calculator', subtitle: 'Interactive annual CO2e & animal impact simulator', href: '/twin', group: 'Ecosystem', keywords: 'co2 calculator slider emissions climate', color: '#38EF7D', Icon: Cpu },
  { id: 'scanner', label: 'Vision Scanner & Decoder', subtitle: 'AI checker & offline hidden-ingredient decoder', href: '/scanner', group: 'Ecosystem', keywords: 'camera barcode ocr vegan check e120 gelatin allergen', color: '#00B4DB', Icon: Camera },
  { id: 'kitchen', label: 'Vegan Kitchen Lab', subtitle: 'Recipe veganizer & minimal-kitchen dorm meals', href: '/kitchen', group: 'Ecosystem', keywords: 'recipe swap egg milk dorm microwave no stove meal', color: '#38EF7D', Icon: Sparkle },
  { id: 'launchpad', label: 'Ethical Launchpad', subtitle: 'Back emerging cruelty-free startups', href: '/launchpad', group: 'Ecosystem', keywords: 'funding ventures biotech biomaterials', color: '#A78BFA', Icon: Sparkle },
  { id: 'meet', label: 'Vegan Meet', subtitle: 'Local plant-based events & community', href: '/meet', group: 'Ecosystem', keywords: 'dating friends social meetup events', color: '#FF6B8B', Icon: Heart },
  { id: 'wallet', label: 'Impact Wallet', subtitle: 'Track credits, donations & receipts', href: '/wallet', group: 'Ecosystem', keywords: 'balance offsets stripe receipts', color: '#F2C94C', Icon: Wallet },
];

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PALETTE_ITEMS;
    return PALETTE_ITEMS.filter(item =>
      `${item.label} ${item.subtitle} ${item.keywords} ${item.group}`.toLowerCase().includes(q),
    );
  }, [query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen(prev => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      const t = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [open]);

  const navigateTo = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length > 0) setSelectedIndex(i => (i + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length > 0) setSelectedIndex(i => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault();
      navigateTo(filtered[selectedIndex].href);
    }
  };

  return (
    <>
      <button
        type="button"
        className="cmd-trigger"
        onClick={() => setOpen(true)}
        aria-label="Open quick search (Command K)"
      >
        <MagnifyingGlass size={14} weight="bold" />
        <span className="cmd-trigger-label">Search</span>
        <kbd className="cmd-kbd">⌘K</kbd>
      </button>

      {open && (
        <div
          className="cmd-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          onClick={() => setOpen(false)}
        >
          <div className="cmd-dialog" onClick={e => e.stopPropagation()}>
            <div className="cmd-input-row">
              <MagnifyingGlass size={18} weight="bold" color="#38EF7D" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to a page or tool (e.g. rescues, twin, ledger)..."
                className="cmd-input"
                aria-label="Search routes and tools"
              />
              <button
                type="button"
                className="cmd-close"
                aria-label="Close search"
                onClick={() => setOpen(false)}
              >
                <X size={15} weight="bold" />
              </button>
            </div>

            <div className="cmd-results" role="listbox">
              {filtered.length === 0 ? (
                <div className="cmd-empty">No matching destinations for &ldquo;{query}&rdquo;.</div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={active}
                      className={`cmd-item${active ? ' cmd-item-active' : ''}`}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => navigateTo(item.href)}
                    >
                      <span className="cmd-item-icon" style={{ color: item.color, background: `${item.color}18`, borderColor: `${item.color}38` }}>
                        <item.Icon size={17} weight="duotone" />
                      </span>
                      <span className="cmd-item-body">
                        <span className="cmd-item-title">{item.label}</span>
                        <span className="cmd-item-sub">{item.subtitle}</span>
                      </span>
                      <span className="cmd-item-group">{item.group}</span>
                      <ArrowRight size={14} weight="bold" style={{ opacity: active ? 1 : 0.35 }} />
                    </button>
                  );
                })
              )}
            </div>

            <div className="cmd-footer">
              <span>↑↓ Navigate</span>
              <span>↵ Open</span>
              <span>Esc Close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
