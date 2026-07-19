import React, { useState, useEffect, useContext } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, Plus, Search, FolderKanban, Sparkles } from 'lucide-react';
import { ParkContext } from '../context/ParkContext';
import { fetchParks } from '../services/api';
import TripCard from '../components/TripCard';
import TripForm from '../components/TripForm';
import EmptyState from '../components/EmptyState';

const TripPlanner = () => {
  const { trips, addTrip, updateTrip, deleteTrip } = useContext(ParkContext);
  const [searchParams, setSearchParams] = useSearchParams();

  // Component states
  const [parksList, setParksList] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTrip, setEditingTrip] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch parks list to populate form selection dropdown
  useEffect(() => {
    const loadParks = async () => {
      try {
        const data = await fetchParks();
        setParksList(data);
      } catch (err) {
        console.error("Failed to load parks dropdown:", err);
      }
    };
    loadParks();
  }, []);

  // Open modal pre-populated with a specific park if query string has ?parkId=X
  useEffect(() => {
    const preselectedParkId = searchParams.get('parkId');
    if (preselectedParkId && parksList.length > 0) {
      // Check if it's a valid park ID
      const matched = parksList.some(p => p.id === preselectedParkId);
      if (matched) {
        setEditingTrip(null); // It's a new trip creation
        setIsFormOpen(true);
      }
    }
  }, [searchParams, parksList]);

  const handleOpenNewForm = () => {
    setEditingTrip(null);
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (trip) => {
    setEditingTrip(trip);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingTrip(null);
    
    // Clear URL parameters if any were set
    if (searchParams.get('parkId')) {
      setSearchParams({});
    }
  };

  const handleFormSubmit = (tripData) => {
    if (editingTrip) {
      updateTrip(editingTrip.id, tripData);
    } else {
      addTrip(tripData);
    }
    handleCloseForm();
  };

  // Search within trips
  const filteredTrips = trips.filter(trip => 
    trip.parkName.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
    trip.notes.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
    trip.activities.some(act => act.toLowerCase().includes(searchQuery.toLowerCase().trim()))
  );

  // Pre-fill helper if URL contains parkId
  const getInitialData = () => {
    if (editingTrip) return editingTrip;
    
    const preselectedParkId = searchParams.get('parkId');
    if (preselectedParkId) {
      return {
        parkId: preselectedParkId,
        date: '',
        days: '',
        budget: '',
        activities: [],
        notes: ''
      };
    }
    return null;
  };

  return (
    <div className="container animate-fade-in" style={{ marginTop: '3rem', marginBottom: '5rem' }}>
      {/* Header */}
      <div 
        className="section-header" 
        style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '2rem' 
        }}
      >
        <div className="section-title-wrapper">
          <span className="section-subtitle">Itinerary Manager</span>
          <h1 className="section-main-title" style={{ fontSize: '2.5rem' }}>Trip Planner</h1>
        </div>
        <button onClick={handleOpenNewForm} className="btn btn-gradient">
          <Plus size={18} />
          <span>New Trip Plan</span>
        </button>
      </div>

      {/* Main Grid Render */}
      {trips.length === 0 ? (
        <EmptyState 
          icon={FolderKanban}
          title="No Travel Plans Created"
          message="You haven't scheduled any national park trips. Click the button below to specify dates, budgets, activities, and notes."
          actionText="Create Itinerary"
          onAction={handleOpenNewForm}
        />
      ) : (
        <>
          {/* Search bar for travel itineraries */}
          <div 
            className="glass-panel" 
            style={{ 
              padding: '1.25rem', 
              marginBottom: '2rem', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '1rem',
              flexWrap: 'wrap'
            }}
          >
            <div className="search-bar-container" style={{ flex: 1, padding: '0.2rem 0.5rem', boxShadow: 'none' }}>
              <input
                type="text"
                placeholder="Search trip plans by park name, notes, activities..."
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
              Total Plans: {filteredTrips.length} active
            </div>
          </div>

          {/* Trips Cards Grid */}
          {filteredTrips.length === 0 ? (
            <EmptyState 
              icon={Sparkles}
              title="No Trip Matches Found"
              message={`No travel plans match your keyword filter: "${searchQuery}".`}
              actionText="Clear Filter"
              onAction={() => setSearchQuery('')}
            />
          ) : (
            <div className="trips-grid">
              {filteredTrips.map((trip) => (
                <TripCard 
                  key={trip.id} 
                  trip={trip} 
                  onEdit={handleOpenEditForm}
                  onDelete={deleteTrip}
                />
              ))}
            </div>
          )}
        </>
      )}

      {/* Modal Dialog Form */}
      <TripForm 
        isOpen={isFormOpen} 
        onClose={handleCloseForm} 
        onSubmit={handleFormSubmit}
        initialData={getInitialData()}
        parksList={parksList}
      />
    </div>
  );
};

export default TripPlanner;
