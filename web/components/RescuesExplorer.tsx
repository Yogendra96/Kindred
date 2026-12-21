'use client';

import React, { useMemo, useState } from 'react';
import { RescueSponsorButton } from './RescueSponsorButton';

export interface RescueBillItem {
  id: string;
  animalName: string;
  speciesEmoji: string;
  sanctuaryName: string;
  sanctuaryLocation: string;
  sanctuaryFlag: string;
  billTitle: string;
  billCategory: string;
  totalBillAmount: number;
  story: string;
  urgentLevel: string;
  fundedPercent: number;
}

export interface SanctuaryItem {
  id: string;
  name: string;
  location: string;
  residents: number;
  emoji: string;
  urgentNeed: string;
  mealCost: number;
  tagline: string;
}

export function RescuesExplorer({
  bills,
  sanctuaries,
}: {
  bills: RescueBillItem[];
  sanctuaries: SanctuaryItem[];
}) {
  const [urgencyFilter, setUrgencyFilter] = useState<string>('All');
  const [sanctuaryFilter, setSanctuaryFilter] = useState<string>('All');

  const urgencyOptions = useMemo(() => {
    const unique = Array.from(new Set(bills.map(b => b.urgentLevel).filter(Boolean)));
    return ['All', ...unique];
  }, [bills]);

  const sanctuaryOptions = useMemo(() => {
    const unique = Array.from(
      new Set([
        ...bills.map(b => b.sanctuaryName),
        ...sanctuaries.map(s => s.name),
      ].filter(Boolean)),
    );
    return ['All', ...unique];
  }, [bills, sanctuaries]);

  const filteredBills = useMemo(() => {
    return bills.filter(bill => {
      if (urgencyFilter !== 'All' && bill.urgentLevel !== urgencyFilter) return false;
      if (sanctuaryFilter !== 'All' && bill.sanctuaryName !== sanctuaryFilter) return false;
      return true;
    });
  }, [bills, urgencyFilter, sanctuaryFilter]);

  const filteredSanctuaries = useMemo(() => {
    if (sanctuaryFilter === 'All') return sanctuaries;
    return sanctuaries.filter(s => s.name === sanctuaryFilter);
  }, [sanctuaries, sanctuaryFilter]);

  return (
    <div>
      {/* Filter Controls */}
      <div
        className="glass-card"
        style={{
          padding: '16px 20px',
          marginBottom: '28px',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '14px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '11px', fontWeight: 800, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.06em', textTransform: 'uppercase', marginRight: '4px' }}>
            Urgency
          </span>
          {urgencyOptions.map(level => {
            const active = urgencyFilter === level;
            return (
              <button
                key={level}
                type="button"
                className={`ui-chip${active ? ' ui-chip-active' : ''}`}
                aria-pressed={active}
                onClick={() => setUrgencyFilter(level)}
              >
                {level}
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <label htmlFor="sanctuary-filter" style={{ fontSize: '11px', fontWeight: 800, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            Sanctuary
          </label>
          <select
            id="sanctuary-filter"
            value={sanctuaryFilter}
            onChange={e => setSanctuaryFilter(e.target.value)}
            className="ui-input"
            style={{ width: 'auto', minWidth: '190px', padding: '7px 12px', fontSize: '13px' }}
          >
            {sanctuaryOptions.map(name => (
              <option key={name} value={name} style={{ background: '#0F161E', color: '#fff' }}>
                {name === 'All' ? 'All Sanctuaries' : name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <h2 style={{ fontSize: '22px', fontWeight: 800, marginBottom: '16px', color: '#fff' }}>
        Active Animal Medical &amp; Nutrition Bills ({filteredBills.length})
      </h2>

      {filteredBills.length === 0 ? (
        <div className="glass-card" style={{ padding: '28px 24px', textAlign: 'center', color: 'rgba(255,255,255,0.65)', marginBottom: '40px' }}>
          No active bills match these filters.{' '}
          <button
            type="button"
            className="ui-chip ui-chip-active"
            style={{ marginLeft: '8px' }}
            onClick={() => {
              setUrgencyFilter('All');
              setSanctuaryFilter('All');
            }}
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '20px',
            marginBottom: '48px',
          }}
        >
          {filteredBills.map(bill => {
            const pct = Math.max(0, Math.min(100, Number(bill.fundedPercent || 0)));
            return (
              <div
                key={bill.id}
                className="glass-card"
                style={{
                  borderColor: 'rgba(255,107,139,0.22)',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <span style={{ fontSize: '36px' }}>{bill.speciesEmoji}</span>
                  <span
                    style={{
                      background: bill.urgentLevel === 'Immediate' ? 'rgba(255,107,139,0.22)' : 'rgba(242,201,76,0.16)',
                      color: bill.urgentLevel === 'Immediate' ? '#FF6B8B' : '#F2C94C',
                      fontSize: '11px',
                      fontWeight: 800,
                      padding: '4px 10px',
                      borderRadius: '10px',
                    }}
                  >
                    {bill.urgentLevel} · {bill.billCategory}
                  </span>
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#fff', marginBottom: '4px' }}>
                  {bill.animalName} — {bill.billTitle}
                </h3>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', marginBottom: '10px' }}>
                  {bill.sanctuaryFlag} {bill.sanctuaryName} · {bill.sanctuaryLocation}
                </p>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.75)', lineHeight: 1.5, flex: 1, marginBottom: '14px' }}>
                  {bill.story}
                </p>
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '5px', color: '#8E8E93' }}>
                    <span>Funded</span>
                    <span style={{ color: '#38EF7D', fontWeight: 800 }}>{pct}%</span>
                  </div>
                  <div
                    className="rescue-progress-track"
                    role="progressbar"
                    aria-valuenow={pct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${bill.animalName} funding progress`}
                  >
                    <div className="rescue-progress-fill" style={{ width: `${pct}%` }} />
                  </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                  <div style={{ whiteSpace: 'nowrap' }}>
                    <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>Bill Amount: </span>
                    <span style={{ fontSize: '18px', fontWeight: 900, color: '#38EF7D' }}>
                      ${Number(bill.totalBillAmount).toFixed(2).replace(/\.00$/, '')}
                    </span>
                  </div>
                  <RescueSponsorButton
                    billId={bill.id}
                    title={`${bill.animalName}: ${bill.billTitle}`}
                    sanctuaryName={bill.sanctuaryName}
                    amountUsd={Number(bill.totalBillAmount)}
                    accentColor="#FF6B8B"
                    textColor="#fff"
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      <h2 style={{ fontSize: '22px', fontWeight: 800, marginBottom: '16px', color: '#fff' }}>
        Verified Partner Sanctuaries ({filteredSanctuaries.length})
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(360px, 100%), 1fr))', gap: '20px' }}>
        {filteredSanctuaries.map(rescue => (
          <div
            key={rescue.id}
            className="glass-card"
            style={{
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{ fontSize: '40px', marginBottom: '12px' }}>{rescue.emoji}</div>
            <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '12px', marginBottom: '4px' }}>
              {rescue.location} · {rescue.residents} residents
            </span>
            <h3 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '6px', color: '#fff' }}>
              {rescue.name}
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '13px', lineHeight: '1.4', marginBottom: '14px', flex: '1' }}>
              {rescue.tagline}
            </p>
            <div style={{ background: 'rgba(255,255,255,0.06)', padding: '10px', borderRadius: '10px', marginBottom: '16px', fontSize: '12px' }}>
              <span style={{ color: '#F2C94C', fontWeight: 700 }}>Urgent Need: </span>
              <span style={{ color: 'rgba(255,255,255,0.8)' }}>{rescue.urgentNeed}</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
              <div style={{ whiteSpace: 'nowrap' }}>
                <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>Sponsor Meal: </span>
                <span style={{ fontSize: '18px', fontWeight: 900, color: '#38EF7D' }}>${rescue.mealCost}</span>
              </div>
              <RescueSponsorButton
                billId={rescue.id}
                title={`Meal Support — ${rescue.name}`}
                sanctuaryName={rescue.name}
                amountUsd={rescue.mealCost}
                label={`Donate $${rescue.mealCost} →`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
