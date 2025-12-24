import React, { useState, useEffect, useRef } from 'react';
import ProjectCard from '../../ui/ProjectCard';
import { projectsData, projectsConfig } from '../../../data';
import './ProjectsSection.css';

const ProjectsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [filteredProjects, setFilteredProjects] = useState(projectsData);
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

  // Filter projects based on active filter
  useEffect(() => {
    let filtered = projectsData;
    
    switch (activeFilter) {
      case 'machine-learning':
        filtered = projectsData.filter(project => project.category === 'machine-learning');
        break;
      case 'web-development':
        filtered = projectsData.filter(project => project.category === 'web-development');
        break;
      case 'completed':
        filtered = projectsData.filter(project => project.status === 'completed');
        break;
      default:
        filtered = projectsData;
    }
    
    setFilteredProjects(filtered);
  }, [activeFilter]);

  return (
    <section id="projects" className="projects-section section" ref={sectionRef}>
      <div className="container">
        <div className="projects-section__content">
          {/* Section Header */}
          <div className={`projects-section__header ${isVisible ? 'projects-section__header--visible' : ''}`}>
            <h2 className="projects-section__title">
              <span className="projects-section__title-number">05</span>
              Digital Garage
            </h2>
            <p className="projects-section__subtitle">
              High-performance projects engineered for maximum impact
            </p>
          </div>

          {/* Garage Control Panel */}
          <div className={`projects-section__controls ${isVisible ? 'projects-section__controls--visible' : ''}`}>
            <div className="projects-section__garage-status">
              <div className="projects-section__status-indicator">
                <div className="projects-section__status-light projects-section__status-light--active"></div>
                <span className="projects-section__status-text">Garage Active</span>
              </div>
              <div className="projects-section__project-count">
                <span className="projects-section__count-value">{filteredProjects.length}</span>
                <span className="projects-section__count-label">Projects Ready</span>
              </div>
            </div>

            {/* Filter Controls */}
            <div className="projects-section__filters">
              {projectsConfig.filters.map((filter) => (
                <button
                  key={filter.value}
                  className={`projects-section__filter-btn ${
                    activeFilter === filter.value ? 'projects-section__filter-btn--active' : ''
                  }`}
                  onClick={() => setActiveFilter(filter.value)}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* Project Garage Grid */}
          <div className={`projects-section__garage ${isVisible ? 'projects-section__garage--visible' : ''}`}>
            <div className="projects-section__garage-header">
              <h3 className="projects-section__garage-title">
                <span className="projects-section__garage-icon">🏎️</span>
                Project Garage
              </h3>
              <div className="projects-section__garage-info">
                <span className="projects-section__garage-bay-count">
                  {filteredProjects.length} Bay{filteredProjects.length !== 1 ? 's' : ''} Active
                </span>
              </div>
            </div>

            <div className="projects-section__projects-grid">
              {filteredProjects.map((project, index) => (
                <div
                  key={project.id}
                  className="projects-section__project-bay"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="projects-section__bay-number">
                    Bay {String(index + 1).padStart(2, '0')}
                  </div>
                  
                  <ProjectCard
                    title={project.title}
                    description={project.description}
                    techStack={project.techStack}
                    category={project.category}
                    projectUrl={project.links.live}
                    githubUrl={project.links.github}
                    reportUrl={project.links.report}
                    details={project.details}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Garage Statistics */}
          <div className={`projects-section__stats ${isVisible ? 'projects-section__stats--visible' : ''}`}>
            <div className="projects-section__stat-card">
              <div className="projects-section__stat-icon">⚡</div>
              <div className="projects-section__stat-content">
                <span className="projects-section__stat-value">{projectsData.length}</span>
                <span className="projects-section__stat-label">Total Projects</span>
              </div>
            </div>
            
            <div className="projects-section__stat-card">
              <div className="projects-section__stat-icon">🔧</div>
              <div className="projects-section__stat-content">
                <span className="projects-section__stat-value">
                  {new Set(projectsData.flatMap(p => p.techStack)).size}
                </span>
                <span className="projects-section__stat-label">Technologies Used</span>
              </div>
            </div>
            
            <div className="projects-section__stat-card">
              <div className="projects-section__stat-icon">🚀</div>
              <div className="projects-section__stat-content">
                <span className="projects-section__stat-value">100%</span>
                <span className="projects-section__stat-label">Completion Rate</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Garage Elements */}
      <div className="projects-section__background">
        <div className="projects-section__garage-doors">
          {[...Array(4)].map((_, i) => (
            <div 
              key={i}
              className="projects-section__garage-door"
              style={{ 
                left: `${20 + i * 20}%`,
                animationDelay: `${i * 0.5}s`
              }}
            ></div>
          ))}
        </div>
        <div className="projects-section__pit-lane">
          <div className="projects-section__lane-line projects-section__lane-line--1"></div>
          <div className="projects-section__lane-line projects-section__lane-line--2"></div>
        </div>
        <div className="projects-section__garage-lights">
          {[...Array(6)].map((_, i) => (
            <div 
              key={i}
              className="projects-section__garage-light"
              style={{ 
                left: `${15 + i * 15}%`,
                animationDelay: `${i * 0.3}s`
              }}
            ></div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;