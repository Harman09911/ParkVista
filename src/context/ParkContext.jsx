import React, { createContext, useState, useEffect } from 'react';

export const ParkContext = createContext();

export const ParkProvider = ({ children }) => {
  // Load initial states from Local Storage
  const [favorites, setFavorites] = useState(() => {
    try {
      const stored = localStorage.getItem('parkvista_favorites');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [trips, setTrips] = useState(() => {
    try {
      const stored = localStorage.getItem('parkvista_trips');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [recentSearches, setRecentSearches] = useState(() => {
    try {
      const stored = localStorage.getItem('parkvista_searches');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Toasts
  const [toasts, setToasts] = useState([]);

  // Sync to Local Storage when states change
  useEffect(() => {
    localStorage.setItem('parkvista_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('parkvista_trips', JSON.stringify(trips));
  }, [trips]);

  useEffect(() => {
    localStorage.setItem('parkvista_searches', JSON.stringify(recentSearches));
  }, [recentSearches]);

  // Toast helper
  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  // Favorites Helpers
  const addFavorite = (id) => {
    if (!favorites.includes(id)) {
      setFavorites((prev) => [...prev, id]);
      showToast('Added to Favorites!', 'success');
    }
  };

  const removeFavorite = (id) => {
    setFavorites((prev) => prev.filter((favId) => favId !== id));
    showToast('Removed from Favorites!', 'info');
  };

  const isFavorite = (id) => favorites.includes(id);

  const toggleFavorite = (id) => {
    if (isFavorite(id)) {
      removeFavorite(id);
    } else {
      addFavorite(id);
    }
  };

  // Trips Helpers
  const addTrip = (trip) => {
    const newTrip = { ...trip, id: Date.now().toString() };
    setTrips((prev) => [newTrip, ...prev]);
    showToast('Trip plan created successfully!', 'success');
  };

  const updateTrip = (id, updatedTrip) => {
    setTrips((prev) =>
      prev.map((trip) => (trip.id === id ? { ...trip, ...updatedTrip } : trip))
    );
    showToast('Trip plan updated successfully!', 'success');
  };

  const deleteTrip = (id) => {
    setTrips((prev) => prev.filter((trip) => trip.id !== id));
    showToast('Trip plan deleted.', 'info');
  };

  // Search History Helpers
  const addSearch = (query) => {
    if (!query || !query.trim()) return;
    const cleanQuery = query.trim();
    setRecentSearches((prev) => {
      // Remove duplicate if it exists and put to front
      const filtered = prev.filter((q) => q.toLowerCase() !== cleanQuery.toLowerCase());
      const updated = [cleanQuery, ...filtered];
      // Cap at 6 searches
      return updated.slice(0, 6);
    });
  };

  const clearSearches = () => {
    setRecentSearches([]);
    showToast('Search history cleared.', 'info');
  };

  return (
    <ParkContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
        toggleFavorite,
        trips,
        addTrip,
        updateTrip,
        deleteTrip,
        recentSearches,
        addSearch,
        clearSearches,
        toasts,
        showToast,
      }}
    >
      {children}
      {/* Toast Renderer */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast toast-${toast.type}`}>
            {toast.message}
          </div>
        ))}
      </div>
    </ParkContext.Provider>
  );
};
