import React from 'react';

export default function BioProfileLoading() {
  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', padding: '40px 24px' }} aria-busy="true" aria-label="Loading profile card">
      <div className="glass-card" style={{ padding: '32px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px', marginBottom: '20px' }}>
        <div className="skeleton-block" style={{ width: '88px', height: '88px', borderRadius: '50%' }} />
        <div className="skeleton-block" style={{ width: '210px', height: '28px', borderRadius: '10px' }} />
        <div className="skeleton-block" style={{ width: '160px', height: '16px', borderRadius: '6px' }} />
        <div className="skeleton-block" style={{ width: '90%', height: '42px', borderRadius: '10px', marginTop: '6px' }} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', width: '100%', marginTop: '12px' }}>
          {[1, 2, 3].map(i => (
            <div key={i} className="skeleton-block" style={{ height: '66px', borderRadius: '14px' }} />
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="skeleton-block" style={{ width: '100%', height: '58px', borderRadius: '16px' }} />
        ))}
      </div>
    </div>
  );
}
