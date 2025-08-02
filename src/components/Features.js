import React from 'react';
import './Features.css';

const Features = () => {
  const features = [
    {
      icon: '⚡',
      title: 'Lightning Fast',
      description: 'Optimized for speed and performance with modern web technologies.'
    },
    {
      icon: '📱',
      title: 'Responsive Design',
      description: 'Looks great on all devices - desktop, tablet, and mobile.'
    },
    {
      icon: '🔒',
      title: 'Secure & Reliable',
      description: 'Built with security best practices and enterprise-grade reliability.'
    },
    {
      icon: '🎨',
      title: 'Beautiful UI',
      description: 'Modern, clean design that users love and converts visitors.'
    },
    {
      icon: '🚀',
      title: 'Easy to Use',
      description: 'Intuitive interface that requires no learning curve.'
    },
    {
      icon: '🔧',
      title: 'Customizable',
      description: 'Flexible and customizable to fit your unique needs.'
    }
  ];

  return (
    <section className="features">
      <div className="container">
        <div className="features-header">
          <h2>Why Choose Our Platform?</h2>
          <p>Everything you need to build amazing digital experiences</p>
        </div>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="cta-section">
          <h3>Ready to get started?</h3>
          <p>Join thousands of satisfied customers today</p>
          <button className="btn btn-primary btn-large">Start Free Trial</button>
        </div>
      </div>
    </section>
  );
};

export default Features;
