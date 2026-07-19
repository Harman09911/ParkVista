import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Trees, Compass, Heart, Calendar, Info, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Shrink navbar height and add shadow on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          {/* Logo */}
          <NavLink to="/" className="logo" aria-label="ParkVista Home">
            <Trees className="logo-leaf" size={28} />
            <span>ParkVista</span>
          </NavLink>

          {/* Desktop Links */}
          <ul className="nav-links">
            <li>
              <NavLink 
                to="/" 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                end
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/explore" 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                Explore
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/favorites" 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                Favorites
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/trip-planner" 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                Trip Planner
              </NavLink>
            </li>

          </ul>

          {/* Hamburger menu for mobile */}
          <button 
            className="menu-toggle" 
            onClick={toggleMobileMenu} 
            aria-label="Toggle Navigation Menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer menu */}
      <div 
        className={`mobile-menu-overlay ${isMobileMenuOpen ? 'open' : ''}`} 
        onClick={closeMobileMenu}
        aria-hidden="true"
      />
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <button 
          className="mobile-menu-close" 
          onClick={closeMobileMenu} 
          aria-label="Close Navigation Menu"
        >
          <X size={24} />
        </button>
        <ul className="mobile-links">
          <li>
            <NavLink 
              to="/" 
              onClick={closeMobileMenu} 
              className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`}
              end
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/explore" 
              onClick={closeMobileMenu} 
              className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`}
            >
              Explore Parks
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/favorites" 
              onClick={closeMobileMenu} 
              className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`}
            >
              Favorites
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/trip-planner" 
              onClick={closeMobileMenu} 
              className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`}
            >
              Trip Planner
            </NavLink>
          </li>

        </ul>
      </div>
    </>
  );
};

export default Navbar;
