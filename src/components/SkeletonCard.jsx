import React from 'react';

const SkeletonCard = () => {
  return (
    <div className="skeleton-card">
      <div className="skeleton skeleton-image" />
      <div className="skeleton-text-container">
        <div className="skeleton skeleton-title" style={{ height: '1.25rem', width: '40%' }} />
        <div className="skeleton skeleton-title" style={{ height: '1.75rem', width: '80%', margin: '0.25rem 0' }} />
        <div className="skeleton skeleton-desc" style={{ marginTop: '0.5rem' }} />
        <div className="skeleton skeleton-desc" />
        <div className="skeleton skeleton-desc-short" />
        <div className="skeleton-footer" style={{ marginTop: 'auto', display: 'flex', gap: '0.5rem' }}>
          <div className="skeleton" style={{ height: '2.5rem', width: '100%', borderRadius: '12px' }} />
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
