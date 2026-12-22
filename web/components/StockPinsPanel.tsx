'use client';

import React, { useEffect, useState } from 'react';
import { MapPin, ThumbsUp, WarningCircle, Plus } from '@phosphor-icons/react';

interface StockPin {
  id: string;
  product: string;
  store: string;
  city: string;
  timeAgo: string;
  confirmations: number;
  outOfStock: boolean;
}

const STORAGE_KEY = 'kindred-stock-pins-v1';

const STARTER_PINS: StockPin[] = [
  { id: 'sp1', product: 'Oatly Barista Edition (1L)', store: 'Whole Foods · Market St', city: 'San Francisco', timeAgo: '2h ago', confirmations: 7, outOfStock: false },
  { id: 'sp2', product: 'Miyoko’s Cultured Vegan Butter', store: 'Target · City Center', city: 'Austin', timeAgo: '4h ago', confirmations: 4, outOfStock: false },
  { id: 'sp3', product: 'Tempeh Artisan Block (200g)', store: 'Nature’s Basket · Indiranagar', city: 'Bengaluru', timeAgo: '1h ago', confirmations: 9, outOfStock: false },
];

export function StockPinsPanel() {
  const [pins, setPins] = useState<StockPin[]>(STARTER_PINS);
  const [showForm, setShowForm] = useState(false);
  const [product, setProduct] = useState('');
  const [store, setStore] = useState('');
  const [city, setCity] = useState('');

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) setPins(parsed);
      }
    } catch {
      // Ignore storage errors.
    }
  }, []);

  const persist = (next: StockPin[]) => {
    setPins(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors.
    }
  };

  const handleConfirm = (id: string) => {
    persist(
      pins.map(p => (p.id === id ? { ...p, confirmations: p.confirmations + 1, outOfStock: false, timeAgo: 'just now' } : p)),
    );
  };

  const handleOutOfStock = (id: string) => {
    persist(pins.map(p => (p.id === id ? { ...p, outOfStock: true, timeAgo: 'just now' } : p)));
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!product.trim() || !store.trim()) return;
    const newPin: StockPin = {
      id: `sp-${Date.now()}`,
      product: product.trim(),
      store: store.trim(),
      city: city.trim() || 'Local',
      timeAgo: 'just now',
      confirmations: 1,
      outOfStock: false,
    };
    persist([newPin, ...pins]);
    setProduct('');
    setStore('');
    setCity('');
    setShowForm(false);
  };

  return (
    <div className="glass-card" style={{ padding: '22px', marginBottom: '26px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' }}>
        <div>
          <h2 style={{ fontSize: '18px', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
            <MapPin size={18} weight="duotone" color="#38EF7D" />
            <span>Community Grocery Stock Pins</span>
          </h2>
          <p style={{ fontSize: '12.5px', color: 'rgba(255,255,255,0.6)', marginTop: '2px' }}>
            &ldquo;HappyCow for Supermarkets&rdquo; — spot specific vegan items in local stores &amp; confirm freshness.
          </p>
        </div>
        <button
          type="button"
          className="ui-chip ui-chip-active"
          onClick={() => setShowForm(prev => !prev)}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}
        >
          <Plus size={13} weight="bold" />
          <span>{showForm ? 'Close' : 'Spot an item'}</span>
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(180px, 100%), 1fr))', gap: '10px', marginBottom: '16px' }}>
          <input className="ui-input" value={product} onChange={e => setProduct(e.target.value)} placeholder="Product (e.g. Vegan Feta)" aria-label="Product spotted" required />
          <input className="ui-input" value={store} onChange={e => setStore(e.target.value)} placeholder="Store & neighborhood" aria-label="Store name" required />
          <input className="ui-input" value={city} onChange={e => setCity(e.target.value)} placeholder="City" aria-label="City" />
          <button type="submit" className="btn-get-app" style={{ border: 'none', cursor: 'pointer' }}>
            Post Stock Pin
          </button>
        </form>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))', gap: '12px' }}>
        {pins.map(pin => (
          <div key={pin.id} style={{ background: 'rgba(8,12,16,0.45)', border: `1px solid ${pin.outOfStock ? 'rgba(255,107,139,0.3)' : 'rgba(56,239,125,0.2)'}`, borderRadius: '14px', padding: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span style={{ fontSize: '10.5px', fontWeight: 800, color: pin.outOfStock ? '#FF6B8B' : '#38EF7D' }}>
                {pin.outOfStock ? 'OUT OF STOCK' : 'SPOTTED IN STOCK'} · {pin.timeAgo}
              </span>
            </div>
            <div style={{ fontSize: '14.5px', fontWeight: 800, marginBottom: '2px' }}>{pin.product}</div>
            <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', marginBottom: '10px' }}>
              {pin.store} · {pin.city}
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="ui-chip"
                onClick={() => handleConfirm(pin.id)}
                style={{ padding: '4px 10px', fontSize: '11.5px', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
              >
                <ThumbsUp size={12} weight="bold" />
                Still here ({pin.confirmations})
              </button>
              <button
                type="button"
                className="ui-chip"
                onClick={() => handleOutOfStock(pin.id)}
                style={{ padding: '4px 10px', fontSize: '11.5px', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
              >
                <WarningCircle size={12} weight="bold" />
                Out of stock
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
