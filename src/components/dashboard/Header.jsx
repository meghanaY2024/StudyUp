import React from 'react';
import { useNavigate } from 'react-router-dom';
import profiles from '../../data/profiles';

export const Header = ({ searchQuery, setSearchQuery, user, onLogout }) => {
  const navigate = useNavigate();

  // Find matching profiles when search query is typed
  const matchingProfiles = searchQuery && searchQuery.trim() !== ''
    ? Object.values(profiles).filter((p) => {
        if (p.username === 'me') return false; // skip duplicate 'me' key
        const q = searchQuery.toLowerCase();
        return (
          p.displayName.toLowerCase().includes(q) ||
          p.username.toLowerCase().includes(q) ||
          (p.domain && p.domain.toLowerCase().includes(q))
        );
      }).slice(0, 5)
    : [];

  return (
    <header className="feed-header">
      <div className="feed-header-left">
        <div className="studyup-brand-logo" onClick={() => navigate('/dashboard')} style={{ cursor: 'pointer' }}>
          <div className="brand-icon-wrapper">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path 
                d="M3 17L9 11L13 15L21 7" 
                stroke="#FF1F5A" 
                strokeWidth="3.2" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
              />
              <path 
                d="M17 7H21V11" 
                stroke="#FF1F5A" 
                strokeWidth="3.2" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
              />
              <circle cx="21" cy="7" r="2.5" fill="#FF1F5A" />
            </svg>
          </div>
          <span className="brand-title">Study<span className="brand-accent">Up</span></span>
        </div>
      </div>

      <div className="feed-header-center" style={{ position: 'relative' }}>
        <div className="search-input-wrapper">
          <input 
            type="text" 
            placeholder="Search topics, creators, or videos" 
            value={searchQuery} 
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </div>

        {/* Search Results Dropdown */}
        {matchingProfiles.length > 0 && (
          <div className="search-results-dropdown" style={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            left: 0,
            right: 0,
            backgroundColor: '#0B0508',
            border: '1px solid #28121D',
            borderRadius: '12px',
            boxShadow: '0 12px 30px rgba(0,0,0,0.6)',
            zIndex: 100,
            overflow: 'hidden'
          }}>
            {matchingProfiles.map((p) => (
              <div 
                key={p.username} 
                className="search-result-row"
                onClick={() => {
                  setSearchQuery('');
                  navigate(`/profile/${p.username}`);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 16px',
                  cursor: 'pointer',
                  borderBottom: '1px solid #180B12',
                  transition: 'background 0.2s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#180B12'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <img 
                  src={p.profileImage} 
                  alt={p.displayName} 
                  style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }} 
                />
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#FFF' }}>{p.displayName}</span>
                  <span style={{ fontSize: '0.75rem', color: '#8E8588' }}>@{p.username} · {p.domain || p.role}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="feed-header-right">
        {user && (
          <div className="user-profile-badge">
            <span 
              className="user-name-tag" 
              onClick={() => navigate('/profile/me')}
              style={{ cursor: 'pointer' }}
            >
              {user.phone || 'Learner'}
            </span>
            <button className="header-logout-btn" onClick={onLogout} title="Sign Out">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
              </svg>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
