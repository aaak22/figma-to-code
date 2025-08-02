import React from 'react';
import './RegionSection.css';

const RegionSection = ({ continent, regions, isExpanded, onToggle, isEnabled }) => {
  const getRegionCount = () => {
    if (isEnabled) {
      return continent.enabledCount;
    }
    return continent.baseCount;
  };

  return (
    <div className="region-section">
      <div className="continent-header" onClick={onToggle}>
        <div className="continent-info">
          <span className={`expand-icon ${isExpanded ? 'expanded' : ''}`}>
            {isExpanded ? '▼' : '▶'}
          </span>
          <span className="continent-icon">🌍</span>
          <span className="continent-name">{continent.name}</span>
        </div>
        <div className="continent-stats">
          <span className="stat-label">
            {isEnabled ? 'Enabled Regions:' : 'Base Regions:'}
          </span>
          <span className="stat-count">{getRegionCount()}</span>
        </div>
      </div>
      
      {isExpanded && (
        <div className="regions-list">
          {regions.map(region => (
            <div key={region.id} className="region-item">
              <div className="region-info">
                <span className="region-flag">{region.flag}</span>
                <span className="region-name">{region.name}</span>
              </div>
              <span className="base-badge">BASE</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RegionSection;
