import React, { useState, useEffect, useRef } from 'react';
import Button from '../../common/Button';
import { personalInfo } from '../../../data';
import './ContactSection.css';

const ContactSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formStatus, setFormStatus] = useState('');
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

  // Copy email to clipboard
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setFormStatus('email-copied');
      setTimeout(() => setFormStatus(''), 2000);
    } catch (err) {
      console.error('Failed to copy email:', err);
    }
  };

  return (
    <section id="contact" className="contact-section section" ref={sectionRef}>
      <div className="container">
        <div className="contact-section__content">
          {/* Section Header */}
          <div className={`contact-section__header ${isVisible ? 'contact-section__header--visible' : ''}`}>
            <h2 className="contact-section__title">
              <span className="contact-section__title-number">07</span>
              Finish Line
            </h2>
            <p className="contact-section__subtitle">
              Cross the finish line and start the conversation
            </p>
          </div>

          {/* Main Contact Content */}
          <div className="contact-section__main">
            {/* Contact Information */}
            <div className={`contact-section__info ${isVisible ? 'contact-section__info--visible' : ''}`}>
              <div className="contact-section__info-header">
                <h3 className="contact-section__info-title">
                  <span className="contact-section__info-icon">🏁</span>
                  Ready to Race Together?
                </h3>
                <p className="contact-section__info-description">
                  Let's build something amazing at digital speed. Whether it's a new project, 
                  collaboration opportunity, or just a chat about F1 and technology.
                </p>
              </div>

              {/* Contact Details */}
              <div className="contact-section__details">
                <div className="contact-section__detail-card" onClick={copyEmail}>
                  <div className="contact-section__detail-icon">📧</div>
                  <div className="contact-section__detail-content">
                    <span className="contact-section__detail-label">Email</span>
                    <span className="contact-section__detail-value">{personalInfo.email}</span>
                    <span className="contact-section__detail-hint">Click to copy</span>
                  </div>
                </div>

                <div className="contact-section__detail-card">
                  <div className="contact-section__detail-icon">💼</div>
                  <div className="contact-section__detail-content">
                    <span className="contact-section__detail-label">LinkedIn</span>
                    <span className="contact-section__detail-value">Connect professionally</span>
                    <Button 
                      variant="ghost" 
                      size="small"
                      onClick={() => window.open(personalInfo.socialLinks.linkedin, '_blank')}
                    >
                      View Profile
                    </Button>
                  </div>
                </div>
              </div>

              {/* Status Messages */}
              {formStatus === 'email-copied' && (
                <div className="contact-section__form-status contact-section__form-status--info">
                  <span className="contact-section__status-icon">📋</span>
                  Email copied to clipboard!
                </div>
              )}

              {/* Educational Background */}
              <div className="contact-section__education">
                <h4 className="contact-section__education-title">Racing Credentials</h4>
                <div className="contact-section__education-grid">
                  <div className="contact-section__education-item">
                    <span className="contact-section__education-degree">
                      {personalInfo.education.current.degree}
                    </span>
                    <span className="contact-section__education-institution">
                      {personalInfo.education.current.institution}
                    </span>
                    <span className="contact-section__education-grade">
                      CGPA: {personalInfo.education.current.cgpa}
                    </span>
                  </div>
                  
                  {personalInfo.education.previous.map((edu, index) => (
                    <div key={index} className="contact-section__education-item">
                      <span className="contact-section__education-degree">{edu.level}</span>
                      <span className="contact-section__education-institution">{edu.institution}</span>
                      <span className="contact-section__education-grade">{edu.year}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Final Call to Action */}
          <div className={`contact-section__cta ${isVisible ? 'contact-section__cta--visible' : ''}`}>
            <div className="contact-section__cta-content">
              <h3 className="contact-section__cta-title">Ready to Build the Future?</h3>
              <p className="contact-section__cta-text">
                Let's engineer digital experiences that perform at race pace and deliver championship results.
              </p>
              <div className="contact-section__cta-actions">
                <Button 
                  variant="outline" 
                  size="large"
                  onClick={() => window.open(personalInfo.socialLinks.linkedin, '_blank')}
                >
                  Connect on LinkedIn
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Finish Line Elements */}
      <div className="contact-section__background">
        <div className="contact-section__checkered-flag">
          <div className="contact-section__flag-pattern"></div>
        </div>
        <div className="contact-section__finish-line">
          <div className="contact-section__finish-stripe contact-section__finish-stripe--1"></div>
          <div className="contact-section__finish-stripe contact-section__finish-stripe--2"></div>
          <div className="contact-section__finish-stripe contact-section__finish-stripe--3"></div>
        </div>
        <div className="contact-section__victory-sparks">
          {[...Array(12)].map((_, i) => (
            <div 
              key={i}
              className="contact-section__spark"
              style={{ 
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${1 + Math.random()}s`
              }}
            ></div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;