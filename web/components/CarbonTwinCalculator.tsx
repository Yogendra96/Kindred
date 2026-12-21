'use client';

import React, { useMemo, useState } from 'react';
import { ForkKnife, Bicycle, AirplaneTilt, Leaf, Tree, PawPrint, ArrowCounterClockwise } from '@phosphor-icons/react';

export function CarbonTwinCalculator() {
  const [plantMealsPerWeek, setPlantMealsPerWeek] = useState(14);
  const [commuteKmPerWeek, setCommuteKmPerWeek] = useState(80);
  const [flightsAvoidedPerYear, setFlightsAvoidedPerYear] = useState(2);

  const metrics = useMemo(() => {
    // Grounded average lifecycle delta estimates:
    // - ~1.8 kg CO2e saved per meat-based meal swapped to plant-based
    // - ~0.19 kg CO2e saved per passenger-km shifted off solo ICE car
    // - ~450 kg CO2e saved per short/medium round-trip flight avoided
    const foodKg = plantMealsPerWeek * 52 * 1.8;
    const transitKg = commuteKmPerWeek * 52 * 0.19;
    const flightKg = flightsAvoidedPerYear * 450;
    const totalKg = foodKg + transitKg + flightKg;
    const totalTons = totalKg / 1000;
    // Mature tree absorbs ~22 kg CO2e / yr
    const treesEquivalent = Math.round(totalKg / 22);
    // ~0.35 farmed animals spared per plant-based meal-day equivalent (conservative ~18/wk => ~320/yr)
    const animalsSpared = Math.round((plantMealsPerWeek / 21) * 365);
    const esgScore = Math.min(99, Math.max(42, Math.round(48 + totalTons * 9.5)));
    const dailyTargetKg = Math.max(1.8, Number((14.2 - totalTons * 2.1).toFixed(1)));

    return {
      foodTons: (foodKg / 1000).toFixed(2),
      transitTons: (transitKg / 1000).toFixed(2),
      flightTons: (flightKg / 1000).toFixed(2),
      totalTons: totalTons.toFixed(2),
      treesEquivalent,
      animalsSpared,
      esgScore,
      dailyTargetKg: dailyTargetKg.toFixed(1),
      foodPct: totalKg > 0 ? Math.round((foodKg / totalKg) * 100) : 0,
      transitPct: totalKg > 0 ? Math.round((transitKg / totalKg) * 100) : 0,
      flightPct: totalKg > 0 ? Math.round((flightKg / totalKg) * 100) : 0,
    };
  }, [plantMealsPerWeek, commuteKmPerWeek, flightsAvoidedPerYear]);

  const handleReset = () => {
    setPlantMealsPerWeek(14);
    setCommuteKmPerWeek(80);
    setFlightsAvoidedPerYear(2);
  };

  return (
    <div style={{ marginBottom: '32px' }}>
      {/* Live Projected Summary Bar */}
      <div
        className="glass-card"
        style={{
          padding: '24px 28px',
          marginBottom: '20px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
          gap: '20px',
          textAlign: 'center',
        }}
        aria-live="polite"
      >
        <div>
          <div style={{ fontSize: '30px', fontWeight: 800, color: '#38EF7D' }}>-{metrics.totalTons} t</div>
          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.58)', fontWeight: 700 }}>Annual CO₂e Saved</div>
        </div>
        <div>
          <div style={{ fontSize: '30px', fontWeight: 800, color: '#00B4DB', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Tree size={22} weight="duotone" />
            <span>{metrics.treesEquivalent}</span>
          </div>
          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.58)', fontWeight: 700 }}>Trees Equivalent / Yr</div>
        </div>
        <div>
          <div style={{ fontSize: '30px', fontWeight: 800, color: '#FF6B8B', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <PawPrint size={22} weight="duotone" />
            <span>{metrics.animalsSpared}</span>
          </div>
          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.58)', fontWeight: 700 }}>Animal Lives Spared / Yr</div>
        </div>
        <div>
          <div style={{ fontSize: '30px', fontWeight: 800, color: '#F2C94C' }}>{metrics.esgScore} / 100</div>
          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.58)', fontWeight: 700 }}>Simulated ESG Rating</div>
        </div>
      </div>

      {/* Interactive Sliders */}
      <div className="glass-card" style={{ padding: '26px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <Leaf size={18} weight="duotone" color="#38EF7D" />
              <span>Interactive Impact Simulator</span>
            </h2>
            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', marginTop: '3px' }}>
              Slide each habit to watch your annual savings, trees equivalent, and daily target ceiling ({metrics.dailyTargetKg} kg/day) update live.
            </p>
          </div>
          <button
            type="button"
            className="ui-chip"
            onClick={handleReset}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          >
            <ArrowCounterClockwise size={13} weight="bold" />
            <span>Reset</span>
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Food Slider */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', gap: '12px' }}>
              <label htmlFor="twin-meals" style={{ fontSize: '14px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <ForkKnife size={16} weight="duotone" color="#38EF7D" />
                <span>Plant-based meals per week</span>
              </label>
              <span style={{ fontSize: '13px', fontWeight: 800, color: '#38EF7D' }}>
                {plantMealsPerWeek} meals · -{metrics.foodTons} t/yr
              </span>
            </div>
            <input
              id="twin-meals"
              type="range"
              min={0}
              max={21}
              step={1}
              value={plantMealsPerWeek}
              onChange={e => setPlantMealsPerWeek(Number(e.target.value))}
              className="twin-slider twin-slider-green"
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'rgba(255,255,255,0.45)', marginTop: '4px' }}>
              <span>0 / wk</span>
              <span>Full plant-based (21 / wk)</span>
            </div>
          </div>

          {/* Transit Slider */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', gap: '12px' }}>
              <label htmlFor="twin-commute" style={{ fontSize: '14px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <Bicycle size={16} weight="duotone" color="#00B4DB" />
                <span>Car commute km/wk switched to rail, bike, or EV</span>
              </label>
              <span style={{ fontSize: '13px', fontWeight: 800, color: '#00B4DB' }}>
                {commuteKmPerWeek} km · -{metrics.transitTons} t/yr
              </span>
            </div>
            <input
              id="twin-commute"
              type="range"
              min={0}
              max={300}
              step={10}
              value={commuteKmPerWeek}
              onChange={e => setCommuteKmPerWeek(Number(e.target.value))}
              className="twin-slider twin-slider-blue"
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'rgba(255,255,255,0.45)', marginTop: '4px' }}>
              <span>0 km</span>
              <span>300 km / wk</span>
            </div>
          </div>

          {/* Flights Slider */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', gap: '12px' }}>
              <label htmlFor="twin-flights" style={{ fontSize: '14px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <AirplaneTilt size={16} weight="duotone" color="#A78BFA" />
                <span>Short-haul round-trip flights avoided per year</span>
              </label>
              <span style={{ fontSize: '13px', fontWeight: 800, color: '#A78BFA' }}>
                {flightsAvoidedPerYear} flights · -{metrics.flightTons} t/yr
              </span>
            </div>
            <input
              id="twin-flights"
              type="range"
              min={0}
              max={10}
              step={1}
              value={flightsAvoidedPerYear}
              onChange={e => setFlightsAvoidedPerYear(Number(e.target.value))}
              className="twin-slider twin-slider-purple"
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'rgba(255,255,255,0.45)', marginTop: '4px' }}>
              <span>0 flights</span>
              <span>10 flights / yr</span>
            </div>
          </div>
        </div>

        {/* Share Breakdown Bar */}
        <div style={{ marginTop: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'rgba(255,255,255,0.58)', marginBottom: '6px' }}>
            <span>Food {metrics.foodPct}%</span>
            <span>Transit {metrics.transitPct}%</span>
            <span>Flights {metrics.flightPct}%</span>
          </div>
          <div style={{ height: '8px', borderRadius: '999px', overflow: 'hidden', display: 'flex', background: 'rgba(255,255,255,0.08)' }}>
            <div style={{ width: `${metrics.foodPct}%`, background: '#38EF7D', transition: 'width 0.2s ease' }} />
            <div style={{ width: `${metrics.transitPct}%`, background: '#00B4DB', transition: 'width 0.2s ease' }} />
            <div style={{ width: `${metrics.flightPct}%`, background: '#A78BFA', transition: 'width 0.2s ease' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
