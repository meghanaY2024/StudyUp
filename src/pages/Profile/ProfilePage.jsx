import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../../components/dashboard/Header';
import BottomNav from '../../components/dashboard/BottomNav';
import ProfileHeader from '../../components/profile/ProfileHeader';
import ProfileGrid from '../../components/profile/ProfileGrid';
import StoryModal from '../../components/dashboard/StoryModal';
import profiles from '../../data/profiles';
import educationalContent from '../../data/educationalContent';
import './ProfilePage.css';

export const ProfilePage = ({ user, onLogout }) => {
  const { username = 'me' } = useParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeMedia, setActiveMedia] = useState(null);

  const cleanUsername = username.toLowerCase();
  const isCurrentUser = cleanUsername === 'me' || cleanUsername === 'meghana';

  // Resolve target profile from profiles dataset or fallback to generic profile
  const profileKey = isCurrentUser ? 'meghana' : cleanUsername;
  const profile = profiles[profileKey] || {
    username: cleanUsername,
    displayName: username.charAt(0).toUpperCase() + username.slice(1),
    role: 'Educator',
    profileImage: `https://api.dicebear.com/7.x/avataaars/svg?seed=${cleanUsername}&backgroundColor=ff1f5a`,
    bio: 'Educational content creator on StudyUp.',
    domain: 'Education',
    followers: 1200,
    following: 42,
  };

  // Find posts belonging to this creator
  const creatorPosts = educationalContent.filter((post) => {
    if (isCurrentUser) return true; // Show all or saved for current user
    return (
      post.creatorUsername === cleanUsername ||
      (post.creator && post.creator.toLowerCase() === profile.displayName.toLowerCase())
    );
  });

  // Saved posts for current user
  const savedPosts = educationalContent.filter((post) => 
    profile.savedItemIds && profile.savedItemIds.includes(post.id)
  );

  return (
    <div className="studyup-profile-root animate-page">
      {/* Top Header */}
      <Header 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
        user={user} 
        onLogout={onLogout} 
      />

      {/* Main Profile Layout */}
      <div className="profile-container-body">
        <main className="profile-main-column">
          {/* Profile Header (Avatar, Bio, Stats, Action Button) */}
          <ProfileHeader 
            profile={profile} 
            isCurrentUser={isCurrentUser} 
            postCount={creatorPosts.length} 
          />

          {/* Tabbed Media Grid (Posts / Reels / Saved) */}
          <ProfileGrid 
            posts={creatorPosts} 
            savedPosts={savedPosts} 
            isCurrentUser={isCurrentUser} 
            onSelectMedia={(item) => setActiveMedia(item)} 
          />
        </main>
      </div>

      {/* Fixed Bottom Navigation */}
      <BottomNav activeTab="profile" setActiveTab={(tab) => {
        if (tab === 'home') navigate('/dashboard');
        else if (tab === 'profile') navigate('/profile/me');
        else if (tab === 'inbox') navigate('/inbox');
        else navigate('/dashboard');
      }} />

      {/* Media Detail Modal */}
      {activeMedia && (
        <StoryModal 
          story={{
            name: activeMedia.creator || profile.displayName,
            avatar: profile.profileImage,
            topic: activeMedia.title,
          }} 
          onClose={() => setActiveMedia(null)} 
        />
      )}
    </div>
  );
};

export default ProfilePage;
