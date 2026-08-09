import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/dashboard/Header';
import BottomNav from '../../components/dashboard/BottomNav';
import StoryModal from '../../components/dashboard/StoryModal';
import LocalVideo from '../../components/LocalVideo';
import { useFollow } from '../../context/FollowContext';
import educationalContent from '../../data/educationalContent';
import exploreData from '../../data/exploreData';
import profiles from '../../data/profiles';
import './ExplorePage.css';

export const ExplorePage = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const { isFollowing: checkFollowing, toggleFollow } = useFollow();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeMedia, setActiveMedia] = useState(null);

  const categories = [
    'All',
    'AI / ML',
    'Web Development',
    'Finance',
    'Hardware',
    'Language',
    'Data Science',
    'Programming',
    'Fashion',
    'Stocks',
    'Politics',
    'Psychology'
  ];

  const trendingTopics = [
    '#ArtificialIntelligence',
    '#WebDevelopment',
    '#InvestingBasics',
    '#Psychology',
    '#Fashion',
    '#Hardware',
    '#Programming'
  ];

  // List of creators for "Creators to Explore" section
  const exploreCreators = [
    profiles.krishnaik,
    profiles.codewithharry,
    profiles.apnacollege,
    profiles.twocents,
    profiles.fireship,
    profiles.techwithtim,
    profiles.nesoacademy,
    profiles.bbclearningenglish
  ].filter(Boolean);

  // Combine existing educationalContent + exploreData for a rich mixed discovery stream
  const allExploreItems = useMemo(() => {
    return [...educationalContent, ...exploreData];
  }, []);

  // Filter content based on category pill or search query
  const filteredGridItems = useMemo(() => {
    return allExploreItems.filter((item) => {
      // Category filter check
      const matchesCategory =
        selectedCategory === 'All' ||
        (selectedCategory === 'AI / ML' && (item.domain === 'Finance' || item.domain === 'Hardware' || item.tags?.includes('AI'))) ||
        item.domain.toLowerCase().includes(selectedCategory.toLowerCase());

      if (!matchesCategory) return false;

      // Search query check
      if (!searchQuery) return true;
      const q = searchQuery.toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.domain.toLowerCase().includes(q) ||
        item.creator.toLowerCase().includes(q) ||
        (item.tags && item.tags.some((t) => t.toLowerCase().includes(q)))
      );
    });
  }, [allExploreItems, selectedCategory, searchQuery]);

  return (
    <div className="studyup-explore-root animate-page">
      {/* App Header */}
      <Header 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
        user={user} 
        onLogout={onLogout} 
      />

      {/* Main Explore Layout Body */}
      <div className="explore-container-body">
        <main className="explore-main-column">
          
          {/* Header Title */}
          <div className="explore-header-row">
            <h1 className="explore-title">Explore & Discover</h1>
            <span className="explore-subtitle">Expand your knowledge across top learning domains</span>
          </div>

          {/* Horizontally Scrollable Category Pills */}
          <div className="explore-category-bar">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`explore-cat-pill ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Trending Topics Row */}
          <div className="explore-trending-row">
            <span className="trending-label">🔥 Trending:</span>
            <div className="trending-tags-flex">
              {trendingTopics.map((tag) => (
                <button
                  key={tag}
                  className="trending-tag-btn"
                  onClick={() => setSearchQuery(tag.replace('#', ''))}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Creators to Explore Carousel */}
          <div className="explore-creators-card">
            <h3 className="section-subtitle">Creators to Explore</h3>
            <div className="creators-scroll-flex">
              {exploreCreators.map((creator) => {
                const followingStatus = checkFollowing(creator.username);
                return (
                  <div key={creator.username} className="explore-creator-item">
                    <img 
                      src={creator.profileImage} 
                      alt={creator.displayName} 
                      className="explore-creator-avatar"
                      onClick={() => navigate(`/profile/${creator.username}`)}
                    />
                    <span 
                      className="explore-creator-name"
                      onClick={() => navigate(`/profile/${creator.username}`)}
                    >
                      {creator.displayName}
                    </span>
                    <span className="explore-creator-domain">{creator.domain}</span>
                    <button
                      className={`explore-follow-btn ${followingStatus ? 'following' : ''}`}
                      onClick={() => toggleFollow(creator.username)}
                    >
                      {followingStatus ? 'Following' : 'Follow'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mixed 3-Column Instagram Explore Grid */}
          <div className="explore-media-grid">
            {filteredGridItems.length > 0 ? (
              filteredGridItems.map((item) => (
                <div 
                  key={item.id} 
                  className="explore-grid-card"
                  onClick={() => setActiveMedia(item)}
                >
                  <div className="explore-card-inner">
                    {item.type === 'video' || item.videoUrl ? (
                      <LocalVideo
                        videoUrl={item.videoUrl || item.url}
                        title={item.title}
                        controls={false}
                        muted={true}
                      />
                    ) : (
                      <img src={item.url} alt={item.title} className="explore-card-img" />
                    )}

                    {/* Reel / Video Badge */}
                    {(item.type === 'video' || item.videoUrl) && (
                      <div className="explore-badge-icon" title="Video Reel">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="#FFF">
                          <polygon points="5 3 19 12 5 21 5 3"></polygon>
                        </svg>
                      </div>
                    )}

                    {/* Hover Title & Creator Overlay */}
                    <div className="explore-card-overlay">
                      <span className="card-domain-badge">{item.domain}</span>
                      <h4 className="card-overlay-title">{item.title}</h4>
                      <span className="card-overlay-creator">by {item.creator}</span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-explore-state">
                <span className="empty-icon">🔍</span>
                <p>No content found matching your filter.</p>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Fixed Bottom Navigation */}
      <BottomNav 
        activeTab="explore" 
        setActiveTab={(tab) => {
          if (tab === 'home') navigate('/dashboard');
          else if (tab === 'profile') navigate('/profile/me');
          else if (tab === 'inbox') navigate('/inbox');
          else if (tab === 'reels') navigate('/reels');
          else navigate('/explore');
        }} 
      />

      {/* Detail Modal */}
      {activeMedia && (
        <StoryModal 
          story={{
            name: activeMedia.creator,
            topic: activeMedia.title,
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(activeMedia.creator)}&backgroundColor=ff1f5a`
          }} 
          onClose={() => setActiveMedia(null)} 
        />
      )}
    </div>
  );
};

export default ExplorePage;
