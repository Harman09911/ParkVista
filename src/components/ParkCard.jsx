import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, ArrowRight, Clock } from 'lucide-react';
import { ParkContext } from '../context/ParkContext';

const ParkCard = ({ park }) => {
  const { isFavorite, toggleFavorite } = useContext(ParkContext);
  const favorited = isFavorite(park.id);

  // Extract first image
  const mainImage = park.images?.[0]?.url || 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=600';
  const mainImageAlt = park.images?.[0]?.altText || park.fullName;

  return (
    <article className="park-card animate-slide-up">
      {/* Image Area */}
      <div className="park-card-image-wrapper">
        <img 
          src={mainImage} 
          alt={mainImageAlt} 
          className="park-card-img" 
          loading="lazy"
        />
        {/* Favorite Button Overlay */}
        <div className="park-card-overlay">
          <button 
            onClick={() => toggleFavorite(park.id)} 
            className={`btn-icon-only ${favorited ? 'btn-favorite' : ''}`}
            aria-label={favorited ? `Remove ${park.fullName} from favorites` : `Add ${park.fullName} to favorites`}
            title={favorited ? "Remove from Favorites" : "Add to Favorites"}
          >
            <Heart size={20} fill={favorited ? '#EF4444' : 'none'} />
          </button>
        </div>
        {/* Status Badge */}
        <span className={`park-card-status ${park.status === 'Open' ? 'open' : 'closed'}`}>
          <Clock size={12} />
          {park.status || 'Open'}
        </span>
      </div>

      {/* Content Area */}
      <div className="park-card-content">
        <div className="park-card-location">
          <MapPin size={14} style={{ color: 'var(--secondary-color)' }} />
          <span>{park.states.split(',').join(', ')}</span>
        </div>

        <h3 className="park-card-title">{park.fullName}</h3>

        <p className="park-card-desc">{park.description}</p>

        {/* Tags */}
        <div className="park-card-tags">
          {park.activities.slice(0, 3).map((activity, index) => (
            <span key={index} className="tag-badge">
              {activity}
            </span>
          ))}
          {park.activities.length > 3 && (
            <span className="tag-badge" style={{ color: 'var(--secondary-color)' }}>
              +{park.activities.length - 3} more
            </span>
          )}
        </div>

        {/* Card Footer Actions */}
        <div className="park-card-footer">
          <Link 
            to={`/park/${park.id}`} 
            className="btn btn-gradient" 
            style={{ width: '100%', padding: '0.6rem 1.2rem', fontSize: '0.9rem' }}
          >
            <span>Explore Details</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ParkCard;
