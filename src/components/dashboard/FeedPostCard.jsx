import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LocalVideo from '../LocalVideo';
import { useFollow } from '../../context/FollowContext';

export const FeedPostCard = ({ post }) => {
  const navigate = useNavigate();
  const { isFollowing: checkFollowing, toggleFollow } = useFollow();

  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likesCount || Math.floor(Math.random() * 3000) + 800);
  const [isSaved, setIsSaved] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  const videoSrc = post.videoUrl || post.url;
  const creatorUsername = post.creatorUsername || (post.creator || post.creatorName || 'krishnaik').toLowerCase().replace(/[^a-z0-9]/g, '');
  const followingStatus = checkFollowing(creatorUsername);

  const handleLikeToggle = () => {
    if (isLiked) {
      setLikeCount((prev) => prev - 1);
      setIsLiked(false);
    } else {
      setLikeCount((prev) => prev + 1);
      setIsLiked(true);
    }
  };

  const formatCount = (count) => {
    if (count >= 1000) {
      return (count / 1000).toFixed(1) + 'K';
    }
    return count.toString();
  };

  const getCreatorAvatar = (creatorName) => {
    const seed = encodeURIComponent(creatorName || 'StudyUp');
    return `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&backgroundColor=ff1f5a`;
  };

  const handleNavigateToProfile = () => {
    navigate(`/profile/${creatorUsername}`);
  };

  return (
    <article className="feed-post-card">
      {/* Creator Header */}
      <div className="post-header">
        <div className="creator-info" onClick={handleNavigateToProfile} style={{ cursor: 'pointer' }}>
          <div className="creator-avatar-container">
            <img 
              src={post.avatar || getCreatorAvatar(post.creator || post.creatorName)} 
              alt={post.creator || post.creatorName} 
              className="creator-avatar" 
            />
          </div>
          <div className="creator-meta">
            <div className="creator-name-row">
              <span className="creator-name">{post.creator || post.creatorName}</span>
              <span className="verified-badge" title="Verified Educator">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#FF1F5A">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M8 12L11 15L16 9" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="post-timestamp">· {post.timestamp || 'Recent'}</span>
            </div>
            <span className="post-topic-tag">{post.domain || post.topicCategory}</span>
          </div>
        </div>

        <button className="post-menu-btn" aria-label="Post options">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <circle cx="5" cy="12" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="19" cy="12" r="2" />
          </svg>
        </button>
      </div>

      {/* Main Post Content Media Area */}
      <div className="post-media-container">
        {/* Right Floating Actions Column */}
        <div className="post-actions-sidebar">
          <button 
            className={`action-btn ${isLiked ? 'liked' : ''}`} 
            onClick={handleLikeToggle}
            aria-label="Like post"
          >
            <div className="action-icon-circle">
              <svg width="22" height="22" viewBox="0 0 24 24" fill={isLiked ? "#FF1F5A" : "none"} stroke={isLiked ? "#FF1F5A" : "#FFF"} strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </div>
            <span className="action-count">{formatCount(likeCount)}</span>
          </button>

          <button className="action-btn" aria-label="Comments">
            <div className="action-icon-circle">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
              </svg>
            </div>
            <span className="action-count">{post.commentsCount || 142}</span>
          </button>

          <button className="action-btn" aria-label="Share">
            <div className="action-icon-circle">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </div>
            <span className="action-count">{post.sharesCount || 280}</span>
          </button>

          <button 
            className={`action-btn ${isSaved ? 'saved' : ''}`} 
            onClick={() => setIsSaved(!isSaved)}
            aria-label="Save post"
          >
            <div className="action-icon-circle">
              <svg width="22" height="22" viewBox="0 0 24 24" fill={isSaved ? "#FFF" : "none"} stroke="#FFF" strokeWidth="2">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
              </svg>
            </div>
          </button>
        </div>

        {/* Media Frame Stage */}
        <div className="reel-card-stage">
          {post.type === 'video' || videoSrc ? (
            <div className="video-player-box">
              <LocalVideo
                videoUrl={videoSrc}
                title={post.title}
                controls={true}
              />
            </div>
          ) : post.type === 'image' ? (
            <div className="image-post-box">
              <img 
                src={post.url} 
                alt={post.title} 
                className="image-post-img"
                loading="lazy"
              />
              <div className="image-overlay-info">
                <span className="domain-badge-inline">{post.domain}</span>
                <h3 className="image-card-heading">{post.title}</h3>
              </div>
            </div>
          ) : (
            <div className="active-slide-card">
              <div className="binary-search-visual">
                <div className="visual-left">
                  <span className="visual-sub">StudyUp</span>
                  <h2 className="visual-heading">
                    <span className="heading-pink">{post.title}</span>
                  </h2>
                  <p className="visual-footer-tag">Educational Reel</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Book-Page Horizontal Carousel Indicators */}
        <div className="carousel-dots-row">
          {[0, 1, 2].map((idx) => (
            <button
              key={idx}
              className={`dot ${activeSlide === idx ? 'active' : ''}`}
              onClick={() => setActiveSlide(idx)}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Post Footer & Caption */}
      <div className="post-footer">
        <h4 className="post-title-text">{post.title}</h4>
        {post.description && <p className="post-caption">{post.description}</p>}

        {post.tags && post.tags.length > 0 && (
          <div className="post-hashtags">
            {post.tags.map((tag) => (
              <span key={tag} className="hashtag-item">
                #{tag.replace(/^#/, '')}
              </span>
            ))}
          </div>
        )}

        <div className="post-footer-actions">
          <button 
            className={`follow-btn ${followingStatus ? 'following' : ''}`}
            onClick={() => toggleFollow(creatorUsername)}
          >
            {followingStatus ? 'Following' : '+ Follow Creator'}
          </button>
        </div>
      </div>
    </article>
  );
};

export default FeedPostCard;
