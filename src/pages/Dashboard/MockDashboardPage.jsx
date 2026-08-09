import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/dashboard/Header';
import StoriesBar from '../../components/dashboard/StoriesBar';
import DomainFilterBar from '../../components/dashboard/DomainFilterBar';
import FeedPostCard from '../../components/dashboard/FeedPostCard';
import ReelsVerticalView from '../../components/dashboard/ReelsVerticalView';
import RightSidebar from '../../components/dashboard/RightSidebar';
import BottomNav from '../../components/dashboard/BottomNav';
import StoryModal from '../../components/dashboard/StoryModal';
import educationalContent from '../../data/educationalContent';
import './MockDashboardPage.css';

export const MockDashboardPage = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('home');
  const [activeDomain, setActiveDomain] = useState('All');
  const [activeStory, setActiveStory] = useState(null);

  // Compute domain count badges for the domain filter bar
  const domainCounts = useMemo(() => {
    const counts = { All: educationalContent.length };
    educationalContent.forEach((item) => {
      counts[item.domain] = (counts[item.domain] || 0) + 1;
    });
    return counts;
  }, []);

  // Filter educational catalog posts based on domain selection and search input
  const filteredPosts = useMemo(() => {
    return educationalContent.filter((post) => {
      // Domain filter check
      const matchesDomain = activeDomain === 'All' || post.domain === activeDomain;
      if (!matchesDomain) return false;

      // Search query check
      if (!searchQuery) return true;
      const query = searchQuery.toLowerCase();
      return (
        post.title.toLowerCase().includes(query) ||
        post.creator.toLowerCase().includes(query) ||
        post.domain.toLowerCase().includes(query) ||
        (post.description && post.description.toLowerCase().includes(query)) ||
        (post.tags && post.tags.some((t) => t.toLowerCase().includes(query)))
      );
    });
  }, [activeDomain, searchQuery]);

  const handleTopicClick = (topicName) => {
    // Check if topic matches one of the main 4 domains
    const domainMatch = ['Finance', 'Web Development', 'Hardware', 'Language'].find(
      (d) => d.toLowerCase() === topicName.toLowerCase()
    );
    if (domainMatch) {
      setActiveDomain(domainMatch);
    } else {
      setSearchQuery(topicName);
    }
  };

  const handleNavTabChange = (tabId) => {
    if (tabId === 'profile') {
      navigate('/profile/me');
    } else if (tabId === 'inbox') {
      navigate('/inbox');
    } else if (tabId === 'reels') {
      navigate('/reels');
    } else if (tabId === 'explore') {
      navigate('/explore');
    } else {
      setActiveTab(tabId);
    }
  };

  return (
    <div className="studyup-dashboard-root animate-page">
      {/* Top Header */}
      <Header 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
        user={user} 
        onLogout={onLogout} 
      />

      {/* Main Grid Layout */}
      <div className="dashboard-layout-body">
        {/* Main Feed Column */}
        <main className="dashboard-feed-column">
          {/* Creator Stories Bar */}
          <StoriesBar onSelectStory={(story) => setActiveStory(story)} />

          {/* Domain Filter Pills Bar (Finance, Web Dev, Hardware, Language) */}
          <DomainFilterBar 
            activeDomain={activeDomain} 
            onSelectDomain={(dom) => setActiveDomain(dom)}
            counts={domainCounts} 
          />

          {/* Display Mode: Vertical Reels view if Reels tab is selected */}
          {activeTab === 'reels' ? (
            <section className="feed-reels-mode">
              <ReelsVerticalView 
                videoItems={educationalContent} 
                activeDomain={activeDomain} 
              />
            </section>
          ) : (
            /* Display Mode: Standard Feed Cards Stream with Book Swipe Interaction */
            <section className="feed-posts-list">
              {filteredPosts.length > 0 ? (
                filteredPosts.map((post) => (
                  <FeedPostCard key={post.id} post={post} />
                ))
              ) : (
                <div className="no-posts-found">
                  <p>No educational content found for "{searchQuery || activeDomain}"</p>
                  <button 
                    className="reset-search-btn" 
                    onClick={() => {
                      setSearchQuery('');
                      setActiveDomain('All');
                    }}
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </section>
          )}
        </main>

        {/* Right Sidebar Column */}
        <RightSidebar onTopicClick={handleTopicClick} />
      </div>

      {/* Fixed Bottom Navigation Bar */}
      <BottomNav activeTab={activeTab} setActiveTab={handleNavTabChange} />

      {/* Active Creator Story Modal */}
      {activeStory && (
        <StoryModal story={activeStory} onClose={() => setActiveStory(null)} />
      )}
    </div>
  );
};

export default MockDashboardPage;
