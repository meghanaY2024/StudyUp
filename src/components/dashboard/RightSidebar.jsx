import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFollow } from '../../context/FollowContext';

export const RightSidebar = ({ onTopicClick }) => {
  const navigate = useNavigate();
  const { isFollowing: checkFollowing, toggleFollow } = useFollow();

  const suggestions = [
    {
      id: 'apnacollege',
      name: 'Apna College',
      subtitle: 'Programming',
      avatarBg: '#0052FF',
      initials: 'AC',
    },
    {
      id: 'nesoacademy',
      name: 'Neso Academy',
      subtitle: 'C & C++',
      avatarBg: '#0A0A0A',
      initials: 'N',
    },
    {
      id: 'techwithtim',
      name: 'Tech With Tim',
      subtitle: 'AI & ML',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Tim&backgroundColor=2d3436',
    },
    {
      id: 'twocents',
      name: 'Two Cents',
      subtitle: 'Personal Finance',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=TwoCents&backgroundColor=ffa502',
    },
    {
      id: 'fireship',
      name: 'Fireship',
      subtitle: 'Web Dev in 100s',
      avatarBg: '#111',
      iconSvg: true,
    },
  ];

  const trendingTopics = [
    'Data Structures',
    'Python',
    'Machine Learning',
    'Web Development',
    'System Design',
    'SQL',
  ];

  return (
    <aside className="right-sidebar-container">
      {/* Box 1: Suggested for you */}
      <div className="sidebar-card">
        <div className="sidebar-card-header">
          <h3 className="sidebar-card-title">Suggested for you</h3>
          <button className="see-all-btn">See all</button>
        </div>

        <div className="suggestions-list">
          {suggestions.map((item) => {
            const followingStatus = checkFollowing(item.id);
            return (
              <div key={item.id} className="suggestion-item">
                <div 
                  className="suggestion-user-info" 
                  onClick={() => navigate(`/profile/${item.id}`)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="suggestion-avatar" style={{ backgroundColor: item.avatarBg || 'transparent' }}>
                    {item.avatar ? (
                      <img src={item.avatar} alt={item.name} />
                    ) : item.iconSvg ? (
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FF1F5A" strokeWidth="2.5">
                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                      </svg>
                    ) : (
                      <span className="avatar-initials">{item.initials}</span>
                    )}
                  </div>

                  <div className="suggestion-details">
                    <span className="suggestion-name">{item.name}</span>
                    <span className="suggestion-sub">{item.subtitle}</span>
                  </div>
                </div>

                <button 
                  className={`sidebar-follow-btn ${followingStatus ? 'following' : ''}`}
                  onClick={() => toggleFollow(item.id)}
                >
                  {followingStatus ? 'Following' : 'Follow'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Box 2: Trending Topics */}
      <div className="sidebar-card">
        <div className="sidebar-card-header">
          <h3 className="sidebar-card-title">Trending Topics</h3>
          <button className="see-all-btn">See all</button>
        </div>

        <div className="trending-tags-grid">
          {trendingTopics.map((topic) => (
            <button 
              key={topic} 
              className="topic-chip-btn"
              onClick={() => onTopicClick && onTopicClick(topic)}
            >
              <span className="chip-hash">#</span> {topic}
            </button>
          ))}
        </div>
      </div>

      {/* Box 3: Continue Learning */}
      <div className="sidebar-card continue-learning-card">
        <div className="sidebar-card-header">
          <h3 className="sidebar-card-title">Continue Learning</h3>
          <button className="see-all-btn">See all</button>
        </div>

        <div className="course-progress-box">
          <div className="course-thumb">
            <svg width="34" height="34" viewBox="0 0 100 100" fill="none">
              <path d="M49.5 10C27.5 10 28.5 19.5 28.5 19.5L28.6 29.3H50V32.4H18.2C18.2 32.4 10 31.4 10 53.5C10 75.6 17.2 74.2 17.2 74.2H23.5V64.8C23.5 53.7 32.7 53.5 32.7 53.5H53.5C53.5 53.5 63.8 54.1 63.8 43.6V20.5C63.8 20.5 64.9 10 49.5 10ZM38.4 17.8C40.6 17.8 42.4 19.6 42.4 21.8C42.4 24 40.6 25.8 38.4 25.8C36.2 25.8 34.4 24 34.4 21.8C34.4 19.6 36.2 17.8 38.4 17.8Z" fill="#306998"/>
              <path d="M50.5 90C72.5 90 71.5 80.5 71.5 80.5L71.4 70.7H50V67.6H81.8C81.8 67.6 90 68.6 90 46.5C90 24.4 82.8 25.8 82.8 25.8H76.5V35.2C76.5 46.3 67.3 46.5 67.3 46.5H46.5C46.5 46.5 36.2 45.9 36.2 56.4V79.5C36.2 79.5 35.1 90 50.5 90ZM61.6 82.2C59.4 82.2 57.6 80.4 57.6 78.2C57.6 76 59.4 74.2 61.6 74.2C63.8 74.2 65.6 76 65.6 78.2C65.6 80.4 63.8 82.2 61.6 82.2Z" fill="#FFE873"/>
            </svg>
          </div>

          <div className="course-info">
            <h4 className="course-title">Python for Beginners</h4>
            <span className="course-author" onClick={() => navigate('/profile/apnacollege')} style={{ cursor: 'pointer' }}>
              Apna College
            </span>

            <div className="progress-bar-wrapper">
              <div className="progress-track">
                <div className="progress-fill" style={{ width: '65%' }} />
              </div>
              <span className="progress-text">65% Completed</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default RightSidebar;
