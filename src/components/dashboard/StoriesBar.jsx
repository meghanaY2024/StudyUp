import React from 'react';

export const StoriesBar = ({ onSelectStory }) => {
  const stories = [
    {
      id: 'your-story',
      name: 'Your story',
      isUser: true,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=ff1f5a',
      hasStory: false,
    },
    {
      id: 'codewithharry',
      name: 'codewithharry',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Harry&backgroundColor=ff4757',
      hasStory: true,
      topic: 'React 19 Server Components',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-code-animation-web-developer-34621-large.mp4',
    },
    {
      id: 'apnacollege',
      name: 'apnacollege',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Shradha&backgroundColor=2ed573',
      hasStory: true,
      topic: 'Java & Spring Boot Crash Course',
    },
    {
      id: 'krishnaik',
      name: 'krish naik',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Krish&backgroundColor=1e90ff',
      hasStory: true,
      topic: 'LLM Fine-Tuning Guide',
    },
    {
      id: 'neetcode',
      name: 'neetcode',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Neet&backgroundColor=57606f',
      hasStory: true,
      topic: 'Top 75 LeetCode Patterns',
    },
    {
      id: 'statquest',
      name: 'statquest',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Josh&backgroundColor=ffa502',
      hasStory: true,
      topic: 'Transformer Neural Networks BAM!',
    },
    {
      id: 'simplilearn',
      name: 'simplilearn',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Simple&backgroundColor=00d2d3',
      hasStory: true,
      topic: 'AWS Cloud Architecture 2026',
    },
  ];

  return (
    <div className="stories-bar-container">
      <div className="stories-scroll-wrapper">
        {stories.map((story) => (
          <button 
            key={story.id} 
            className={`story-item ${story.hasStory ? 'has-active-story' : ''}`}
            onClick={() => onSelectStory(story)}
          >
            <div className="story-avatar-wrapper">
              <div className="story-ring">
                <img 
                  src={story.avatar} 
                  alt={story.name} 
                  className="story-avatar-img"
                />
              </div>
              {story.isUser && (
                <div className="add-story-badge">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                </div>
              )}
            </div>
            <span className="story-username">{story.name}</span>
          </button>
        ))}

        <button className="story-item story-more-btn" title="View More Creators">
          <div className="story-avatar-wrapper more-circle">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </div>
          <span className="story-username">more</span>
        </button>
      </div>
    </div>
  );
};

export default StoriesBar;
