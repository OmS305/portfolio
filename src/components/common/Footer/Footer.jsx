import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__checkered-flag">
        <div className="footer__flag-pattern"></div>
      </div>
      
      <div className="container">
        <div className="footer__content">
          <div className="footer__finish-line">
            <h3>🏁 Race Complete</h3>
            <p>Thanks for visiting my digital garage</p>
          </div>
          
          <div className="footer__info">
            <p>&copy; 2024 Om Satam. Built with React and F1 passion.</p>
            <p>Engineered for performance, designed for impact.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;