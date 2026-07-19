import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Heart, 
  MapPin, 
  Clock, 
  DollarSign, 
  Compass, 
  Phone, 
  Map, 
  Info, 
  Share2, 
  Copy, 
  Printer, 
  Check, 
  Images,
  AlertCircle 
} from 'lucide-react';
import { ParkContext } from '../context/ParkContext';
import { fetchParkById } from '../services/api';
import WeatherWidget from '../components/WeatherWidget';

const Details = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite, showToast } = useContext(ParkContext);

  const [park, setPark] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Track copy status internally to show check icon briefly
  const [isCopied, setIsCopied] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    const loadParkDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchParkById(id);
        setPark(data);
      } catch (err) {
        setError(err.message || 'Could not load park details.');
      } finally {
        setLoading(false);
      }
    };
    
    if (id) {
      loadParkDetails();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="container flex-center" style={{ minHeight: '80vh', flexDirection: 'column', gap: '1.5rem' }}>
        <div className="spinner" />
        <p style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Gathering details from the wilderness...</p>
      </div>
    );
  }

  if (error || !park) {
    return (
      <div className="container flex-center" style={{ minHeight: '80vh', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ color: 'var(--danger-text)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.25rem', fontWeight: 600 }}>
          <AlertCircle size={24} />
          <span>Error Loading Details</span>
        </div>
        <p style={{ color: 'var(--text-muted)', maxWidth: '400px', textAlign: 'center' }}>
          {error || 'The requested national park details could not be found or loaded.'}
        </p>
        <button onClick={() => navigate('/explore')} className="btn btn-gradient">
          <ArrowLeft size={16} />
          <span>Back to Explore</span>
        </button>
      </div>
    );
  }

  const favorited = isFavorite(park.id);

  // Dynamic share trigger
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Discover ${park.fullName} on ParkVista`,
          text: `Explore operating hours, weather updates, and trip details for ${park.fullName}`,
          url: window.location.href,
        });
        showToast('Link shared successfully!', 'success');
      } catch (err) {
        // Ignored or cancelled
      }
    } else {
      // Fallback copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      showToast('Link copied to clipboard!', 'success');
    }
  };

  // Copy full information
  const handleCopyInfo = () => {
    const textInfo = `
Park: ${park.fullName}
States: ${park.states}
Description: ${park.description}
Hours: ${park.operatingHours}
Fees: ${park.entranceFees}
Directions: ${park.directionsInfo}
Contact: ${park.contacts}
    `.trim();

    navigator.clipboard.writeText(textInfo);
    setIsCopied(true);
    showToast('Park information copied!', 'success');
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Print trigger
  const handlePrint = () => {
    window.print();
  };

  // Maps Link helper
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(park.fullName)}+${park.latitude},${park.longitude}`;

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '5rem' }}>
      {/* Banner Section */}
      <section className="details-banner">
        <img 
          src={park.images[activeImageIndex]?.url || park.images[0].url} 
          alt={park.images[activeImageIndex]?.altText || park.fullName} 
          className="details-banner-img animate-fade-in"
          style={{ key: activeImageIndex }} // Key trick to re-trigger image transition
        />
        <div className="details-banner-overlay">
          <div className="container details-header-content">
            <button 
              onClick={() => navigate(-1)} 
              className="btn btn-white" 
              style={{ alignSelf: 'flex-start', padding: '0.5rem 1rem', fontSize: '0.85rem' }}
            >
              <ArrowLeft size={16} />
              <span>Back</span>
            </button>
            <span className="details-state-badge">
              {park.designation || 'National Park'} &bull; {park.states.split(',').join(', ')}
            </span>
            <h1 className="details-title">{park.fullName}</h1>
          </div>
        </div>
      </section>

      {/* Main & Sidebar Layout Grid */}
      <section className="container details-layout">
        {/* Main Column */}
        <main className="details-main">
          {/* Section 1: Overview */}
          <div>
            <h2 style={{ color: 'var(--primary-color)', fontSize: '1.75rem', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>
              Overview
            </h2>
            <p style={{ color: 'var(--text-main)', fontSize: '1.05rem', lineHeight: '1.75' }}>
              {park.description}
            </p>
          </div>

          {/* Section 2: Image Gallery */}
          {park.images.length > 0 && (
            <div>
              <h3 className="widget-title" style={{ borderBottom: 'none', paddingBottom: 0, marginBottom: '1rem' }}>
                <Images size={18} />
                <span>Photo Gallery</span>
              </h3>
              <div className="gallery-grid">
                {park.images.map((img, index) => (
                  <div 
                    key={index} 
                    className={`gallery-img-container ${activeImageIndex === index ? 'glass-panel' : ''}`}
                    onClick={() => setActiveImageIndex(index)}
                    style={{ 
                      border: activeImageIndex === index ? '3px solid var(--secondary-color)' : 'none',
                      opacity: activeImageIndex === index ? 1 : 0.8 
                    }}
                    role="button"
                    tabIndex="0"
                    aria-label={`Show gallery image ${index + 1}`}
                  >
                    <img src={img.url} alt={img.altText} className="gallery-img" />
                  </div>
                ))}
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-light)', marginTop: '0.5rem', fontStyle: 'italic' }}>
                {park.images[activeImageIndex]?.caption || park.images[0]?.caption}
              </p>
            </div>
          )}

          {/* Section 3: Activities */}
          <div>
            <h3 className="widget-title" style={{ borderBottom: 'none', paddingBottom: 0, marginBottom: '1.2rem' }}>
              <Compass size={18} />
              <span>Available Activities & Themes</span>
            </h3>
            <div className="chips-container">
              {park.activities.map((act) => (
                <span key={act} className="filter-chip active">
                  {act}
                </span>
              ))}
            </div>
          </div>

          {/* Section 4: Fee & Directions */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem', borderTop: '1px solid var(--border-color)', paddingTop: '2rem' }}>
            <div>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary-color)', fontWeight: 700, marginBottom: '0.5rem' }}>
                <DollarSign size={18} style={{ color: 'var(--secondary-color)' }} />
                <span>Entrance Fees</span>
              </h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{park.entranceFees}</p>
            </div>

            <div>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary-color)', fontWeight: 700, marginBottom: '0.5rem' }}>
                <MapPin size={18} style={{ color: 'var(--secondary-color)' }} />
                <span>Directions & Travel</span>
              </h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>{park.directionsInfo}</p>
            </div>
          </div>
        </main>

        {/* Sidebar Column */}
        <aside className="details-sidebar">
          {/* Live Weather Widget */}
          {park.latitude && park.longitude ? (
            <WeatherWidget lat={park.latitude} lng={park.longitude} />
          ) : (
            <div className="sidebar-widget">
              <span style={{ fontStyle: 'italic', color: 'var(--text-light)' }}>Weather coordinates unavailable.</span>
            </div>
          )}

          {/* Details Sidebar Widgets (Operating Hours & Maps) */}
          <div className="sidebar-widget">
            <h4 className="widget-title">
              <Clock size={18} />
              <span>Operating Hours</span>
            </h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
              {park.operatingHours}
            </p>
          </div>

          {/* Map Link Box */}
          <div className="sidebar-widget" style={{ textAlign: 'center' }}>
            <h4 className="widget-title" style={{ textAlign: 'left' }}>
              <Map size={18} />
              <span>Geological Location</span>
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-light)', marginBottom: '1.25rem', textAlign: 'left' }}>
              Coordinates: {park.latitude?.toFixed(4)}° N, {Math.abs(park.longitude)?.toFixed(4)}° W
            </p>
            <a 
              href={mapLink} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-gradient"
              style={{ width: '100%' }}
            >
              <MapPin size={16} />
              <span>Navigate in Google Maps</span>
            </a>
          </div>

          {/* Action Tools (Favorites, Copy, Print, Share) */}
          <div className="sidebar-widget">
            <h4 className="widget-title">
              <Info size={18} />
              <span>Explorer Tools</span>
            </h4>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {/* Toggle Favorites Button */}
              <button 
                onClick={() => toggleFavorite(park.id)} 
                className={`btn ${favorited ? 'btn-favorite' : 'btn-outline'}`}
                style={{ width: '100%', justifyContent: 'flex-start' }}
              >
                <Heart size={16} fill={favorited ? '#EF4444' : 'none'} />
                <span>{favorited ? 'Remove Favorite' : 'Save to Favorites'}</span>
              </button>

              {/* Share */}
              <button 
                onClick={handleShare} 
                className="btn btn-outline" 
                style={{ width: '100%', justifyContent: 'flex-start', borderColor: 'var(--border-color)', color: 'var(--text-muted)' }}
              >
                <Share2 size={16} />
                <span>Share URL Link</span>
              </button>

              {/* Copy Full Info */}
              <button 
                onClick={handleCopyInfo} 
                className="btn btn-outline" 
                style={{ width: '100%', justifyContent: 'flex-start', borderColor: 'var(--border-color)', color: 'var(--text-muted)' }}
              >
                {isCopied ? <Check size={16} style={{ color: 'var(--secondary-color)' }} /> : <Copy size={16} />}
                <span>Copy Park Information</span>
              </button>

              {/* Print */}
              <button 
                onClick={handlePrint} 
                className="btn btn-outline" 
                style={{ width: '100%', justifyContent: 'flex-start', borderColor: 'var(--border-color)', color: 'var(--text-muted)' }}
              >
                <Printer size={16} />
                <span>Print Park Guide</span>
              </button>

              {/* Link directly to Trip Planner */}
              <Link 
                to={`/trip-planner?parkId=${park.id}`} 
                className="btn btn-gradient" 
                style={{ width: '100%' }}
              >
                <span>Schedule Itinerary</span>
              </Link>
            </div>
          </div>

          {/* Contact Details Widget */}
          <div className="sidebar-widget">
            <h4 className="widget-title">
              <Phone size={18} />
              <span>Contact Headquarters</span>
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
              {park.contacts}
            </p>
          </div>
        </aside>
      </section>
    </div>
  );
};

export default Details;
