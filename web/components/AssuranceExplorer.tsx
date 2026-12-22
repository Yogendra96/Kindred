'use client';

import React, { useMemo, useState } from 'react';
import { MagnifyingGlass, Copy, Check, ShieldCheck } from '@phosphor-icons/react';

export interface AssuranceClaim {
  animal: string;
  emoji: string;
  sanctuary: string;
  hospital: string;
  condition: string;
  amount: number;
  txHash: string;
  block: number;
  status: 'Disbursed' | 'Verified';
}

const STATUS_FILTERS: Array<'All' | 'Disbursed' | 'Verified'> = ['All', 'Disbursed', 'Verified'];

export function AssuranceExplorer({ claims }: { claims: AssuranceClaim[] }) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Disbursed' | 'Verified'>('All');
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return claims.filter(claim => {
      if (statusFilter !== 'All' && claim.status !== statusFilter) return false;
      if (!q) return true;
      return `${claim.animal} ${claim.sanctuary} ${claim.hospital} ${claim.condition} ${claim.txHash}`
        .toLowerCase()
        .includes(q);
    });
  }, [claims, query, statusFilter]);

  const handleCopyHash = async (hash: string) => {
    try {
      await navigator.clipboard.writeText(hash);
      setCopiedHash(hash);
      setTimeout(() => setCopiedHash(prev => (prev === hash ? null : prev)), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts.
    }
  };

  return (
    <div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '18px',
        }}
      >
        <div style={{ position: 'relative', flex: '1 1 260px', maxWidth: '420px' }}>
          <MagnifyingGlass
            size={15}
            weight="bold"
            color="rgba(255,255,255,0.45)"
            style={{ position: 'absolute', left: '13px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
          />
          <input
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search animal, sanctuary, hospital, or hash..."
            aria-label="Search audited surgery claims"
            className="ui-input"
            style={{ paddingLeft: '36px' }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          {STATUS_FILTERS.map(status => {
            const active = statusFilter === status;
            return (
              <button
                key={status}
                type="button"
                className={`ui-chip${active ? ' ui-chip-active' : ''}`}
                aria-pressed={active}
                onClick={() => setStatusFilter(status)}
              >
                {status}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="glass-card" style={{ padding: '32px 24px', textAlign: 'center', color: 'rgba(255,255,255,0.65)' }}>
          No surgery claims match your current filter.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {filtered.map(claim => {
            const copied = copiedHash === claim.txHash;
            return (
              <div
                key={claim.txHash}
                className="glass-card"
                style={{ padding: '20px' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '30px' }}>{claim.emoji}</span>
                    <div>
                      <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#fff' }}>
                        {claim.animal}
                      </h3>
                      <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>
                        {claim.sanctuary}
                      </p>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '20px', fontWeight: 900, color: '#38EF7D' }}>
                      ${claim.amount} USDC
                    </span>
                    <div
                      style={{
                        fontSize: '11px',
                        color: claim.status === 'Disbursed' ? '#38EF7D' : '#00B4DB',
                        fontWeight: 800,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'flex-end',
                        gap: '4px',
                      }}
                    >
                      <ShieldCheck size={13} weight="fill" />
                      <span>{claim.status}</span>
                    </div>
                  </div>
                </div>

                <p style={{ fontSize: '13px', color: '#FF6B8B', fontWeight: 700, marginBottom: '4px' }}>
                  Emergency Condition: {claim.condition}
                </p>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', marginBottom: '12px' }}>
                  Payee Hospital: {claim.hospital}
                </p>

                <div
                  style={{
                    background: 'rgba(8, 12, 16, 0.5)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    padding: '9px 12px',
                    borderRadius: '10px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '11px',
                    fontFamily: 'monospace',
                    color: 'rgba(255,255,255,0.62)',
                  }}
                >
                  <span style={{ overflowWrap: 'anywhere' }}>
                    Settlement Hash: {claim.txHash}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
                    <span>Block #{claim.block}</span>
                    <button
                      type="button"
                      onClick={() => handleCopyHash(claim.txHash)}
                      className="ui-chip"
                      style={{
                        padding: '4px 10px',
                        fontSize: '11px',
                        fontFamily: 'inherit',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        color: copied ? '#38EF7D' : '#fff',
                        borderColor: copied ? 'rgba(56,239,125,0.55)' : 'rgba(255,255,255,0.16)',
                      }}
                      aria-label={`Copy settlement hash for ${claim.animal}`}
                    >
                      {copied ? <Check size={12} weight="bold" /> : <Copy size={12} weight="bold" />}
                      <span>{copied ? 'Copied' : 'Copy hash'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
