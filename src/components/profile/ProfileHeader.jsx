import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFollow } from '../../context/FollowContext';

export const ProfileHeader = ({ profile, isCurrentUser, postCount = 0 }) => {
  const navigate = useNavigate();
  const { isFollowing, toggleFollow, getAdjustedFollowers } = useFollow();

  const followingStatus = isFollowing(profile.username);
  const currentFollowers = getAdjustedFollowers(profile.username, profile.followers || 0);

  const formatFollowers = (count) => {
    if (count >= 1000000) {
      return (count / 1000000).toFixed(1) + 'M';
    }
    if (count >= 1000) {
      return (count / 1000).toFixed(count >= 10000 ? 0 : 1) + 'K';
    }
    return count.toString();
  };

  return (
    <div className="profile-header-card">
      <div className="profile-header-main">
        {/* Profile Avatar */}
        <div className="profile-avatar-large">
          <img src={profile.profileImage} alt={profile.displayName} className="avatar-img-large" />
          {profile.verified && (
            <div className="verified-badge-overlay" title="Verified Creator">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#FF1F5A">
                <circle cx="12" cy="12" r="10" />
                <path d="M8 12L11 15L16 9" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          )}
        </div>

        {/* Profile Details Info */}
        <div className="profile-info-column">
          <div className="profile-name-row">
            <h1 className="profile-display-name">{profile.displayName}</h1>
            <span className="profile-handle">@{profile.username}</span>
            <span className={`role-badge ${profile.role === 'Creator' ? 'creator' : 'learner'}`}>
              {profile.role || 'Educator'}
            </span>
          </div>

          {/* Domain / Interests Tag */}
          {profile.domain && (
            <div className="profile-domain-tag">
              <span className="domain-icon">🎯</span> {profile.domain}
            </div>
          )}

          {/* Bio */}
          {profile.bio && (
            <p className="profile-bio-text">{profile.bio}</p>
          )}

          {/* External Resource Links (LinkedIn, GitHub, Website/Resources, Resume) */}
          {profile.links && (
            <div className="profile-resource-links">
              {profile.links.linkedin && (
                <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="resource-link-chip">
                  LinkedIn
                </a>
              )}
              {profile.links.github && (
                <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="resource-link-chip">
                  GitHub
                </a>
              )}
              {profile.links.website && (
                <a href={profile.links.website} target="_blank" rel="noopener noreferrer" className="resource-link-chip">
                  Resources
                </a>
              )}
              {profile.links.resume && (
                <a href={profile.links.resume} target="_blank" rel="noopener noreferrer" className="resource-link-chip">
                  Resume
                </a>
              )}
            </div>
          )}

          {/* Interests Pills for Learners */}
          {profile.interests && profile.interests.length > 0 && (
            <div className="profile-interests-group">
              <span className="interests-label">Learning:</span>
              <div className="interests-pills">
                {profile.interests.map((interest) => (
                  <span key={interest} className="interest-pill">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Statistics Bar */}
          <div className="profile-stats-row">
            <div className="stat-item">
              <span className="stat-value">{postCount}</span>
              <span className="stat-label">Posts</span>
            </div>

            <div className="stat-item">
              <span className="stat-value">{formatFollowers(currentFollowers)}</span>
              <span className="stat-label">Followers</span>
            </div>

            <div className="stat-item">
              <span className="stat-value">{profile.following || 0}</span>
              <span className="stat-label">Following</span>
            </div>
          </div>

          {/* Action Buttons: Edit Profile vs Follow / Following + Message */}
          <div className="profile-action-container">
            {isCurrentUser ? (
              <button className="profile-edit-btn">
                Edit Profile
              </button>
            ) : (
              <div className="profile-action-group" style={{ display: 'flex', gap: '12px' }}>
                <button
                  className={`profile-follow-btn ${followingStatus ? 'following' : ''}`}
                  onClick={() => toggleFollow(profile.username)}
                >
                  {followingStatus ? 'Following' : 'Follow'}
                </button>

                <button
                  className="profile-message-btn"
                  onClick={() => navigate(`/inbox/${profile.username}`)}
                  style={{
                    padding: '8px 24px',
                    borderRadius: '9999px',
                    border: '1px solid #331A24',
                    background: '#14090F',
                    color: '#FFFFFF',
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  Message
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
