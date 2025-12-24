import React, { useState, useEffect, useRef } from 'react';
import { achievementsData, achievementsConfig } from '../../../data';
import './AchievementsSection.css';

const AchievementsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counters, setCounters] = useState({});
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

  // Counter animations for statistics
  useEffect(() => {
    if (!isVisible) return;

    const stats = achievementsData.statistics;
    const animateCounter = (key, targetValue) => {
      let current = 0;
      const increment = targetValue / 50;
      const timer = setInterval(() => {
        current += increment;
        if (current >= targetValue) {
          setCounters(prev => ({ ...prev, [key]: targetValue }));
          clearInterval(timer);
        } else {
          setCounters(prev => ({ ...prev, [key]: Math.floor(current) }));
        }
      }, 30);
    };

    // Animate numeric counters
    animateCounter('totalAchievements', stats.totalAchievements);
    animateCounter('leadershipRoles', stats.leadershipRoles);
    animateCounter('yearsOfLeadership', stats.yearsOfLeadership);
    animateCounter('projectsLed', stats.projectsLed);
    animateCounter('teamMembersManaged', stats.teamMembersManaged);
  }, [isVisible]);

  return (
    <section id="achievements" className="achievements-section section" ref={sectionRef}>
      <div className="container">
        <div className="achievements-section__content">
          {/* Section Header */}
          <div className={`achievements-section__header ${isVisible ? 'achievements-section__header--visible' : ''}`}>
            <h2 className="achievements-section__title">
              <span className="achievements-section__title-number">06</span>
              Championship Trophies
            </h2>
            <p className="achievements-section__subtitle">
              Victory podium showcasing racing achievements and leadership excellence
            </p>
          </div>

          {/* Championship Podium */}
          <div className={`achievements-section__podium ${isVisible ? 'achievements-section__podium--visible' : ''}`}>
            <div className="achievements-section__podium-container">
              {achievementsData.major.map((achievement, index) => {
                const podiumStyle = achievementsConfig.podiumStyles[achievement.position];
                
                // Safety check to prevent undefined errors
                if (!podiumStyle) {
                  console.error(`No podium style found for position: ${achievement.position}`);
                  return null;
                }
                
                return (
                  <div
                    key={achievement.id}
                    className={`achievements-section__podium-position achievements-section__podium-position--${achievement.position}`}
                    style={{ animationDelay: `${index * 0.3}s` }}
                  >
                    {/* Trophy */}
                    <div className="achievements-section__trophy">
                      <div 
                        className="achievements-section__trophy-cup"
                        style={{ background: podiumStyle.gradient }}
                      >
                        <span className="achievements-section__trophy-medal">
                          {podiumStyle?.medal || "🏆"}
                        </span>
                      </div>
                      <div className="achievements-section__trophy-base">
                        <span className="achievements-section__trophy-position">
                          {achievement.position === 1 ? '1st' : achievement.position === 2 ? '2nd' : '3rd'} Place
                        </span>
                      </div>
                    </div>

                    {/* Achievement Details */}
                    <div className="achievements-section__achievement-card">
                      <div className="achievements-section__achievement-header">
                        <h3 className="achievements-section__achievement-title">
                          {achievement.title}
                        </h3>
                        <div className="achievements-section__achievement-year">
                          {achievement.year}
                        </div>
                      </div>

                      <div className="achievements-section__achievement-details">
                        <div className="achievements-section__achievement-project">
                          <span className="achievements-section__detail-label">Project:</span>
                          <span className="achievements-section__detail-value">
                            {achievement.details.project}
                          </span>
                        </div>
                        
                        <div className="achievements-section__achievement-tech">
                          <span className="achievements-section__detail-label">Technology:</span>
                          <span className="achievements-section__detail-value">
                            {achievement.details.technology}
                          </span>
                        </div>
                        
                        <div className="achievements-section__achievement-prize">
                          <span className="achievements-section__detail-label">Prize:</span>
                          <span className="achievements-section__detail-value achievements-section__detail-value--prize">
                            {achievement.details.prize}
                          </span>
                        </div>
                      </div>

                      {/* Racing Metadata */}
                      <div className="achievements-section__race-info">
                        <div className="achievements-section__race-stat">
                          <span className="achievements-section__race-label">Championship:</span>
                          <span className="achievements-section__race-value">
                            {achievement.raceMetadata.championship}
                          </span>
                        </div>
                        <div className="achievements-section__race-stat">
                          <span className="achievements-section__race-label">Points:</span>
                          <span className="achievements-section__race-value">
                            {achievement.raceMetadata.points}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Podium Platform */}
                    <div 
                      className="achievements-section__podium-platform"
                      style={{ 
                        height: podiumStyle?.height || "80px",
                        background: podiumStyle?.gradient || "var(--metallic-grey)"
                      }}
                    >
                      <div className="achievements-section__platform-number">
                        {achievement.position}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Leadership Team Strategy */}
          <div className={`achievements-section__leadership ${isVisible ? 'achievements-section__leadership--visible' : ''}`}>
            <div className="achievements-section__leadership-header">
              <h3 className="achievements-section__leadership-title">
                <span className="achievements-section__leadership-icon">👑</span>
                Team Strategy & Leadership
              </h3>
              <div className="achievements-section__leadership-badge">
                {achievementsData.leadership.length} Leadership Roles
              </div>
            </div>

            <div className="achievements-section__leadership-grid">
              {achievementsData.leadership.map((role, index) => {
                const levelStyle = achievementsConfig.leadershipStyles[role.level];
                
                // Safety check for levelStyle
                if (!levelStyle) {
                  console.error(`No leadership style found for level: ${role.level}`);
                  return null;
                }
                
                return (
                  <div
                    key={role.id}
                    className="achievements-section__leadership-card"
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    {/* Role Header */}
                    <div className="achievements-section__role-header">
                      <div className="achievements-section__role-icon">
                        {levelStyle?.icon || "👤"}
                      </div>
                      <div className="achievements-section__role-info">
                        <h4 className="achievements-section__role-title">
                          {role.title}
                        </h4>
                        <p className="achievements-section__role-org">
                          {role.organization}
                        </p>
                      </div>
                      <div 
                        className="achievements-section__role-badge"
                        style={{ backgroundColor: levelStyle?.color || "var(--metallic-grey)" }}
                      >
                        {levelStyle?.badge || "Role"}
                      </div>
                    </div>

                    {/* Duration */}
                    <div className="achievements-section__role-duration">
                      <span className="achievements-section__duration-label">Duration:</span>
                      <span className="achievements-section__duration-value">{role.duration}</span>
                    </div>

                    {/* Key Achievements */}
                    <div className="achievements-section__role-achievements">
                      <h5 className="achievements-section__achievements-title">Key Achievements</h5>
                      <ul className="achievements-section__achievements-list">
                        {role.achievements.slice(0, 2).map((achievement, achIndex) => (
                          <li key={achIndex} className="achievements-section__achievement-item">
                            <span className="achievements-section__achievement-bullet">▶</span>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Team Metadata */}
                    <div className="achievements-section__team-info">
                      <div className="achievements-section__team-stat">
                        <span className="achievements-section__team-label">Position:</span>
                        <span className="achievements-section__team-value">
                          {role.teamMetadata?.position || "N/A"}
                        </span>
                      </div>
                      <div className="achievements-section__team-stat">
                        <span className="achievements-section__team-label">Team Size:</span>
                        <span className="achievements-section__team-value">
                          {role.teamMetadata?.teamSize || "N/A"}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Championship Statistics */}
          <div className={`achievements-section__statistics ${isVisible ? 'achievements-section__statistics--visible' : ''}`}>
            <div className="achievements-section__stats-header">
              <h3 className="achievements-section__stats-title">
                <span className="achievements-section__stats-icon">📊</span>
                Championship Statistics
              </h3>
            </div>

            <div className="achievements-section__stats-grid">
              <div className="achievements-section__stat-card">
                <div className="achievements-section__stat-icon">🏆</div>
                <div className="achievements-section__stat-content">
                  <span className="achievements-section__stat-value">
                    {counters.totalAchievements || 0}
                  </span>
                  <span className="achievements-section__stat-label">Total Achievements</span>
                </div>
              </div>

              <div className="achievements-section__stat-card">
                <div className="achievements-section__stat-icon">👑</div>
                <div className="achievements-section__stat-content">
                  <span className="achievements-section__stat-value">
                    {counters.leadershipRoles || 0}
                  </span>
                  <span className="achievements-section__stat-label">Leadership Roles</span>
                </div>
              </div>

              <div className="achievements-section__stat-card">
                <div className="achievements-section__stat-icon">⏱️</div>
                <div className="achievements-section__stat-content">
                  <span className="achievements-section__stat-value">
                    {counters.yearsOfLeadership || 0}+
                  </span>
                  <span className="achievements-section__stat-label">Years Leadership</span>
                </div>
              </div>

              <div className="achievements-section__stat-card">
                <div className="achievements-section__stat-icon">🎯</div>
                <div className="achievements-section__stat-content">
                  <span className="achievements-section__stat-value">
                    {counters.projectsLed || 0}
                  </span>
                  <span className="achievements-section__stat-label">Projects Led</span>
                </div>
              </div>

              <div className="achievements-section__stat-card">
                <div className="achievements-section__stat-icon">👥</div>
                <div className="achievements-section__stat-content">
                  <span className="achievements-section__stat-value">
                    {counters.teamMembersManaged || 0}+
                  </span>
                  <span className="achievements-section__stat-label">Team Members</span>
                </div>
              </div>

              <div className="achievements-section__stat-card">
                <div className="achievements-section__stat-icon">🌍</div>
                <div className="achievements-section__stat-content">
                  <span className="achievements-section__stat-value">500+</span>
                  <span className="achievements-section__stat-label">Community Impact</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Racing Elements */}
      <div className="achievements-section__background">
        <div className="achievements-section__trophy-lights">
          {[...Array(8)].map((_, i) => (
            <div 
              key={i}
              className="achievements-section__trophy-light"
              style={{ 
                left: `${10 + i * 12}%`,
                animationDelay: `${i * 0.2}s`
              }}
            ></div>
          ))}
        </div>
        <div className="achievements-section__victory-confetti">
          {[...Array(15)].map((_, i) => (
            <div 
              key={i}
              className="achievements-section__confetti"
              style={{ 
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            ></div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;