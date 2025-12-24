import React, { useState } from 'react';
import Button from '../../common/Button';
import './ProjectCard.css';

const ProjectCard = ({ 
  title, 
  description, 
  techStack = [], 
  imageUrl, 
  projectUrl, 
  githubUrl,
  reportUrl,
  category = '',
  details = null
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = (e) => {
    e.target.style.display = 'none';
  };

  return (
    <div className={`project-card ${category ? `project-card--${category}` : ''}`}>
      {/* Garage Door Effect */}
      <div className="project-card__garage-door">
        <div className="project-card__door-line"></div>
        <div className="project-card__door-line"></div>
        <div className="project-card__door-line"></div>
      </div>
      
      {/* Project Image */}
      <div className="project-card__image-container">
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt={title}
            className={`project-card__image ${imageLoaded ? 'project-card__image--loaded' : ''}`}
            onLoad={handleImageLoad}
            onError={handleImageError}
          />
        ) : (
          <div className="project-card__image-placeholder">
            <div className="project-card__placeholder-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="project-card__placeholder-text">Project Preview</span>
          </div>
        )}
        
        <div className="project-card__overlay">
          <div className="project-card__overlay-content">
            <h3 className="project-card__overlay-title">{title}</h3>
            <p className="project-card__overlay-description">{description}</p>
          </div>
        </div>
      </div>
      
      {/* Project Content */}
      <div className="project-card__content">
        <div className="project-card__header">
          <h3 className="project-card__title">{title}</h3>
          {category && (
            <span className="project-card__category">{category}</span>
          )}
        </div>
        
        <p className="project-card__description">{description}</p>
        
        {/* Tech Stack */}
        {techStack.length > 0 && (
          <div className="project-card__tech-stack">
            {techStack.map((tech, index) => (
              <span key={index} className="project-card__tech-tag">
                {tech}
              </span>
            ))}
          </div>
        )}
        
        {/* Expanded Details */}
        {details && isExpanded && (
          <div className="project-card__details">
            {details.domain && (
              <div className="project-card__domain">
                <strong>Domain:</strong> {details.domain}
              </div>
            )}
            
            {details.pipeline && (
              <div className="project-card__pipeline">
                <strong>Pipeline:</strong>
                <ul>
                  {details.pipeline.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
        
        {/* Action Buttons */}
        <div className="project-card__actions">
          {githubUrl && (
            <Button 
              variant="outline" 
              size="small"
              onClick={() => window.open(githubUrl, '_blank')}
            >
              GitHub
            </Button>
          )}
          
          {details && (
            <Button 
              variant="ghost" 
              size="small"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? 'Less Details' : 'More Details'}
            </Button>
          )}
        </div>
      </div>
      
      {/* Racing Elements */}
      <div className="project-card__racing-elements">
        <div className="project-card__speed-line"></div>
        <div className="project-card__checkered-flag"></div>
      </div>
    </div>
  );
};

export default ProjectCard;