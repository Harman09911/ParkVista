import React from 'react';
import { Calendar, Clock, DollarSign, Edit2, Trash2, ClipboardList } from 'lucide-react';

const TripCard = ({ trip, onEdit, onDelete }) => {
  const formatDate = (dateStr) => {
    try {
      const options = { year: 'numeric', month: 'long', day: 'numeric' };
      return new Date(dateStr + 'T00:00:00').toLocaleDateString(undefined, options);
    } catch {
      return dateStr;
    }
  };

  return (
    <article className="trip-card animate-slide-up">
      {/* Header */}
      <div className="trip-card-header">
        <div>
          <span 
            style={{ 
              fontSize: '0.75rem', 
              fontWeight: 700, 
              color: 'var(--secondary-color)',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}
          >
            National Park Itinerary
          </span>
          <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-color)', marginTop: '0.15rem' }}>
            {trip.parkName}
          </h3>
        </div>
        
        {/* Actions */}
        <div className="trip-card-actions">
          <button 
            onClick={() => onEdit(trip)} 
            className="btn-icon-only"
            title="Edit Plan"
            aria-label={`Edit plan for ${trip.parkName}`}
          >
            <Edit2 size={16} />
          </button>
          <button 
            onClick={() => onDelete(trip.id)} 
            className="btn-icon-only btn-favorite"
            title="Delete Plan"
            aria-label={`Delete plan for ${trip.parkName}`}
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Meta Grid */}
      <div className="trip-card-meta">
        <div className="meta-item">
          <Calendar size={16} style={{ color: 'var(--secondary-color)' }} />
          <span>{formatDate(trip.date)}</span>
        </div>
        <div className="meta-item">
          <Clock size={16} style={{ color: 'var(--secondary-color)' }} />
          <span>{trip.days} {trip.days === 1 ? 'Day' : 'Days'}</span>
        </div>
        <div className="meta-item" style={{ gridColumn: 'span 2' }}>
          <DollarSign size={16} style={{ color: 'var(--secondary-color)' }} />
          <span>Estimated Budget: <strong>${trip.budget.toLocaleString()} USD</strong></span>
        </div>
      </div>

      {/* Activities list */}
      {trip.activities && trip.activities.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-light)' }}>
            Planned Activities
          </span>
          <div className="chips-container">
            {trip.activities.map((act) => (
              <span key={act} className="tag-badge" style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem' }}>
                {act}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Notes */}
      {trip.notes && (
        <div 
          style={{ 
            marginTop: '0.25rem', 
            paddingTop: '0.75rem', 
            borderTop: '1px solid var(--border-color)',
            display: 'flex',
            gap: '0.5rem',
            color: 'var(--text-muted)',
            fontSize: '0.85rem'
          }}
        >
          <ClipboardList size={16} style={{ flexShrink: 0, marginTop: '0.1rem', color: 'var(--text-light)' }} />
          <p style={{ fontStyle: 'italic', wordBreak: 'break-word' }}>
            &ldquo;{trip.notes}&rdquo;
          </p>
        </div>
      )}
    </article>
  );
};

export default TripCard;
