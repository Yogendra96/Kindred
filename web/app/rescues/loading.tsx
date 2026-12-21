import React from 'react';

export default function RescuesLoading() {
  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 24px' }} aria-busy="true" aria-label="Loading animal rescues">
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '40px', gap: '12px' }}>
        <div className="skeleton-block" style={{ width: '210px', height: '24px', borderRadius: '999px' }} />
        <div className="skeleton-block" style={{ width: 'min(360px, 85%)', height: '42px', borderRadius: '12px' }} />
        <div className="skeleton-block" style={{ width: 'min(520px, 92%)', height: '18px', borderRadius: '8px' }} />
      </div>

      <div className="skeleton-block" style={{ width: '100%', height: '118px', borderRadius: '20px', marginBottom: '36px' }} />

      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        {[1, 2, 3].map(i => (
          <div key={i} className="skeleton-block" style={{ width: '96px', height: '34px', borderRadius: '999px' }} />
        ))}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px',
          marginBottom: '48px',
        }}
      >
        {[1, 2, 3].map(card => (
          <div key={card} className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="skeleton-block" style={{ width: '40px', height: '40px', borderRadius: '12px' }} />
              <div className="skeleton-block" style={{ width: '112px', height: '22px', borderRadius: '999px' }} />
            </div>
            <div className="skeleton-block" style={{ width: '80%', height: '22px', borderRadius: '8px' }} />
            <div className="skeleton-block" style={{ width: '60%', height: '14px', borderRadius: '6px' }} />
            <div className="skeleton-block" style={{ width: '100%', height: '48px', borderRadius: '8px' }} />
            <div className="skeleton-block" style={{ width: '100%', height: '8px', borderRadius: '999px', marginTop: '4px' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px' }}>
              <div className="skeleton-block" style={{ width: '90px', height: '24px', borderRadius: '8px' }} />
              <div className="skeleton-block" style={{ width: '128px', height: '38px', borderRadius: '12px' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
