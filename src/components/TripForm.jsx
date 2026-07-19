import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const TRIP_ACTIVITIES = [
  "Hiking", "Camping", "Photography", "Wildlife Watching", 
  "Climbing", "Rafting", "Fishing", "Stargazing", "Scenic Drives"
];

const TripForm = ({ isOpen, onClose, onSubmit, initialData, parksList }) => {
  const [parkId, setParkId] = useState('');
  const [date, setDate] = useState('');
  const [days, setDays] = useState('');
  const [budget, setBudget] = useState('');
  const [selectedActivities, setSelectedActivities] = useState([]);
  const [notes, setNotes] = useState('');

  // Form validations state
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setParkId(initialData.parkId || '');
        setDate(initialData.date || '');
        setDays(initialData.days || '');
        setBudget(initialData.budget || '');
        setSelectedActivities(initialData.activities || []);
        setNotes(initialData.notes || '');
      } else {
        // Reset form
        setParkId('');
        setDate('');
        setDays('');
        setBudget('');
        setSelectedActivities([]);
        setNotes('');
      }
      setErrors({});
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const handleCheckboxChange = (activity) => {
    setSelectedActivities((prev) => 
      prev.includes(activity)
        ? prev.filter((a) => a !== activity)
        : [...prev, activity]
    );
  };

  const validateForm = () => {
    const tempErrors = {};
    if (!parkId) tempErrors.parkId = 'Please select a national park.';
    
    if (!date) {
      tempErrors.date = 'Please select your travel date.';
    } else {
      const selectedDate = new Date(date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        tempErrors.date = 'Travel date cannot be in the past.';
      }
    }

    if (!days || Number(days) <= 0) {
      tempErrors.days = 'Duration must be at least 1 day.';
    }

    if (!budget || Number(budget) <= 0) {
      tempErrors.budget = 'Budget must be greater than $0.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const selectedParkObj = parksList.find(p => p.id === parkId);

    const tripData = {
      parkId,
      parkName: selectedParkObj ? selectedParkObj.fullName : 'Unknown Park',
      date,
      days: parseInt(days),
      budget: parseFloat(budget),
      activities: selectedActivities,
      notes
    };

    onSubmit(tripData);
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal-content">
        {/* Header */}
        <div className="modal-header">
          <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-color)' }}>
            {initialData ? 'Edit Trip Itinerary' : 'Create New Trip Plan'}
          </h3>
          <button onClick={onClose} className="btn-icon-only" aria-label="Close Modal">
            <X size={18} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {/* Park Selection */}
            <div className="form-group">
              <label htmlFor="parkSelect" className="form-label">Destination Park *</label>
              <select
                id="parkSelect"
                className="form-select"
                value={parkId}
                onChange={(e) => setParkId(e.target.value)}
                disabled={!!initialData} // Destination park shouldn't change when editing
              >
                <option value="">-- Choose a National Park --</option>
                {parksList.map((park) => (
                  <option key={park.id} value={park.id}>
                    {park.fullName} ({park.states})
                  </option>
                ))}
              </select>
              {errors.parkId && <span className="form-error">{errors.parkId}</span>}
            </div>

            {/* Travel Date & Days */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="travelDate" className="form-label">Travel Date *</label>
                <input
                  type="date"
                  id="travelDate"
                  className="form-input"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
                {errors.date && <span className="form-error">{errors.date}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="durationDays" className="form-label">Duration (Days) *</label>
                <input
                  type="number"
                  id="durationDays"
                  className="form-input"
                  placeholder="e.g. 5"
                  min="1"
                  value={days}
                  onChange={(e) => setDays(e.target.value)}
                />
                {errors.days && <span className="form-error">{errors.days}</span>}
              </div>
            </div>

            {/* Budget */}
            <div className="form-group">
              <label htmlFor="tripBudget" className="form-label">Estimated Budget (USD) *</label>
              <input
                type="number"
                id="tripBudget"
                className="form-input"
                placeholder="e.g. 1200"
                min="1"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
              />
              {errors.budget && <span className="form-error">{errors.budget}</span>}
            </div>

            {/* Activities Checkboxes */}
            <div className="form-group">
              <label className="form-label">Planned Activities</label>
              <div className="chips-container" style={{ marginTop: '0.25rem' }}>
                {TRIP_ACTIVITIES.map((activity) => {
                  const isSelected = selectedActivities.includes(activity);
                  return (
                    <button
                      key={activity}
                      type="button"
                      onClick={() => handleCheckboxChange(activity)}
                      className={`filter-chip ${isSelected ? 'active' : ''}`}
                      style={{ fontSize: '0.8rem' }}
                    >
                      {activity}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Notes */}
            <div className="form-group">
              <label htmlFor="tripNotes" className="form-label">Notes & Highlights</label>
              <textarea
                id="tripNotes"
                className="form-textarea"
                rows="3"
                placeholder="Camping spot details, trails to cover, items to pack..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn btn-outline" style={{ padding: '0.6rem 1.2rem' }}>
              Cancel
            </button>
            <button type="submit" className="btn btn-gradient" style={{ padding: '0.6rem 1.5rem' }}>
              {initialData ? 'Save Changes' : 'Add to Schedule'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TripForm;
