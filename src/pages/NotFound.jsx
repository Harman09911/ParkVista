import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Compass, Compass as LostIcon } from 'lucide-react';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="container flex-center animate-fade-in" style={{ minHeight: '80vh', flexDirection: 'column', gap: '2rem', textAlign: 'center' }}>
      {/* Nature Inspired Lost Icon */}
      <div 
        className="animate-float" 
        style={{ 
          width: '120px', 
          height: '120px', 
          borderRadius: '50%', 
          background: 'var(--highlight-bg)', 
          color: 'var(--primary-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 'var(--shadow-lg)'
        }}
      >
        <LostIcon size={64} className="logo-leaf" style={{ animationDuration: '5s' }} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <span 
          style={{ 
            fontSize: '0.85rem', 
            fontWeight: 700, 
            color: 'var(--secondary-color)', 
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }}
        >
          404 Page Error
        </span>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--primary-color)', fontFamily: 'var(--font-heading)' }}>
          Strayed Off the Trail
        </h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: '460px', margin: '0 auto', fontSize: '1rem', lineHeight: '1.6' }}>
          It seems you have wandered off the marked trail into uncharted wilderness. The page you are looking for is currently unavailable or has been relocated.
        </p>
      </div>

      <button onClick={() => navigate('/')} className="btn btn-gradient">
        <Compass size={18} />
        <span>Return to Base Camp</span>
      </button>
    </div>
  );
};

export default NotFound;
