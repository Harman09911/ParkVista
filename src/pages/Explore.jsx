import React, { useState, useEffect, useContext } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, RefreshCw, X, FolderSearch, AlertTriangle } from 'lucide-react';
import { ParkContext } from '../context/ParkContext';
import { fetchParks } from '../services/api';
import ParkCard from '../components/ParkCard';
import SkeletonCard from '../components/SkeletonCard';
import EmptyState from '../components/EmptyState';

const FILTER_CHIPS = [
  "Camping", "Hiking", "Wildlife", "Waterfalls", 
  "Mountains", "Lakes", "Forests", "Historical", "Desert", "Beach"
];

const Explore = () => {
  const { recentSearches, addSearch, clearSearches } = useContext(ParkContext);
  const [searchParams, setSearchParams] = useSearchParams();

  // Component states
  const [parks, setParks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Search input state
  const [searchQuery, setSearchQuery] = useState(() => searchParams.get('search') || '');
  // Selected state filter
  const [stateFilter, setStateFilter] = useState('');
  // Selected activity chip
  const [selectedActivity, setSelectedActivity] = useState(() => searchParams.get('activity') || '');
  // Sorting options
  const [sortBy, setSortBy] = useState('popular');

  useEffect(() => {
    const queryParam = searchParams.get('search') || '';
    const activityParam = searchParams.get('activity') || '';
    
    setSearchQuery(queryParam);
    setSelectedActivity(activityParam);

    const loadParksData = async () => {
      setLoading(true);
      setError(null);
      try {
        const filters = {
          query: queryParam,
          state: stateFilter,
          activity: activityParam
        };
        const data = await fetchParks(filters);
        setParks(data);
      } catch (err) {
        setError(err.message || 'An error occurred while loading parks.');
      } finally {
        setLoading(false);
      }
    };

    loadParksData();
  }, [searchParams, stateFilter]);

  // Handle text search submit
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    addSearch(q);

    // Update query string
    const newParams = {};
    if (q) newParams.search = q;
    if (selectedActivity) newParams.activity = selectedActivity;
    setSearchParams(newParams);
  };

  // Toggle activity chip selection
  const handleActivityChipClick = (activity) => {
    const act = selectedActivity === activity ? '' : activity;
    setSelectedActivity(act);

    const newParams = {};
    if (searchQuery) newParams.search = searchQuery;
    if (act) newParams.activity = act;
    setSearchParams(newParams);
  };

  // Clear all current filters
  const handleClearFilters = () => {
    setSearchQuery('');
    setStateFilter('');
    setSelectedActivity('');
    setSearchParams({});
  };

  // Trigger search from history tag
  const handleRecentSearchClick = (q) => {
    setSearchQuery(q);
    const newParams = { search: q };
    if (selectedActivity) newParams.activity = selectedActivity;
    setSearchParams(newParams);
  };

  // Apply sorting client-side
  const getSortedParks = () => {
    let sorted = [...parks];
    if (sortBy === 'a-z') {
      sorted.sort((a, b) => a.fullName.localeCompare(b.fullName));
    } else if (sortBy === 'state') {
      sorted.sort((a, b) => a.states.localeCompare(b.states));
    } else if (sortBy === 'popular') {
      // Prioritize popular ones and featured ones first
      sorted.sort((a, b) => {
        if (a.featured !== b.featured) return b.featured ? 1 : -1;
        if (a.isPopular !== b.isPopular) return b.isPopular ? 1 : -1;
        return 0;
      });
    }
    return sorted;
  };

  const sortedParksList = getSortedParks();

  return (
    <div className="container animate-fade-in" style={{ marginTop: '3rem', marginBottom: '5rem' }}>
      <div className="section-header" style={{ marginBottom: '1.5rem' }}>
        <div className="section-title-wrapper">
          <span className="section-subtitle">Discover Nature</span>
          <h1 className="section-main-title" style={{ fontSize: '2.5rem' }}>Explore National Parks</h1>
        </div>
      </div>



      {/* Explore Grid System */}
      <div className="explore-layout">
        {/* Sidebar Filters */}
        <aside className="filter-sidebar">
          <div>
            <h3 className="filter-group-title">
              <SlidersHorizontal size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
              Filter Tools
            </h3>
            
            {/* State selector */}
            <div className="form-group" style={{ marginTop: '1rem' }}>
              <label htmlFor="stateSelect" className="form-label" style={{ fontSize: '0.85rem' }}>US State Code</label>
              <select
                id="stateSelect"
                className="form-select"
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                style={{ padding: '0.6rem 0.8rem', fontSize: '0.9rem' }}
              >
                <option value="">All States</option>
                <option value="AZ">Arizona (AZ)</option>
                <option value="CA">California (CA)</option>
                <option value="CO">Colorado (CO)</option>
                <option value="ID">Idaho (ID)</option>
                <option value="ME">Maine (ME)</option>
                <option value="MT">Montana (MT)</option>
                <option value="NC">North Carolina (NC)</option>
                <option value="OR">Oregon (OR)</option>
                <option value="TN">Tennessee (TN)</option>
                <option value="UT">Utah (UT)</option>
                <option value="WA">Washington (WA)</option>
                <option value="WY">Wyoming (WY)</option>
              </select>
            </div>
          </div>

          {/* Activity chips filter */}
          <div>
            <h4 className="filter-group-title">Activities & Themes</h4>
            <div className="chips-container" style={{ marginTop: '0.5rem' }}>
              {FILTER_CHIPS.map((chip) => {
                const isSelected = selectedActivity.toLowerCase() === chip.toLowerCase();
                return (
                  <button
                    key={chip}
                    onClick={() => handleActivityChipClick(chip)}
                    className={`filter-chip ${isSelected ? 'active' : ''}`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clear Actions */}
          <button 
            onClick={handleClearFilters}
            className="btn btn-outline" 
            style={{ width: '100%', padding: '0.6rem', fontSize: '0.85rem' }}
          >
            <RefreshCw size={14} />
            <span>Reset All Filters</span>
          </button>
        </aside>

        {/* Main Search Results Area */}
        <main>
          {/* Search Inputs & Sort */}
          <div 
            className="glass-panel" 
            style={{ 
              padding: '1.5rem', 
              marginBottom: '2rem', 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '1rem' 
            }}
          >
            <form onSubmit={handleSearchSubmit} className="search-bar-container">
              <input
                type="text"
                placeholder="Search by park name, state codes, activities..."
                className="search-input-field"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button 
                  type="button" 
                  onClick={() => setSearchQuery('')}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0 0.5rem', color: 'var(--text-light)' }}
                  aria-label="Clear Search Input"
                >
                  <X size={18} />
                </button>
              )}
              <button type="submit" className="btn btn-gradient">
                <Search size={18} />
              </button>
            </form>

            {/* Recent Searches Row */}
            {recentSearches.length > 0 && (
              <div className="recent-searches-list">
                <span className="recent-search-label">Recent:</span>
                {recentSearches.map((term, index) => (
                  <span 
                    key={index} 
                    className="recent-search-tag"
                    onClick={() => handleRecentSearchClick(term)}
                  >
                    {term}
                  </span>
                ))}
                <button 
                  onClick={clearSearches}
                  style={{ 
                    background: 'none', 
                    border: 'none', 
                    color: 'var(--text-light)', 
                    fontSize: '0.8rem', 
                    cursor: 'pointer',
                    fontWeight: 600,
                    textDecoration: 'underline',
                    marginLeft: 'auto'
                  }}
                >
                  Clear History
                </button>
              </div>
            )}

            {/* Sort & Count Header */}
            <div 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between', 
                borderTop: '1px solid var(--border-color)',
                paddingTop: '1rem',
                flexWrap: 'wrap',
                gap: '1rem'
              }}
            >
              <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                {loading ? 'Searching parks...' : `Found ${sortedParksList.length} National ${sortedParksList.length === 1 ? 'Park' : 'Parks'}`}
              </span>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <label htmlFor="sortSelect" style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  Sort By:
                </label>
                <select
                  id="sortSelect"
                  className="form-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  style={{ padding: '0.4rem 2rem 0.4rem 0.8rem', fontSize: '0.85rem', backgroundPosition: 'right 0.5rem center' }}
                >
                  <option value="popular">Popularity</option>
                  <option value="a-z">Name (A-Z)</option>
                  <option value="state">US State Code</option>
                </select>
              </div>
            </div>
          </div>

          {/* Cards Display Grid */}
          {loading ? (
            <div className="grid-cols-2">
              {[...Array(6)].map((_, index) => (
                <SkeletonCard key={index} />
              ))}
            </div>
          ) : error ? (
            <EmptyState 
              icon={AlertTriangle}
              title="Search Query Failed"
              message={error}
              actionText="Retry Local Query"
              onAction={handleClearFilters}
            />
          ) : sortedParksList.length === 0 ? (
            <EmptyState 
              icon={FolderSearch}
              title="No Parks Found"
              message="No national parks matched your current search filters. Try typing a different keyword or resetting your activity filter chips."
              actionText="Reset Search Criteria"
              onAction={handleClearFilters}
            />
          ) : (
            <div className="grid-cols-2">
              {sortedParksList.map((park) => (
                <ParkCard key={park.id} park={park} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Explore;
