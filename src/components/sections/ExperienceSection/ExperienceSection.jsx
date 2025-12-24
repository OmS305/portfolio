import React, { useState, useEffect, useRef } from 'react';
import { experienceData, timelineConfig } from '../../../data';
import './ExperienceSection.css';

const ExperienceSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleItems, setVisibleItems] = useState(new Set());
  const sectionRef = useRef(null);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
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

  // Individual timeline item visibility
  useEffect(() => {
    if (!isVisible) return;

    const timelineItems = document.querySelectorAll('.experience-section__timeline-item');
    
    const itemObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const itemId = entry.target.dataset.itemId;
            setVisibleItems(prev => new Set([...prev, itemId]));
          }
        });
      },
      { threshold: 0.3 }
    );

    timelineItems.forEach(item => {
      itemObserver.observe(item);
    });

    return () => {
      timelineItems.forEach(item => {
        itemObserver.unobserve(item);
      });
    };
  }, [isVisible]);

  return (
    <section id="experience" className="experience-section section" ref={sectionRef}>
      <div className="container">
        <div className="experience-section__content">
          {/* Section Header */}
          <div className={`experience-section__header ${isVisible ? 'experience-section__header--visible' : ''}`}>
            <h2 className="experience-section__title">
              <span className="experience-section__title-number">04</span>
              Race Career Progression
            </h2>
            <p className="experience-section__subtitle">
              Professional journey through the seasons of digital development
            </p>
          </div>

          {/* Championship Stats */}
          <div className={`experience-section__stats ${isVisible ? 'experience-section__stats--visible' : ''}`}>
            <div className="experience-section__stat-card">
              <div className="experience-section__stat-icon">🏎️</div>
              <div className="experience-section__stat-content">
                <span className="experience-section__stat-value">{experienceData.length}</span>
                <span className="experience-section__stat-label">Racing Seasons</span>
              </div>
            </div>
            
            <div className="experience-section__stat-card">
              <div className="experience-section__stat-icon">🏆</div>
              <div className="experience-section__stat-content">
                <span className="experience-section__stat-value">4</span>
                <span className="experience-section__stat-label">Championship Wins</span>
              </div>
            </div>
            
            <div className="experience-section__stat-card">
              <div className="experience-section__stat-icon">⚡</div>
              <div className="experience-section__stat-content">
                <span className="experience-section__stat-value">3+</span>
                <span className="experience-section__stat-label">Years Experience</span>
              </div>
            </div>
          </div>

          {/* Racing Timeline */}
          <div className="experience-section__timeline">
            <div className="experience-section__timeline-track"></div>
            
            {experienceData.map((experience, index) => {
              const isItemVisible = visibleItems.has(experience.id.toString());
              const isEven = index % 2 === 0;
              const typeStyle = timelineConfig.typeStyles[experience.type];
              
              return (
                <div
                  key={experience.id}
                  data-item-id={experience.id}
                  className={`experience-section__timeline-item ${
                    isEven ? 'experience-section__timeline-item--left' : 'experience-section__timeline-item--right'
                  } ${isItemVisible ? 'experience-section__timeline-item--visible' : ''}`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {/* Racing Flag Checkpoint */}
                  <div className="experience-section__checkpoint">
                    <div 
                      className="experience-section__checkpoint-flag"
                      style={{ backgroundColor: typeStyle.color }}
                    >
                      <span className="experience-section__checkpoint-icon">
                        {typeStyle.icon}
                      </span>
                    </div>
                    <div className="experience-section__checkpoint-pulse"></div>
                  </div>

                  {/* Experience Card */}
                  <div className="experience-section__card">
                    {/* Card Header */}
                    <div className="experience-section__card-header">
                      <div className="experience-section__season-badge">
                        Season {experience.season}
                      </div>
                      <div 
                        className="experience-section__type-badge"
                        style={{ backgroundColor: typeStyle.color }}
                      >
                        {typeStyle.label}
                      </div>
                    </div>

                    {/* Position and Team */}
                    <div className="experience-section__position">
                      <h3 className="experience-section__position-title">
                        {experience.title}
                      </h3>
                      <p className="experience-section__team-name">
                        {experience.company}
                      </p>
                    </div>

                    {/* Race Metadata */}
                    <div className="experience-section__race-info">
                      <div className="experience-section__race-stat">
                        <span className="experience-section__race-label">Position:</span>
                        <span className="experience-section__race-value">
                          {experience.raceMetadata.position}
                        </span>
                      </div>
                      <div className="experience-section__race-stat">
                        <span className="experience-section__race-label">Performance:</span>
                        <span className="experience-section__race-value">
                          {experience.raceMetadata.lapTime}
                        </span>
                      </div>
                    </div>

                    {/* Key Contributions */}
                    <div className="experience-section__contributions">
                      <h4 className="experience-section__contributions-title">
                        Key Achievements
                      </h4>
                      <ul className="experience-section__contributions-list">
                        {experience.contributions.map((contribution, contribIndex) => (
                          <li 
                            key={contribIndex}
                            className="experience-section__contribution-item"
                            style={{ animationDelay: `${(index * 0.2) + (contribIndex * 0.1)}s` }}
                          >
                            <span className="experience-section__contribution-bullet">▶</span>
                            {contribution}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div className="experience-section__technologies">
                      <h4 className="experience-section__tech-title">Tech Stack</h4>
                      <div className="experience-section__tech-tags">
                        {experience.technologies.map((tech, techIndex) => (
                          <span 
                            key={techIndex}
                            className="experience-section__tech-tag"
                            style={{ animationDelay: `${(index * 0.2) + (techIndex * 0.05)}s` }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Racing Stripes */}
                    <div className="experience-section__card-stripes">
                      <div 
                        className="experience-section__card-stripe"
                        style={{ backgroundColor: typeStyle.color }}
                      ></div>
                    </div>
                  </div>

                  {/* Connection Line */}
                  <div className="experience-section__connection-line"></div>
                </div>
              );
            })}
          </div>

          {/* Championship Summary */}
          <div className={`experience-section__summary ${isVisible ? 'experience-section__summary--visible' : ''}`}>
            <div className="experience-section__summary-card">
              <div className="experience-section__summary-icon">🏁</div>
              <div className="experience-section__summary-content">
                <h3 className="experience-section__summary-title">
                  Championship Summary
                </h3>
                <p className="experience-section__summary-text">
                  From internships to leadership roles, each season has built upon the last, 
                  creating a comprehensive skill set in full-stack development, creative management, 
                  and social impact projects. Ready for the next championship season!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Racing Elements */}
      <div className="experience-section__background">
        <div className="experience-section__track-curves">
          <div className="experience-section__curve experience-section__curve--1"></div>
          <div className="experience-section__curve experience-section__curve--2"></div>
          <div className="experience-section__curve experience-section__curve--3"></div>
        </div>
        <div className="experience-section__racing-lines">
          {[...Array(3)].map((_, i) => (
            <div 
              key={i}
              className="experience-section__racing-line"
              style={{ 
                left: `${30 + i * 20}%`,
                animationDelay: `${i * 1}s`
              }}
            ></div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;