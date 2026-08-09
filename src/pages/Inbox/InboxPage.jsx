import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/dashboard/Header';
import BottomNav from '../../components/dashboard/BottomNav';
import { useMessage } from '../../context/MessageContext';
import './InboxPage.css';

export const InboxPage = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const { conversations } = useMessage();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredConversations = conversations.filter((conv) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    const lastMsg = conv.messages[conv.messages.length - 1]?.text || '';
    return (
      conv.participantName.toLowerCase().includes(q) ||
      conv.participantUsername.toLowerCase().includes(q) ||
      (conv.domain && conv.domain.toLowerCase().includes(q)) ||
      lastMsg.toLowerCase().includes(q)
    );
  });

  return (
    <div className="studyup-inbox-root animate-page">
      {/* App Header */}
      <Header 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
        user={user} 
        onLogout={onLogout} 
      />

      {/* Main Inbox Container */}
      <div className="inbox-container-body">
        <main className="inbox-main-card">
          {/* Inbox Header Bar */}
          <div className="inbox-header-bar">
            <h1 className="inbox-title">Messages</h1>
            <div className="inbox-search-box">
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="inbox-search-input"
              />
              <svg className="inbox-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8E8588" strokeWidth="2">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </div>
          </div>

          {/* Conversations List Stream */}
          <div className="conversations-list-stream">
            {filteredConversations.length > 0 ? (
              filteredConversations.map((conv) => {
                const lastMsg = conv.messages[conv.messages.length - 1];
                const snippet = lastMsg ? lastMsg.text : 'No messages yet';
                const time = lastMsg ? lastMsg.timestamp : '';

                return (
                  <div
                    key={conv.id}
                    className={`conversation-row-item ${conv.unread ? 'unread' : ''}`}
                    onClick={() => navigate(`/inbox/${conv.participantUsername}`)}
                  >
                    <div className="conv-avatar-wrapper">
                      <img src={conv.participantAvatar} alt={conv.participantName} className="conv-avatar-img" />
                      {conv.unread && <span className="unread-dot-badge" title="Unread Message" />}
                    </div>

                    <div className="conv-meta-content">
                      <div className="conv-top-line">
                        <span className="conv-name">{conv.participantName}</span>
                        <span className="conv-handle">@{conv.participantUsername}</span>
                        <span className="conv-time">{time || conv.lastUpdated}</span>
                      </div>
                      <p className="conv-snippet-text">{snippet}</p>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="empty-inbox-state">
                <span className="empty-icon">💬</span>
                <p>No conversations found for "{searchQuery}"</p>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Fixed Bottom Navigation */}
      <BottomNav 
        activeTab="inbox" 
        setActiveTab={(tab) => {
          if (tab === 'home') navigate('/dashboard');
          else if (tab === 'profile') navigate('/profile/me');
          else navigate('/dashboard');
        }} 
      />
    </div>
  );
};

export default InboxPage;
