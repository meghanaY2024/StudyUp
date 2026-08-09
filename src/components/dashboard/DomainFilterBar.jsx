import React from 'react';

export const DomainFilterBar = ({ activeDomain, onSelectDomain, counts = {} }) => {
  const domains = [
    { id: 'All', label: 'All Topics', icon: '✨' },
    { id: 'Finance', label: 'Finance', icon: '📈' },
    { id: 'Web Development', label: 'Web Dev', icon: '💻' },
    { id: 'Hardware', label: 'Hardware', icon: '⚡' },
    { id: 'Language', label: 'Language', icon: '🗣️' },
  ];

  return (
    <div className="domain-filter-bar">
      <div className="domain-pills-scroll">
        {domains.map((dom) => {
          const isActive = activeDomain === dom.id;
          const count = counts[dom.id] !== undefined ? counts[dom.id] : '';
          return (
            <button
              key={dom.id}
              className={`domain-pill-btn ${isActive ? 'active' : ''}`}
              onClick={() => onSelectDomain(dom.id)}
            >
              <span className="pill-icon">{dom.icon}</span>
              <span className="pill-label">{dom.label}</span>
              {count > 0 && <span className="pill-count-badge">{count}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default DomainFilterBar;
