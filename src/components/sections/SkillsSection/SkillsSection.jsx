import React, { useState, useEffect, useRef } from 'react';
import TelemetryBar from '../../ui/TelemetryBar';
import { skillsData } from '../../../data';
import './SkillsSection.css';

const SkillsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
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

  // Filter skills based on active category
  const getFilteredSkills = () => {
    if (activeCategory === 'all') {
      return {
        technical: skillsData.technical,
        design: skillsData.design,
        soft: skillsData.soft
      };
    }
    return {
      [activeCategory]: skillsData[activeCategory] || []
    };
  };

  const filteredSkills = getFilteredSkills();

  return (
    <section id="skills" className="skills-section section" ref={sectionRef}>
      <div className="container">
        <div className="skills-section__content">
          {/* Section Header */}
          <div className={`skills-section__header ${isVisible ? 'skills-section__header--visible' : ''}`}>
            <h2 className="skills-section__title">
              <span className="skills-section__title-number">03</span>
              Performance Telemetry
            </h2>
            <p className="skills-section__subtitle">
              Real-time performance metrics from the digital cockpit
            </p>
          </div>

          {/* Dashboard Controls */}
          <div className={`skills-section__controls ${isVisible ? 'skills-section__controls--visible' : ''}`}>
            <div className="skills-section__filter-tabs">
              <button 
                className={`skills-section__tab ${activeCategory === 'all' ? 'skills-section__tab--active' : ''}`}
                onClick={() => setActiveCategory('all')}
              >
                <span className="skills-section__tab-icon">📊</span>
                All Systems
              </button>
              <button 
                className={`skills-section__tab ${activeCategory === 'technical' ? 'skills-section__tab--active' : ''}`}
                onClick={() => setActiveCategory('technical')}
              >
                <span className="skills-section__tab-icon">⚡</span>
                Technical
              </button>
              <button 
                className={`skills-section__tab ${activeCategory === 'design' ? 'skills-section__tab--active' : ''}`}
                onClick={() => setActiveCategory('design')}
              >
                <span className="skills-section__tab-icon">🎨</span>
                Design
              </button>
              <button 
                className={`skills-section__tab ${activeCategory === 'soft' ? 'skills-section__tab--active' : ''}`}
                onClick={() => setActiveCategory('soft')}
              >
                <span className="skills-section__tab-icon">🏆</span>
                Leadership
              </button>
            </div>

            {/* Performance Summary */}
            <div className="skills-section__performance-summary">
              <div className="skills-section__summary-stat">
                <span className="skills-section__summary-value">
                  {skillsData.technical.length + skillsData.design.length + skillsData.soft.length}
                </span>
                <span className="skills-section__summary-label">Total Skills</span>
              </div>
              <div className="skills-section__summary-stat">
                <span className="skills-section__summary-value">95%</span>
                <span className="skills-section__summary-label">Peak Performance</span>
              </div>
              <div className="skills-section__summary-stat">
                <span className="skills-section__summary-value">3+</span>
                <span className="skills-section__summary-label">Years Experience</span>
              </div>
            </div>
          </div>

          {/* Telemetry Dashboard */}
          <div className={`skills-section__dashboard ${isVisible ? 'skills-section__dashboard--visible' : ''}`}>
            {/* Technical Skills */}
            {(activeCategory === 'all' || activeCategory === 'technical') && (
              <div className="skills-section__category-section">
                <div className="skills-section__category-header">
                  <h3 className="skills-section__category-title">
                    <span className="skills-section__category-icon">⚡</span>
                    Technical Stack
                  </h3>
                  <div className="skills-section__category-badge skills-section__category-badge--technical">
                    {skillsData.technical.length} Skills
                  </div>
                </div>
                <div className="skills-section__telemetry-grid">
                  {filteredSkills.technical?.map((skill, index) => (
                    <TelemetryBar
                      key={skill.name}
                      label={skill.name}
                      value={skill.level}
                      color="racing-red"
                      category={skill.category}
                      delay={index * 100}
                      animated={isVisible}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Design Skills */}
            {(activeCategory === 'all' || activeCategory === 'design') && (
              <div className="skills-section__category-section">
                <div className="skills-section__category-header">
                  <h3 className="skills-section__category-title">
                    <span className="skills-section__category-icon">🎨</span>
                    Design & Tools
                  </h3>
                  <div className="skills-section__category-badge skills-section__category-badge--design">
                    {skillsData.design.length} Skills
                  </div>
                </div>
                <div className="skills-section__telemetry-grid">
                  {filteredSkills.design?.map((skill, index) => (
                    <TelemetryBar
                      key={skill.name}
                      label={skill.name}
                      value={skill.level}
                      color="accent-gold"
                      category={skill.category}
                      delay={index * 100 + 300}
                      animated={isVisible}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Soft Skills */}
            {(activeCategory === 'all' || activeCategory === 'soft') && (
              <div className="skills-section__category-section">
                <div className="skills-section__category-header">
                  <h3 className="skills-section__category-title">
                    <span className="skills-section__category-icon">🏆</span>
                    Leadership & Soft Skills
                  </h3>
                  <div className="skills-section__category-badge skills-section__category-badge--soft">
                    {skillsData.soft.length} Skills
                  </div>
                </div>
                <div className="skills-section__telemetry-grid">
                  {filteredSkills.soft?.map((skill, index) => (
                    <TelemetryBar
                      key={skill.name}
                      label={skill.name}
                      value={skill.level}
                      color="success-green"
                      category={skill.category}
                      delay={index * 100 + 600}
                      animated={isVisible}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Performance Insights */}
          <div className={`skills-section__insights ${isVisible ? 'skills-section__insights--visible' : ''}`}>
            <div className="skills-section__insight-card">
              <div className="skills-section__insight-icon">🚀</div>
              <div className="skills-section__insight-content">
                <h4 className="skills-section__insight-title">Peak Performance</h4>
                <p className="skills-section__insight-text">
                  Consistently delivering high-quality solutions with 95% React proficiency and strong full-stack capabilities.
                </p>
              </div>
            </div>
            
            <div className="skills-section__insight-card">
              <div className="skills-section__insight-icon">⚡</div>
              <div className="skills-section__insight-content">
                <h4 className="skills-section__insight-title">Rapid Development</h4>
                <p className="skills-section__insight-text">
                  MERN stack expertise enables fast prototyping and scalable application development.
                </p>
              </div>
            </div>
            
            <div className="skills-section__insight-card">
              <div className="skills-section__insight-icon">🎯</div>
              <div className="skills-section__insight-content">
                <h4 className="skills-section__insight-title">Strategic Leadership</h4>
                <p className="skills-section__insight-text">
                  92% leadership performance with proven track record in team coordination and project management.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background HUD Elements */}
      <div className="skills-section__background">
        <div className="skills-section__hud-grid">
          <div className="skills-section__grid-line skills-section__grid-line--horizontal"></div>
          <div className="skills-section__grid-line skills-section__grid-line--vertical"></div>
        </div>
        <div className="skills-section__radar-sweep"></div>
        <div className="skills-section__data-streams">
          {[...Array(5)].map((_, i) => (
            <div 
              key={i} 
              className="skills-section__data-stream"
              style={{ 
                left: `${20 + i * 15}%`,
                animationDelay: `${i * 0.5}s`
              }}
            ></div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;