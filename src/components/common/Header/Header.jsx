import React from 'react';
import { useAppContext } from '../../../context/AppContext';
import './Header.css';

const Header = () => {
  const { activeSection, scrollToSection, isMobileMenuOpen, toggleMobileMenu } = useAppContext();

  const navigationItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'Driver Profile' },
    { id: 'skills', label: 'Telemetry' },
    { id: 'experience', label: 'Race History' },
    { id: 'projects', label: 'Garage' },
    { id: 'achievements', label: 'Trophies' },
    { id: 'contact', label: 'Pit Lane' }
  ];

  return (
    <header className="header">
      <div className="container">
        <div className="header__content">
          {/* Logo/Brand */}
          <div className="header__brand" onClick={() => scrollToSection('hero')}>
            <div className="header__logo">
              <span className="header__driver-number">55</span>
              <span className="header__driver-name">OM</span>
            </div>
            <div className="header__team-name">Team Racing</div>
          </div>

          {/* Desktop Navigation */}
          <nav className="header__nav">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                className={`header__nav-item ${activeSection === item.id ? 'header__nav-item--active' : ''}`}
                onClick={() => scrollToSection(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className={`header__mobile-toggle ${isMobileMenuOpen ? 'header__mobile-toggle--active' : ''}`}
            onClick={toggleMobileMenu}
            aria-label="Toggle mobile menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {/* Mobile Navigation */}
        <nav className={`header__mobile-nav ${isMobileMenuOpen ? 'header__mobile-nav--open' : ''}`}>
          {navigationItems.map((item) => (
            <button
              key={item.id}
              className={`header__mobile-nav-item ${activeSection === item.id ? 'header__mobile-nav-item--active' : ''}`}
              onClick={() => scrollToSection(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;