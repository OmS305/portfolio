import React, { useState, useEffect } from 'react';
import { useAppContext } from '../../../context/AppContext';
import Button from '../../common/Button';
import { personalInfo } from '../../../data';
import './HeroSection.css';

const HeroSection = () => {
  const { scrollToSection } = useAppContext();
  const [isVisible, setIsVisible] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [showCursor, setShowCursor] = useState(true);

  // Typing animation for the main headline
  useEffect(() => {
    const text = personalInfo.title;
    let index = 0;
    
    const typingTimer = setTimeout(() => {
      const typeInterval = setInterval(() => {
        if (index < text.length) {
          setTypedText(text.slice(0, index + 1));
          index++;
        } else {
          clearInterval(typeInterval);
          // Hide cursor after typing is complete
          setTimeout(() => setShowCursor(false), 1000);
        }
      }, 50);

      return () => clearInterval(typeInterval);
    }, 500);

    return () => clearTimeout(typingTimer);
  }, []);

  // Reveal animation on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  // Copy email to clipboard
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      // Could add a toast notification here
    } catch (err) {
      console.error('Failed to copy email:', err);
    }
  };

  return (
    <section id="hero" className="hero-section">
      {/* Racing Background Elements */}
      <div className="hero-section__background">
        <div className="hero-section__racing-grid"></div>
        <div className="hero-section__speed-lines">
          <div className="hero-section__speed-line hero-section__speed-line--1"></div>
          <div className="hero-section__speed-line hero-section__speed-line--2"></div>
          <div className="hero-section__speed-line hero-section__speed-line--3"></div>
        </div>
        <div className="hero-section__particles">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="hero-section__particle" style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}></div>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="hero-section__content">
          {/* Main Content */}
          <div className={`hero-section__main ${isVisible ? 'hero-section__main--visible' : ''}`}>
            {/* Driver Number Badge */}
            <div className="hero-section__driver-badge">
              <span className="hero-section__driver-number">{personalInfo.theme.driverNumber}</span>
              <span className="hero-section__team-name">{personalInfo.theme.team}</span>
            </div>

            {/* Main Headline with Typing Effect */}
            <h1 className="hero-section__headline">
              <span className="hero-section__name">{personalInfo.name}</span>
              <span className="hero-section__title">
                {typedText}
                {showCursor && <span className="hero-section__cursor">|</span>}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="hero-section__subtitle">
              {personalInfo.subtitle}
            </p>

            {/* Professional Summary */}
            <p className="hero-section__summary">
              {personalInfo.summary.headline}
            </p>

            {/* Primary CTAs */}
            <div className="hero-section__ctas">
              <Button 
                variant="primary" 
                size="large"
                onClick={() => scrollToSection('projects')}
              >
                View Projects
              </Button>
            </div>

            {/* Contact Information */}
            <div className="hero-section__contact">
              <div className="hero-section__email" onClick={copyEmail}>
                <span className="hero-section__email-label">Email:</span>
                <span className="hero-section__email-address">{personalInfo.email}</span>
                <span className="hero-section__copy-hint">Click to copy</span>
              </div>
            </div>

            {/* Secondary CTAs - Social Links */}
            <div className="hero-section__social">
              <Button 
                variant="ghost" 
                size="medium"
                onClick={() => window.open(personalInfo.socialLinks.linkedin, '_blank')}
              >
                LinkedIn
              </Button>
              
              <Button 
                variant="ghost" 
                size="medium"
                onClick={() => window.open(personalInfo.socialLinks.github, '_blank')}
              >
                GitHub
              </Button>
            </div>
          </div>

          {/* Racing Visual Elements */}
          <div className={`hero-section__visual ${isVisible ? 'hero-section__visual--visible' : ''}`}>
            <div className="hero-section__racing-helmet">
              <div className="hero-section__helmet-visor"></div>
              <div className="hero-section__helmet-stripe"></div>
            </div>
            
            <div className="hero-section__stats">
              <div className="hero-section__stat">
                <span className="hero-section__stat-value">{personalInfo.cgpa}</span>
                <span className="hero-section__stat-label">CGPA</span>
              </div>
              <div className="hero-section__stat">
                <span className="hero-section__stat-value">{personalInfo.theme.season}</span>
                <span className="hero-section__stat-label">Season</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="hero-section__scroll-indicator" onClick={() => scrollToSection('about')}>
          <div className="hero-section__scroll-wheel"></div>
          <span className="hero-section__scroll-text">Scroll to explore</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;