import React, { useEffect } from 'react';

export const StoryModal = ({ story, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!story) return null;

  return (
    <div className="story-modal-overlay" onClick={onClose}>
      <div className="story-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="story-modal-header">
          <div className="story-modal-user">
            <img src={story.avatar} alt={story.name} className="story-modal-avatar" />
            <div>
              <span className="story-modal-username">{story.name}</span>
              <span className="story-modal-time">Active Story</span>
            </div>
          </div>
          <button className="story-modal-close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="story-modal-body">
          <div className="story-card-visual">
            <span className="story-category-tag">TOP LEARNING MOMENT</span>
            <h2>{story.topic || '60-Second Developer Tip'}</h2>
            <div className="story-demo-box">
              <p>⚡ Quick code snippet breakdown</p>
              <code>{`const learn = () => {\n  return "StudyUp Short-Form Learning";\n};`}</code>
            </div>
          </div>
        </div>

        <div className="story-progress-bar">
          <div className="story-progress-fill" />
        </div>
      </div>
    </div>
  );
};

export default StoryModal;
