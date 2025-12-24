import React, { useState, useEffect, useRef } from 'react';
import './TelemetryBar.css';

const TelemetryBar = ({ 
  label, 
  value, 
  maxValue = 100, 
  color = 'racing-red',
  animated = true,
  showValue = true,
  category = '',
  delay = 0
}) => {
  const [animatedValue, setAnimatedValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const barRef = useRef(null);

  // Intersection Observer for scroll-triggered animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (barRef.current) {
      observer.observe(barRef.current);
    }

    return () => {
      if (barRef.current) {
        observer.unobserve(barRef.current);
      }
    };
  }, []);

  // Animate value when visible
  useEffect(() => {
    if (isVisible && animated) {
      const timer = setTimeout(() => {
        const duration = 1500;
        const steps = 60;
        const increment = value / steps;
        let current = 0;

        const animate = () => {
          current += increment;
          if (current >= value) {
            setAnimatedValue(value);
          } else {
            setAnimatedValue(Math.floor(current));
            requestAnimationFrame(animate);
          }
        };

        animate();
      }, delay);

      return () => clearTimeout(timer);
    } else if (!animated) {
      setAnimatedValue(value);
    }
  }, [isVisible, animated, value, delay]);

  const percentage = (animatedValue / maxValue) * 100;
  const colorClass = `telemetry-bar--${color}`;

  return (
    <div 
      ref={barRef}
      className={`telemetry-bar ${colorClass} ${category ? `telemetry-bar--${category}` : ''}`}
    >
      <div className="telemetry-bar__header">
        <span className="telemetry-bar__label">{label}</span>
        {showValue && (
          <span className="telemetry-bar__value">
            {animatedValue}
            {maxValue === 100 && '%'}
          </span>
        )}
      </div>
      
      <div className="telemetry-bar__track">
        <div className="telemetry-bar__grid">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="telemetry-bar__grid-line" />
          ))}
        </div>
        
        <div 
          className="telemetry-bar__fill"
          style={{ 
            width: `${percentage}%`,
            animationDelay: `${delay}ms`
          }}
        >
          <div className="telemetry-bar__glow" />
          <div className="telemetry-bar__pulse" />
        </div>
        
        <div className="telemetry-bar__markers">
          <span className="telemetry-bar__marker telemetry-bar__marker--start">0</span>
          <span className="telemetry-bar__marker telemetry-bar__marker--mid">50</span>
          <span className="telemetry-bar__marker telemetry-bar__marker--end">{maxValue}</span>
        </div>
      </div>
      
      {category && (
        <div className="telemetry-bar__category">
          <span className="telemetry-bar__category-badge">{category}</span>
        </div>
      )}
    </div>
  );
};

export default TelemetryBar;