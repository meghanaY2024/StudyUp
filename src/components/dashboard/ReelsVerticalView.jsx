import React, { useState } from 'react';
import LocalVideo from '../LocalVideo';

export const ReelsVerticalView = ({ videoItems, activeDomain }) => {
  const [activeReelIndex, setActiveReelIndex] = useState(0);

  // Filter video items by active domain if not "All"
  const filteredVideos = videoItems.filter((item) => {
    if (item.type !== 'video' && !item.videoUrl && !item.url) return false;
    if (!activeDomain || activeDomain === 'All') return true;
    return item.domain === activeDomain;
  });

  if (filteredVideos.length === 0) {
    return (
      <div className="reels-empty-state">
        <p>No video reels found for domain: <strong>{activeDomain}</strong></p>
      </div>
    );
  }

  return (
    <div className="reels-vertical-container">
      <div className="reels-snap-viewport">
        {filteredVideos.map((video, idx) => {
          const isActive = activeReelIndex === idx;
          const videoSrc = video.videoUrl || video.url;

          return (
            <div 
              key={video.id} 
              className={`reel-fullscreen-card ${isActive ? 'active' : ''}`}
            >
              {/* Local Video Player for Reels */}
              <LocalVideo
                videoUrl={videoSrc}
                title={video.title}
                autoPlay={true}
                muted={true}
                loop={true}
                controls={false}
              />

              {/* Vertical Actions Sidebar */}
              <div className="reel-right-actions">
                <button className="reel-action-btn">
                  <div className="reel-icon-circle">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="#FF1F5A" stroke="#FF1F5A">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                  </div>
                  <span>Likes</span>
                </button>

                <button className="reel-action-btn">
                  <div className="reel-icon-circle">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                    </svg>
                  </div>
                  <span>Comment</span>
                </button>

                <button className="reel-action-btn">
                  <div className="reel-icon-circle">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2">
                      <line x1="22" y1="2" x2="11" y2="13"></line>
                      <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                    </svg>
                  </div>
                  <span>Share</span>
                </button>
              </div>

              {/* Bottom Creator & Title Overlay */}
              <div className="reel-bottom-info">
                <div className="reel-creator-row">
                  <span className="reel-creator-name">@{video.creator}</span>
                  <span className="reel-domain-tag">{video.domain}</span>
                  <button className="reel-follow-btn">+ Follow</button>
                </div>
                <h3 className="reel-title-text">{video.title}</h3>
                <p className="reel-desc-text">{video.description}</p>
              </div>

              {/* Navigation Up / Down Indicator Arrows */}
              <div className="reel-nav-controls">
                {idx > 0 && (
                  <button 
                    className="reel-nav-btn up" 
                    onClick={() => setActiveReelIndex(idx - 1)}
                    title="Previous Reel"
                  >
                    ▲
                  </button>
                )}
                {idx < filteredVideos.length - 1 && (
                  <button 
                    className="reel-nav-btn down" 
                    onClick={() => setActiveReelIndex(idx + 1)}
                    title="Next Reel"
                  >
                    ▼
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ReelsVerticalView;
