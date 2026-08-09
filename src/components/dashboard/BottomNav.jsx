import React from 'react';

export const BottomNav = ({ activeTab, setActiveTab }) => {
  const navItems = [
    {
      id: 'home',
      label: 'Home',
      icon: (isActive) => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill={isActive ? "#FF1F5A" : "none"} stroke={isActive ? "#FF1F5A" : "#8E8588"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>
      ),
    },
    {
      id: 'explore',
      label: 'Explore',
      icon: (isActive) => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={isActive ? "#FF1F5A" : "#8E8588"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
      ),
    },
    {
      id: 'reels',
      label: 'Reels',
      icon: (isActive) => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={isActive ? "#FF1F5A" : "#8E8588"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="4.5" ry="4.5"></rect>
          <path d="M9.75 15.02l5.75-3.02-5.75-3.02v6.04z" fill={isActive ? "#FF1F5A" : "#8E8588"}></path>
        </svg>
      ),
    },
    {
      id: 'create',
      label: 'Create',
      icon: (isActive) => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={isActive ? "#FF1F5A" : "#8E8588"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="4" ry="4"></rect>
          <line x1="12" y1="8" x2="12" y2="16"></line>
          <line x1="8" y1="12" x2="16" y2="12"></line>
        </svg>
      ),
    },
    {
      id: 'inbox',
      label: 'Inbox',
      icon: (isActive) => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={isActive ? "#FF1F5A" : "#8E8588"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
      ),
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: (isActive) => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={isActive ? "#FF1F5A" : "#8E8588"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
          <circle cx="12" cy="7" r="4"></circle>
        </svg>
      ),
    },
  ];

  return (
    <nav className="bottom-navigation-bar">
      <div className="bottom-nav-inner">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              className={`bottom-nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <div className="nav-icon-container">
                {item.icon(isActive)}
              </div>
              <span className="nav-label">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
