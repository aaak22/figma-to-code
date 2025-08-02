import React, { useState } from 'react';
import './SettingsPanel.css';
import RegionSection from './RegionSection';

const SettingsPanel = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [enabledRegions, setEnabledRegions] = useState([
    { id: 'amsterdam-nl', name: 'Amsterdam', country: 'NL', flag: '🇳🇱', continent: 'Europe' },
    { id: 'vienna-at', name: 'Vienna', country: 'AT', flag: '🇦🇹', continent: 'Europe' },
    { id: 'london-gb', name: 'London', country: 'GB', flag: '🇬🇧', continent: 'Europe' },
    { id: 'copenhagen-dk', name: 'Copenhagen', country: 'DK', flag: '🇩🇰', continent: 'Europe' }
  ]);
  
  const [baseRegions, setBaseRegions] = useState([
    { id: 'amsterdam-base', name: 'Amsterdam', country: 'NL', flag: '🇳🇱', continent: 'Europe' },
    { id: 'vienna-base', name: 'Vienna', country: 'AT', flag: '🇦🇹', continent: 'Europe' },
    { id: 'london-base', name: 'London', country: 'GB', flag: '🇬🇧', continent: 'Europe' },
    { id: 'copenhagen-base', name: 'Copenhagen', country: 'DK', flag: '🇩🇰', continent: 'Europe' }
  ]);

  const [expandedContinents, setExpandedContinents] = useState({
    'Europe': true,
    'North America': false,
    'Asia': false,
    'Africa': false,
    'Oceania': false
  });

  const continents = [
    { name: 'Europe', enabledCount: 4, baseCount: 4 },
    { name: 'North America', enabledCount: 0, baseCount: 0 },
    { name: 'Asia', enabledCount: 0, baseCount: 0 },
    { name: 'Africa', enabledCount: 0, baseCount: 0 },
    { name: 'Oceania', enabledCount: 0, baseCount: 0 }
  ];

  const handleEnableAll = (section) => {
    console.log(`Enable all in ${section}`);
  };

  const handleClearAll = (section) => {
    if (section === 'enabled') {
      setEnabledRegions([]);
    } else {
      setBaseRegions([]);
    }
  };

  const toggleContinent = (continentName) => {
    setExpandedContinents(prev => ({
      ...prev,
      [continentName]: !prev[continentName]
    }));
  };

  const getRegionsForContinent = (continentName, isEnabled = true) => {
    const regions = isEnabled ? enabledRegions : baseRegions;
    return regions.filter(region => region.continent === continentName);
  };

  return (
    <div className="settings-panel">
      <div className="settings-header">
        <h1>Settings</h1>
      </div>
      
      <div className="settings-content">
        <div className="regions-container">
          <div className="region-column">
            <div className="column-header">
              <div className="column-title">
                <span>Enabled Regions</span>
                <span className="region-count">({enabledRegions.length})</span>
              </div>
              <div className="column-actions">
                <button 
                  className="action-btn"
                  onClick={() => handleEnableAll('enabled')}
                >
                  Enable all
                </button>
                <button 
                  className="action-btn"
                  onClick={() => handleClearAll('enabled')}
                >
                  Clear all
                </button>
              </div>
            </div>
            
            <div className="search-container">
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="regions-list">
              {continents.map(continent => (
                <RegionSection
                  key={`enabled-${continent.name}`}
                  continent={continent}
                  regions={getRegionsForContinent(continent.name, true)}
                  isExpanded={expandedContinents[continent.name]}
                  onToggle={() => toggleContinent(continent.name)}
                  isEnabled={true}
                />
              ))}
            </div>
          </div>

          <div className="region-column">
            <div className="column-header">
              <div className="column-title">
                <span>Base Regions</span>
                <span className="region-count">({baseRegions.length})</span>
              </div>
              <div className="column-actions">
                <button 
                  className="action-btn"
                  onClick={() => handleEnableAll('base')}
                >
                  Enable all
                </button>
                <button 
                  className="action-btn"
                  onClick={() => handleClearAll('base')}
                >
                  Clear all
                </button>
              </div>
            </div>
            
            <div className="search-container">
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="regions-list">
              {continents.map(continent => (
                <RegionSection
                  key={`base-${continent.name}`}
                  continent={continent}
                  regions={getRegionsForContinent(continent.name, false)}
                  isExpanded={expandedContinents[continent.name]}
                  onToggle={() => toggleContinent(continent.name)}
                  isEnabled={false}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
