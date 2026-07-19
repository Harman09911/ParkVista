import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Search, Sparkles, FolderHeart } from 'lucide-react';
import { ParkContext } from '../context/ParkContext';
import { fetchParkById, FALLBACK_PARKS } from '../services/api';
import ParkCard from '../components/ParkCard';
import SkeletonCard from '../components/SkeletonCard';
import EmptyState from '../components/EmptyState';

const Favorites = () => {
  const { favorites } = useContext(ParkContext);
  const navigate = useNavigate();

  // Component states
  const [favoriteParks, setFavoriteParks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch favorited park objects on mount or when favorites array changes
  useEffect(() => {
    const loadFavorites = () => {
      setLoading(true);
      const loadedParks = favorites
        .map(id => FALLBACK_PARKS.find(p => p.id === id))
        .filter(Boolean);
      setFavoriteParks(loadedParks);
      setLoading(false);
    };

    loadFavorites();
  }, [favorites]);

  // Filter list by local search query
  const filteredFavorites = favoriteParks.filter(park => 
    park.fullName.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
    park.states.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
    park.description.toLowerCase().includes(searchQuery.toLowerCase().trim())
  );

  return (
    <div className="container animate-fade-in" style={{ marginTop: '3rem', marginBottom: '5rem' }}>
      <div className="section-header" style={{ marginBottom: '1.5rem' }}>
        <div className="section-title-wrapper">
          <span className="section-subtitle">Saved Collections</span>
          <h1 className="section-main-title" style={{ fontSize: '2.5rem' }}>My Favorite Parks</h1>
        </div>
      </div>

      {/* Conditional Rendering */}
      {loading ? (
        <div className="grid-cols-2" style={{ marginTop: '2rem' }}>
          {[...Array(2)].map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      ) : favorites.length === 0 ? (
        <EmptyState 
          icon={FolderHeart}
          title="No Favorite Parks Yet"
          message="You haven't bookmarked any national parks. Start exploring and click the heart icon on any park to save it to your dashboard."
          actionText="Discover Parks"
          onAction={() => navigate('/explore')}
        />
      ) : (
        <>
          {/* Search bar inside favorites */}
          <div 
            className="glass-panel" 
            style={{ 
              padding: '1.25rem', 
              marginBottom: '2.5rem', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '1rem',
              flexWrap: 'wrap'
            }}
          >
            <div className="search-bar-container" style={{ flex: 1, padding: '0.2rem 0.5rem', boxShadow: 'none' }}>
              <input
                type="text"
                placeholder="Search within your favorited parks..."
                className="search-input-field"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ padding: '0.5rem' }}
              />
              <span className="flex-center" style={{ padding: '0.5rem', color: 'var(--text-light)' }}>
                <Search size={18} />
              </span>
            </div>
            
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>
              Showing {filteredFavorites.length} of {favorites.length} saved
            </div>
          </div>

          {/* Results Grid */}
          {filteredFavorites.length === 0 ? (
            <EmptyState 
              icon={Sparkles}
              title="No Favorites Found"
              message={`No saved parks match your current keyword: "${searchQuery}".`}
              actionText="Reset Search Filter"
              onAction={() => setSearchQuery('')}
            />
          ) : (
            <div className="grid-cols-2">
              {filteredFavorites.map((park) => (
                <ParkCard key={park.id} park={park} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Favorites;
