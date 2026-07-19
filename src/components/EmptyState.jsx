import React from 'react';

const EmptyState = ({ icon: Icon, title, message, actionText, onAction }) => {
  return (
    <div className="empty-state-container animate-fade-in">
      <div className="empty-state-icon">
        {Icon && <Icon size={40} style={{ color: 'var(--primary-color)' }} />}
      </div>
      <h3 style={{ fontSize: '1.5rem', color: 'var(--primary-color)', fontFamily: 'var(--font-heading)' }}>
        {title}
      </h3>
      <p style={{ color: 'var(--text-muted)', maxWidth: '400px', margin: '0 auto' }}>
        {message}
      </p>
      {actionText && onAction && (
        <button 
          onClick={onAction} 
          className="btn btn-gradient"
          style={{ marginTop: '0.5rem' }}
        >
          {actionText}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
