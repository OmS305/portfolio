import React from 'react';
import { useAppContext } from '../../../context/AppContext';
import './LoadingSpinner.css';

const LoadingSpinner = () => {
  const { isLoading } = useAppContext();

  if (!isLoading) return null;

  return (
    <div className="loading-spinner">
      <div className="loading-spinner__overlay">
        <div className="loading-spinner__content">
          <div className="loading-spinner__wheel">
            <div className="loading-spinner__tire"></div>
            <div className="loading-spinner__rim"></div>
          </div>
          <h2 className="loading-spinner__text">Starting Engines...</h2>
          <div className="loading-spinner__progress">
            <div className="loading-spinner__progress-bar"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;