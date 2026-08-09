import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/dashboard/Header';
import BottomNav from '../../components/dashboard/BottomNav';
import LocalVideo from '../../components/LocalVideo';
import { useFollow } from '../../context/FollowContext';
import educationalContent from '../../data/educationalContent';
import './ReelsPage.css';

export const ReelsPage = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const { isFollowing: checkFollowing, toggleFollow } = useFollow();

  // Local interaction states per video ID
  const [likesMap, setLikesMap] = useState({});
  const [savedMap, setSavedMap] = useState({});
  const [activeCommentVideo, setActiveCommentVideo] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Filter video items from educational content catalog
  const reelsList = educationalContent.filter(
    (item) => item.type === 'video' || item.videoUrl || item.url
  );

  const toggleLike = (id) => {
    setLikesMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSave = (id) => {
    setSavedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getCreatorAvatar = (creatorName) => {
    const seed = encodeURIComponent(creatorName || 'StudyUp');
    return `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&backgroundColor=ff1f5a`;
  };

  return (
    <div className="studyup-reels-root animate-page">
      {/* App Header */}
      <Header 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
        user={user} 
        onLogout={onLogout} 
      />

      {/* Main Fullscreen Vertical Reels Container */}
      <div className="reels-page-viewport">
        <div className="reels-snap-feed">
          {reelsList.map((video) => {
            const videoSrc = video.videoUrl || video.url;
            const creatorUser = video.creatorUsername || (video.creator || 'krishnaik').toLowerCase().replace(/[^a-z0-9]/g, '');
            const followingStatus = checkFollowing(creatorUser);
            const isLiked = !!likesMap[video.id];
            const isSaved = !!savedMap[video.id];

            return (
              <div key={video.id} className="single-reel-card">
                {/* Background Fullscreen Video Player */}
                <div className="reel-video-wrapper">
                  <LocalVideo
                    videoUrl={videoSrc}
                    title={video.title}
                    autoPlay={true}
                    muted={true}
                    loop={true}
                    controls={false}
                    objectFit="cover"
                  />
                </div>

                {/* Right Side Interaction Action Bar */}
                <div className="reel-actions-column">
                  {/* Like Button */}
                  <button 
                    className={`reel-action-btn ${isLiked ? 'active' : ''}`}
                    onClick={() => toggleLike(video.id)}
                  >
                    <div className="action-circle">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill={isLiked ? "#FF1F5A" : "none"} stroke={isLiked ? "#FF1F5A" : "#FFF"} strokeWidth="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                      </svg>
                    </div>
                    <span className="action-label">{isLiked ? '1.2K' : '1.1K'}</span>
                  </button>

                  {/* Comment Button */}
                  <button 
                    className="reel-action-btn"
                    onClick={() => setActiveCommentVideo(video)}
                  >
                    <div className="action-circle">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2">
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                      </svg>
                    </div>
                    <span className="action-label">142</span>
                  </button>

                  {/* Share Button */}
                  <button className="reel-action-btn" onClick={() => alert("Reel link copied to clipboard!")}>
                    <div className="action-circle">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2">
                        <line x1="22" y1="2" x2="11" y2="13"></line>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                      </svg>
                    </div>
                    <span className="action-label">Share</span>
                  </button>

                  {/* Save Button */}
                  <button 
                    className={`reel-action-btn ${isSaved ? 'active' : ''}`}
                    onClick={() => toggleSave(video.id)}
                  >
                    <div className="action-circle">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill={isSaved ? "#FFF" : "none"} stroke="#FFF" strokeWidth="2">
                        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                      </svg>
                    </div>
                    <span className="action-label">{isSaved ? 'Saved' : 'Save'}</span>
                  </button>
                </div>

                {/* Bottom Overlay Info (Creator, Follow, Title, Tags) */}
                <div className="reel-overlay-bottom">
                  <div className="reel-creator-header">
                    <img 
                      src={getCreatorAvatar(video.creator)} 
                      alt={video.creator} 
                      className="reel-creator-avatar"
                      onClick={() => navigate(`/profile/${creatorUser}`)}
                      style={{ cursor: 'pointer' }}
                    />
                    <div 
                      className="reel-creator-names"
                      onClick={() => navigate(`/profile/${creatorUser}`)}
                      style={{ cursor: 'pointer' }}
                    >
                      <span className="reel-creator-display">{video.creator}</span>
                      <span className="reel-creator-handle">@{creatorUser}</span>
                    </div>

                    <button 
                      className={`reel-follow-chip ${followingStatus ? 'following' : ''}`}
                      onClick={() => toggleFollow(creatorUser)}
                    >
                      {followingStatus ? 'Following' : '+ Follow'}
                    </button>
                  </div>

                  <span className="reel-domain-pill">{video.domain}</span>
                  <h2 className="reel-title-heading">{video.title}</h2>
                  {video.description && <p className="reel-desc-paragraph">{video.description}</p>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fixed Bottom Navigation */}
      <BottomNav 
        activeTab="reels" 
        setActiveTab={(tab) => {
          if (tab === 'home') navigate('/dashboard');
          else if (tab === 'profile') navigate('/profile/me');
          else if (tab === 'inbox') navigate('/inbox');
          else if (tab === 'explore') navigate('/explore');
          else navigate('/reels');
        }} 
      />

      {/* Comment Drawer Modal */}
      {activeCommentVideo && (
        <div className="modal-overlay-backdrop" onClick={() => setActiveCommentVideo(null)}>
          <div className="comment-drawer-box" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <h3>Comments ({activeCommentVideo.title})</h3>
              <button onClick={() => setActiveCommentVideo(null)}>✕</button>
            </div>
            <div className="drawer-comments-list">
              <div className="comment-row">
                <strong>@alexdev:</strong> Great explanation! Really helped clear up the concept.
              </div>
              <div className="comment-row">
                <strong>@sarah_code:</strong> Can you do a follow-up video on advanced topics?
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReelsPage;
