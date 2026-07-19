import React, { useState, useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { Trees, Send, Heart } from 'lucide-react';
import { ParkContext } from '../context/ParkContext';

const Footer = () => {
  const [email, setEmail] = useState('');
  const { showToast } = useContext(ParkContext);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.trim()) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    // Simple email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    showToast(`Thank you! ${email} has been subscribed to our newsletter.`, 'success');
    setEmail('');
  };

  return (
    <footer className="footer animate-fade-in">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-brand">
            <div className="footer-logo">
              <Trees className="logo-leaf" size={32} />
              <span>ParkVista</span>
            </div>
            <p>
              Discover the majesty of America's National Parks. Plan itineraries, bookmark favorites, track weather, and immerse yourself in pristine wilderness.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-nav">
            <h4 className="footer-nav-title">Explore</h4>
            <ul className="footer-nav-links">
              <li>
                <NavLink to="/" className="footer-nav-link">Home</NavLink>
              </li>
              <li>
                <NavLink to="/explore" className="footer-nav-link">Explore Parks</NavLink>
              </li>
            </ul>
          </div>

          {/* User Links */}
          <div className="footer-nav">
            <h4 className="footer-nav-title">Plan Trips</h4>
            <ul className="footer-nav-links">
              <li>
                <NavLink to="/favorites" className="footer-nav-link">My Favorites</NavLink>
              </li>
              <li>
                <NavLink to="/trip-planner" className="footer-nav-link">Trip Planner</NavLink>
              </li>
            </ul>
          </div>

          {/* Newsletter Section */}
          <div>
            <h4 className="footer-newsletter-title">Stay Connected</h4>
            <p style={{ fontSize: '0.9rem', color: '#94a3b8' }}>
              Subscribe to receive seasonal itineraries, eco-conservation news, and park updates.
            </p>
            <form onSubmit={handleSubscribe} className="footer-newsletter-form">
              <input
                type="email"
                placeholder="Enter your email"
                className="footer-newsletter-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email address for newsletter"
              />
              <button 
                type="submit" 
                className="btn btn-gradient" 
                style={{ padding: '0.5rem 1rem', borderRadius: '8px' }}
                aria-label="Subscribe"
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} ParkVista. All rights reserved. Designed for nature enthusiasts.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.9rem' }}>
              Made with <Heart size={14} style={{ color: '#EF4444', fill: '#EF4444' }} /> for exploration
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
