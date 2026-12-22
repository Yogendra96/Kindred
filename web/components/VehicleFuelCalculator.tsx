'use client';

import React, { useMemo, useState } from 'react';
import { Car, GasPump, Wrench, Bluetooth } from '@phosphor-icons/react';

type VehiclePresetId = 'petrol-car' | 'diesel-car' | 'motorbike' | 'hybrid' | 'ev';

interface VehiclePreset {
  id: VehiclePresetId;
  label: string;
  co2PerUnit: number;
  unitLabel: string;
  defaultEfficiency: number;
  priceInr: number;
  priceUsd: number;
}

const PRESETS: VehiclePreset[] = [
  { id: 'petrol-car', label: 'Petrol Car', co2PerUnit: 2.31, unitLabel: 'km/L', defaultEfficiency: 15, priceInr: 102, priceUsd: 0.95 },
  { id: 'diesel-car', label: 'Diesel Car', co2PerUnit: 2.68, unitLabel: 'km/L', defaultEfficiency: 19, priceInr: 90, priceUsd: 1.05 },
  { id: 'motorbike', label: 'Motorbike', co2PerUnit: 2.31, unitLabel: 'km/L', defaultEfficiency: 45, priceInr: 102, priceUsd: 0.95 },
  { id: 'hybrid', label: 'Hybrid', co2PerUnit: 2.31, unitLabel: 'km/L', defaultEfficiency: 23, priceInr: 102, priceUsd: 0.95 },
  { id: 'ev', label: 'EV', co2PerUnit: 0.45, unitLabel: 'km/kWh', defaultEfficiency: 6.5, priceInr: 8, priceUsd: 0.16 },
];

export function VehicleFuelCalculator() {
  const [presetId, setPresetId] = useState<VehiclePresetId>('petrol-car');
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [monthlySpend, setMonthlySpend] = useState(4500);
  const [shiftPercent, setShiftPercent] = useState(25);
  const [tyresMaintained, setTyresMaintained] = useState(true);

  const preset = PRESETS.find(p => p.id === presetId) ?? PRESETS[0];

  const handleCurrencyChange = (next: 'INR' | 'USD') => {
    if (next === currency) return;
    setCurrency(next);
    setMonthlySpend(next === 'INR' ? 4500 : 120);
  };

  const results = useMemo(() => {
    const unitPrice = currency === 'INR' ? preset.priceInr : preset.priceUsd;
    const unitsPerMonth = monthlySpend / unitPrice;
    const monthlyKm = unitsPerMonth * preset.defaultEfficiency;
    const upkeepFactor = tyresMaintained ? 0.95 : 1.0;
    const monthlyCo2Kg = unitsPerMonth * preset.co2PerUnit * upkeepFactor;
    const annualCo2Kg = monthlyCo2Kg * 12;
    const moneySavedYr = monthlySpend * 12 * (shiftPercent / 100);
    const co2SavedKgYr = annualCo2Kg * (shiftPercent / 100);
    const maintenanceBonusKgYr = tyresMaintained ? (unitsPerMonth * preset.co2PerUnit * 0.05 * 12) : 0;

    return {
      monthlyKm: Math.round(monthlyKm),
      annualTons: (annualCo2Kg / 1000).toFixed(2),
      moneySavedYr: Math.round(moneySavedYr),
      co2SavedTonsYr: (co2SavedKgYr / 1000).toFixed(2),
      maintenanceBonusKgYr: Math.round(maintenanceBonusKgYr),
    };
  }, [preset, currency, monthlySpend, shiftPercent, tyresMaintained]);

  const symbol = currency === 'INR' ? '₹' : '$';
  const maxSpend = currency === 'INR' ? 15000 : 500;
  const spendStep = currency === 'INR' ? 250 : 10;

  return (
    <div className="glass-card" style={{ padding: '26px', marginBottom: '32px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '18px' }}>
        <div>
          <h2 style={{ fontSize: '18px', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <GasPump size={18} weight="duotone" color="#F2C94C" />
            <span>Vehicle &amp; Fuel Spend Estimator</span>
          </h2>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', marginTop: '3px' }}>
            Mirror of Kindred&apos;s offline Garage &amp; Trips tracker — pair your vehicle, see real CO₂e &amp; fuel spend savings.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '6px' }}>
          {(['INR', 'USD'] as const).map(cur => (
            <button
              key={cur}
              type="button"
              className={`ui-chip${currency === cur ? ' ui-chip-active' : ''}`}
              aria-pressed={currency === cur}
              onClick={() => handleCurrencyChange(cur)}
            >
              {cur === 'INR' ? '₹ INR' : '$ USD'}
            </button>
          ))}
        </div>
      </div>

      {/* Vehicle Preset Chips */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
        {PRESETS.map(p => (
          <button
            key={p.id}
            type="button"
            className={`ui-chip${presetId === p.id ? ' ui-chip-active' : ''}`}
            aria-pressed={presetId === p.id}
            onClick={() => setPresetId(p.id)}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          >
            <Car size={13} weight="duotone" />
            <span>{p.label}</span>
          </button>
        ))}
      </div>

      {/* Sliders */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', marginBottom: '20px' }}>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', gap: '10px' }}>
            <label htmlFor="fuel-spend" style={{ fontSize: '14px', fontWeight: 700 }}>
              Monthly fuel / charging spend
            </label>
            <span style={{ fontSize: '13px', fontWeight: 800, color: '#F2C94C' }}>
              {symbol}{monthlySpend.toLocaleString()} (~{results.monthlyKm.toLocaleString()} km/mo @ {preset.defaultEfficiency} {preset.unitLabel})
            </span>
          </div>
          <input
            id="fuel-spend"
            type="range"
            min={0}
            max={maxSpend}
            step={spendStep}
            value={monthlySpend}
            onChange={e => setMonthlySpend(Number(e.target.value))}
            className="twin-slider twin-slider-green"
          />
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', gap: '10px' }}>
            <label htmlFor="shift-percent" style={{ fontSize: '14px', fontWeight: 700 }}>
              Trips shifted to bike, rail, or carpool
            </label>
            <span style={{ fontSize: '13px', fontWeight: 800, color: '#38EF7D' }}>
              {shiftPercent}% shifted
            </span>
          </div>
          <input
            id="shift-percent"
            type="range"
            min={0}
            max={100}
            step={5}
            value={shiftPercent}
            onChange={e => setShiftPercent(Number(e.target.value))}
            className="twin-slider twin-slider-blue"
          />
        </div>

        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '13px', color: 'rgba(255,255,255,0.82)' }}>
          <input
            type="checkbox"
            checked={tyresMaintained}
            onChange={e => setTyresMaintained(e.target.checked)}
            style={{ accentColor: '#38EF7D', width: '16px', height: '16px' }}
          />
          <Wrench size={15} weight="duotone" color="#38EF7D" />
          <span>
            Tyre pressure, PUC &amp; air filter kept current (~5% less fuel burn — saves ~{results.maintenanceBonusKgYr} kg CO₂/yr)
          </span>
        </label>
      </div>

      {/* Live Output Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '12px',
          background: 'rgba(8,12,16,0.45)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '16px',
          padding: '16px',
          textAlign: 'center',
        }}
        aria-live="polite"
      >
        <div>
          <div style={{ fontSize: '24px', fontWeight: 800, color: '#FFFFFF' }}>{results.annualTons} t</div>
          <div style={{ fontSize: '11.5px', color: 'rgba(255,255,255,0.58)' }}>Annual Vehicle CO₂e</div>
        </div>
        <div>
          <div style={{ fontSize: '24px', fontWeight: 800, color: '#38EF7D' }}>-{results.co2SavedTonsYr} t</div>
          <div style={{ fontSize: '11.5px', color: 'rgba(255,255,255,0.58)' }}>CO₂ Saved / Yr</div>
        </div>
        <div>
          <div style={{ fontSize: '24px', fontWeight: 800, color: '#F2C94C' }}>
            {symbol}{results.moneySavedYr.toLocaleString()}
          </div>
          <div style={{ fontSize: '11.5px', color: 'rgba(255,255,255,0.58)' }}>Fuel Money Saved / Yr</div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '14px', fontSize: '12px', color: 'rgba(255,255,255,0.55)' }}>
        <Bluetooth size={14} weight="duotone" color="#00B4DB" />
        <span>On mobile, Kindred logs trips &amp; fuel spend 100% offline with optional Bluetooth car/helmet trigger support.</span>
      </div>
    </div>
  );
}
