import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, Compass, ShieldAlert, Trees, Heart, Landmark, Leaf, Map, Sun } from 'lucide-react';
import { ParkContext } from '../context/ParkContext';
import { FALLBACK_PARKS } from '../services/api';
import ParkCard from '../components/ParkCard';

const POPULAR_ACTIVITIES = [
  { name: "Hiking", icon: Compass, count: "12 Parks", desc: "Trek scenic trails and ascend peaks." },
  { name: "Camping", icon: Trees, count: "10 Parks", desc: "Sleep under a canopy of stars." },
  { name: "Climbing", icon: Map, count: "6 Parks", desc: "Conquer sheer granite faces." },
  { name: "Wildlife", icon: Leaf, count: "12 Parks", desc: "Observe animals in natural habitats." }
];

const ECO_FACTS = [
  {
    title: "Biodiversity Sanctuaries",
    desc: "National parks protect over 400 endangered species, serving as critical conservation hubs for biological ecosystems.",
    icon: Leaf
  },
  {
    title: "Eco-Heritage Preservation",
    desc: "Preserving geological wonders, archaeological ruins, and wild rivers that capture the historical journey of the earth.",
    icon: Landmark
  },
  {
    title: "Combatting Climate Change",
    desc: "Prismatic forests, coastal marshes, and grasslands sequester billions of tons of carbon dioxide, keeping our atmosphere clean.",
    icon: Trees
  }
];

const Home = () => {
  const [searchVal, setSearchVal] = useState('');
  const { addSearch, isFavorite, toggleFavorite } = useContext(ParkContext);
  const navigate = useNavigate();

  // Find featured park (Yellowstone) and popular parks (Yosemite, Grand Canyon, Zion)
  const featuredPark = FALLBACK_PARKS.find(p => p.featured) || FALLBACK_PARKS[0];
  const popularParks = FALLBACK_PARKS.filter(p => p.isPopular && p.id !== featuredPark.id).slice(0, 3);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchVal || !searchVal.trim()) return;
    addSearch(searchVal.trim());
    navigate(`/explore?search=${encodeURIComponent(searchVal.trim())}`);
  };

  return (
    <div className="home-page animate-fade-in">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-badge animate-slide-down">
              <Sun size={14} className="animate-pulse-subtle" />
              <span>Explore The Great Outdoors</span>
            </span>
            <h1 className="hero-title animate-slide-up">
              Discover the Majesty of <span>National Parks</span>
            </h1>
            <p className="hero-description animate-slide-up delay-100">
              Uncover hidden wonders, plan unforgettable hiking routes, track real-time weather conditions, and map out your next adventure.
            </p>

            {/* Search Bar */}
            <div className="hero-search-wrapper animate-slide-up delay-200">
              <form onSubmit={handleSearchSubmit} className="search-bar-container">
                <input
                  type="text"
                  placeholder="Search parks by name, state, activity..."
                  className="search-input-field"
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  aria-label="Search National Parks"
                />
                <button type="submit" className="btn btn-gradient" aria-label="Search">
                  <Search size={18} />
                  <span style={{ marginLeft: '0.2rem' }}>Search</span>
                </button>
              </form>
            </div>
          </div>

          {/* Animated Illustration */}
          <div className="hero-illustration animate-fade-in delay-200">
            <div className="illustration-svg-container">
              <svg viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Background Sky Grid */}
                <circle cx="250" cy="250" r="230" fill="url(#skyGradient)" />
                
                {/* Sun */}
                <circle cx="340" cy="180" r="35" fill="url(#sunGradient)" filter="url(#glow)" />

                {/* Clouds */}
                <g className="animate-float" style={{ animationDuration: '8s' }}>
                  <path d="M120 160 C 120 145, 140 140, 150 148 C 158 138, 182 138, 190 148 C 200 140, 220 145, 220 160 Z" fill="#FFFFFF" fillOpacity="0.7" />
                </g>
                <g className="animate-float" style={{ animationDuration: '12s', animationDelay: '-3s' }}>
                  <path d="M280 120 C 280 110, 295 105, 302 111 C 308 103, 325 103, 331 111 C 338 105, 352 110, 352 120 Z" fill="#FFFFFF" fillOpacity="0.5" />
                </g>

                {/* Mountains Back Layer */}
                <path d="M100 400 L 220 200 L 320 340 L 410 220 L 480 400 Z" fill="url(#mountainBackGradient)" />

                {/* Mountains Front Layer */}
                <path d="M50 420 L 160 260 L 270 380 L 370 240 L 450 420 Z" fill="url(#mountainFrontGradient)" />

                {/* Forest trees base */}
                <polygon points="120,400 135,360 150,400" fill="#14532d" />
                <polygon points="135,410 150,370 165,410" fill="#15803d" />
                <polygon points="260,390 275,350 290,390" fill="#047857" />
                <polygon points="280,400 300,340 320,400" fill="#065f46" />
                <polygon points="340,380 355,345 370,380" fill="#14532d" />

                {/* Birds */}
                <path d="M 180 120 Q 185 115 190 120 Q 195 115 200 120" stroke="#166534" strokeWidth="2" strokeLinecap="round" fill="none" />
                <path d="M 210 100 Q 213 96 216 100 Q 219 96 222 100" stroke="#166534" strokeWidth="1.5" strokeLinecap="round" fill="none" />

                {/* Ground Water Layer */}
                <path d="M 20 420 Q 250 450 480 420 L 480 480 L 20 480 Z" fill="url(#waterGradient)" />

                {/* SVG Definitions */}
                <defs>
                  <linearGradient id="skyGradient" x1="0" y1="0" x2="0" y2="500" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#ecfdf5" />
                    <stop offset="60%" stopColor="#d1fae5" />
                    <stop offset="100%" stopColor="#f8fafc" />
                  </linearGradient>
                  <linearGradient id="sunGradient" x1="305" y1="145" x2="375" y2="215" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FDE047" />
                    <stop offset="100%" stopColor="#F59E0B" />
                  </linearGradient>
                  <linearGradient id="mountainBackGradient" x1="220" y1="200" x2="220" y2="400" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#065f46" stopOpacity="0.8" />
                  </linearGradient>
                  <linearGradient id="mountainFrontGradient" x1="250" y1="240" x2="250" y2="420" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#059669" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#111827" stopOpacity="0.9" />
                  </linearGradient>
                  <linearGradient id="waterGradient" x1="250" y1="420" x2="250" y2="480" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#0369a1" stopOpacity="0.8" />
                  </linearGradient>
                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Featured National Park */}
      <section className="container" style={{ marginTop: '5rem' }}>
        <div className="section-header">
          <div className="section-title-wrapper">
            <span className="section-subtitle">Spotlight Adventure</span>
            <h2 className="section-main-title">Featured National Park</h2>
          </div>
          <Link to="/explore" className="btn btn-outline">
            View All Parks
          </Link>
        </div>

        <div className="featured-park-card">
          <div className="featured-image-container">
            <img 
              src={featuredPark.images[0].url} 
              alt={featuredPark.images[0].altText}
              className="featured-image"
            />
            <span className="featured-badge">Featured Destination</span>
          </div>

          <div className="featured-content">
            <span className="featured-location">
              <Trees size={16} style={{ color: 'var(--secondary-color)' }} />
              {featuredPark.states.split(',').join(', ')}
            </span>
            <h3 className="featured-title">{featuredPark.fullName}</h3>
            <p className="featured-desc">{featuredPark.description}</p>
            
            <div className="featured-tags">
              {featuredPark.activities.slice(0, 4).map((activity, idx) => (
                <span key={idx} className="tag-badge">{activity}</span>
              ))}
            </div>

            <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
              <Link to={`/park/${featuredPark.id}`} className="btn btn-gradient">
                Explore Details
              </Link>
              <button 
                onClick={() => toggleFavorite(featuredPark.id)}
                className={`btn btn-outline ${isFavorite(featuredPark.id) ? 'btn-favorite' : ''}`}
                style={{ border: '1px solid var(--border-color)', padding: '0.75rem' }}
                aria-label="Add to favorites"
              >
                <Heart size={20} fill={isFavorite(featuredPark.id) ? '#EF4444' : 'none'} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Parks Section */}
      <section className="container" style={{ marginTop: '5rem' }}>
        <div className="section-header">
          <div className="section-title-wrapper">
            <span className="section-subtitle">Trending Places</span>
            <h2 className="section-main-title">Popular Destinations</h2>
          </div>
        </div>

        <div className="grid-cols-3">
          {popularParks.map((park) => (
            <ParkCard key={park.id} park={park} />
          ))}
        </div>
      </section>

      {/* Popular Activities Section */}
      <section className="container" style={{ marginTop: '5rem' }}>
        <div className="section-header" style={{ justifyContent: 'center', textAlign: 'center' }}>
          <div className="section-title-wrapper">
            <span className="section-subtitle">Choose Your Adventure</span>
            <h2 className="section-main-title">Popular Activities</h2>
          </div>
        </div>

        <div className="grid-cols-4" style={{ marginTop: '2rem' }}>
          {POPULAR_ACTIVITIES.map((act) => {
            const IconComponent = act.icon;
            return (
              <div 
                key={act.name}
                className="eco-card" 
                style={{ 
                  textAlign: 'center', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center',
                  cursor: 'pointer'
                }}
                onClick={() => navigate(`/explore?activity=${encodeURIComponent(act.name)}`)}
              >
                <div className="eco-icon" style={{ margin: '0 auto 1rem auto' }}>
                  <IconComponent size={20} />
                </div>
                <h3 className="eco-title" style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>
                  {act.name}
                </h3>
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--secondary-color)' }}>
                  {act.count}
                </span>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                  {act.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Environmental Facts & Why Visit Section */}
      <section style={{ background: '#F1F5F9', padding: '5rem 0', marginTop: '5rem' }}>
        <div className="container">
          <div className="section-header" style={{ justifyContent: 'center', textAlign: 'center', marginBottom: '1rem' }}>
            <div className="section-title-wrapper">
              <span className="section-subtitle">Preservation & Protection</span>
              <h2 className="section-main-title">Why National Parks Matter</h2>
            </div>
          </div>

          <div className="eco-grid">
            {ECO_FACTS.map((fact, idx) => {
              const IconComponent = fact.icon;
              return (
                <div key={idx} className="eco-card" style={{ background: '#FFFFFF', border: '1px solid var(--border-color)' }}>
                  <div className="eco-icon">
                    <IconComponent size={20} />
                  </div>
                  <h3 className="eco-title">{fact.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{fact.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Call-to-action */}
          <div 
            className="glass-panel" 
            style={{ 
              padding: '3rem', 
              textAlign: 'center', 
              marginTop: '3rem', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center',
              gap: '1rem',
              backgroundImage: 'linear-gradient(135deg, rgba(22, 101, 52, 0.05) 0%, rgba(16, 185, 129, 0.05) 100%)'
            }}
          >
            <h3 style={{ fontSize: '1.75rem', color: 'var(--primary-color)', fontFamily: 'var(--font-heading)' }}>
              Ready to embark on your wilderness trip?
            </h3>
            <p style={{ color: 'var(--text-muted)', maxWidth: '600px' }}>
              Create a personalized travel schedule, specify budget estimations, list daily goals, and map weather alerts. Experience nature in its purest form.
            </p>
            <Link to="/trip-planner" className="btn btn-gradient" style={{ marginTop: '0.5rem' }}>
              Plan My Next Trip
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
