import React, { useState } from 'react';
import LocalVideo from '../LocalVideo';

export const ProfileGrid = ({ posts = [], savedPosts = [], isCurrentUser = false, onSelectMedia }) => {
  const [activeTab, setActiveTab] = useState('posts');

  const videoPosts = posts.filter((p) => p.type === 'video' || p.videoUrl || p.url);

  const displayList = 
    activeTab === 'reels' ? videoPosts :
    activeTab === 'saved' ? savedPosts :
    posts;

  return (
    <div className="profile-grid-section">
      {/* Profile Navigation Tabs */}
      <div className="profile-tabs-header">
        <button
          className={`profile-tab-btn ${activeTab === 'posts' ? 'active' : ''}`}
          onClick={() => setActiveTab('posts')}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="7" height="7"></rect>
            <rect x="14" y="3" width="7" height="7"></rect>
            <rect x="14" y="14" width="7" height="7"></rect>
            <rect x="3" y="14" width="7" height="7"></rect>
          </svg>
          <span>POSTS</span>
        </button>

        <button
          className={`profile-tab-btn ${activeTab === 'reels' ? 'active' : ''}`}
          onClick={() => setActiveTab('reels')}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="2" width="20" height="20" rx="4.5"></rect>
            <path d="M9.75 15.02l5.75-3.02-5.75-3.02v6.04z" fill="currentColor"></path>
          </svg>
          <span>REELS</span>
        </button>

        {isCurrentUser && (
          <button
            className={`profile-tab-btn ${activeTab === 'saved' ? 'active' : ''}`}
            onClick={() => setActiveTab('saved')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
            </svg>
            <span>SAVED</span>
          </button>
        )}
      </div>

      {/* Media Grid Container */}
      <div className="profile-media-grid">
        {displayList.length > 0 ? (
          displayList.map((item) => (
            <div 
              key={item.id} 
              className="grid-media-item"
              onClick={() => onSelectMedia && onSelectMedia(item)}
            >
              <div className="grid-media-content">
                {item.type === 'video' || item.videoUrl ? (
                  <LocalVideo
                    videoUrl={item.videoUrl || item.url}
                    title={item.title}
                    controls={false}
                    muted={true}
                  />
                ) : (
                  <img src={item.url} alt={item.title} className="grid-media-img" />
                )}

                {/* Reel / Video Badge */}
                {(item.type === 'video' || item.videoUrl) && (
                  <div className="grid-reel-badge" title="Reel Video">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="#FFF">
                      <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                  </div>
                )}

                {/* Hover Overlay */}
                <div className="grid-item-overlay">
                  <span className="grid-item-title">{item.title}</span>
                  <span className="grid-item-domain">{item.domain}</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-grid-state">
            <span className="empty-icon">📷</span>
            <p>No {activeTab} available yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileGrid;
