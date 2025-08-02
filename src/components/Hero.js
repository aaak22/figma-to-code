import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Build Amazing Digital Experiences</h1>
            <p>
              Create stunning websites and applications with our modern design system. 
              Fast, responsive, and built for the future.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary btn-large">Get Started</button>
              <button className="btn btn-outline btn-large">Learn More</button>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">10k+</span>
                <span className="stat-label">Happy Customers</span>
              </div>
              <div className="stat">
                <span className="stat-number">99.9%</span>
                <span className="stat-label">Uptime</span>
              </div>
              <div className="stat">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Support</span>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-placeholder">
              <div className="placeholder-content">
                <div className="placeholder-icon">🚀</div>
                <p>Your Amazing Visual Here</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
