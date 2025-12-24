import React, { useState, useEffect, useRef } from 'react';
import { personalInfo } from '../../../data';
import './AboutSection.css';

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section id="about" className="about-section section" ref={sectionRef}>
      <div className="container">
        <div className="about-section__content">
          {/* Section Header */}
          <div className={`about-section__header ${isVisible ? 'about-section__header--visible' : ''}`}>
            <h2 className="about-section__title">
              <span className="about-section__title-number">02</span>
              Driver Profile
            </h2>
            <p className="about-section__subtitle">
              Meet the engineer behind the digital racing machine
            </p>
          </div>

          <div className="about-section__main">
            {/* Driver Profile Card */}
            <div className={`about-section__driver-card ${isVisible ? 'about-section__driver-card--visible' : ''}`}>
              {/* Card Header */}
              <div className="about-section__card-header">
                <div className="about-section__license-badge">
                  <span className="about-section__license-text">DIGITAL RACING LICENSE</span>
                  <span className="about-section__license-number">DRL-{personalInfo.theme.driverNumber}</span>
                </div>
                <div className="about-section__season-badge">
                  Season {personalInfo.theme.season}
                </div>
              </div>

              {/* Driver Photo Placeholder */}
              <div className="about-section__photo-container">
                <div className="about-section__photo-placeholder">
                  <div className="about-section__helmet-icon">
                    <div className="about-section__helmet-visor"></div>
                    <div className="about-section__helmet-stripe"></div>
                  </div>
                </div>
                <div className="about-section__photo-frame"></div>
              </div>

              {/* Driver Stats */}
              <div className="about-section__stats-grid">
                <div className="about-section__stat-card">
                  <span className="about-section__stat-label">Driver</span>
                  <span className="about-section__stat-value">{personalInfo.name}</span>
                </div>
                
                <div className="about-section__stat-card">
                  <span className="about-section__stat-label">Role</span>
                  <span className="about-section__stat-value">{personalInfo.role}</span>
                </div>
                
                <div className="about-section__stat-card">
                  <span className="about-section__stat-label">Performance</span>
                  <span className="about-section__stat-value">{personalInfo.cgpa} CGPA</span>
                </div>
                
                <div className="about-section__stat-card">
                  <span className="about-section__stat-label">Team</span>
                  <span className="about-section__stat-value">{personalInfo.theme.team}</span>
                </div>
              </div>

              {/* Racing Stripes */}
              <div className="about-section__racing-stripes">
                <div className="about-section__stripe about-section__stripe--red"></div>
                <div className="about-section__stripe about-section__stripe--gold"></div>
                <div className="about-section__stripe about-section__stripe--white"></div>
              </div>
            </div>

            {/* Professional Summary */}
            <div className={`about-section__summary ${isVisible ? 'about-section__summary--visible' : ''}`}>
              <h3 className="about-section__summary-title">
                Engineering Excellence at Digital Speed
              </h3>
              
              <p className="about-section__summary-text">
                {personalInfo.summary.description}
              </p>

              {/* Key Highlights */}
              <div className="about-section__highlights">
                <h4 className="about-section__highlights-title">Core Expertise</h4>
                <div className="about-section__highlights-grid">
                  {personalInfo.summary.highlights.map((highlight, index) => (
                    <div 
                      key={index} 
                      className="about-section__highlight-item"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="about-section__highlight-icon">⚡</div>
                      <span className="about-section__highlight-text">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Core Skill Chips */}
              <div className="about-section__skill-chips">
                <h4 className="about-section__skills-title">Core Skills</h4>
                <div className="about-section__chips-container">
                  {personalInfo.coreSkills.map((skill, index) => (
                    <div 
                      key={index}
                      className="about-section__skill-chip"
                      style={{ animationDelay: `${index * 0.1 + 0.5}s` }}
                    >
                      <span className="about-section__chip-text">{skill}</span>
                      <div className="about-section__chip-glow"></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Motto */}
              <div className="about-section__motto">
                <div className="about-section__motto-icon">🏁</div>
                <blockquote className="about-section__motto-text">
                  "{personalInfo.theme.motto}"
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Racing Elements */}
      <div className="about-section__background">
        <div className="about-section__track-lines">
          <div className="about-section__track-line about-section__track-line--1"></div>
          <div className="about-section__track-line about-section__track-line--2"></div>
          <div className="about-section__track-line about-section__track-line--3"></div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;