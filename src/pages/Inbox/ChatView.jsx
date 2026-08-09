import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../../components/dashboard/Header';
import BottomNav from '../../components/dashboard/BottomNav';
import { useMessage } from '../../context/MessageContext';

export const ChatView = ({ user, onLogout }) => {
  const { username } = useParams();
  const navigate = useNavigate();
  const { getConversation, markAsRead, sendMessage } = useMessage();
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);

  const conv = getConversation(username);

  // Mark conversation as read on entry
  useEffect(() => {
    if (username) {
      markAsRead(username);
    }
  }, [username]);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conv?.messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText || inputText.trim() === '') return;
    sendMessage(username, inputText);
    setInputText('');
  };

  if (!conv) {
    return null;
  }

  return (
    <div className="studyup-inbox-root animate-page">
      {/* App Header */}
      <Header 
        searchQuery="" 
        setSearchQuery={() => {}} 
        user={user} 
        onLogout={onLogout} 
      />

      <div className="inbox-container-body" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <main className="inbox-main-card" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}>
          
          {/* Chat Top Header */}
          <div className="chat-top-header" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            padding: '16px 20px',
            borderBottom: '1px solid #1E1016',
            backgroundColor: '#0E060A'
          }}>
            <button 
              onClick={() => navigate('/inbox')}
              className="chat-back-btn"
              style={{
                background: 'none',
                border: 'none',
                color: '#FF1F5A',
                fontSize: '0.9rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              ‹ Back
            </button>

            <div 
              className="chat-header-user-info"
              onClick={() => navigate(`/profile/${conv.participantUsername}`)}
              style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
            >
              <img 
                src={conv.participantAvatar} 
                alt={conv.participantName} 
                style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover', border: '1px solid #28121D' }} 
              />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#FFF' }}>{conv.participantName}</span>
                <span style={{ fontSize: '0.78rem', color: '#8E8588' }}>@{conv.participantUsername}</span>
              </div>
            </div>
          </div>

          {/* Messages Stream Container */}
          <div className="chat-messages-container" style={{
            flex: 1,
            padding: '20px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            maxHeight: '480px'
          }}>
            {conv.messages.length > 0 ? (
              conv.messages.map((msg) => {
                const isUser = msg.sender === 'me';
                return (
                  <div
                    key={msg.id}
                    className={`message-bubble-wrapper ${isUser ? 'user-side' : 'creator-side'}`}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: isUser ? 'flex-end' : 'flex-start',
                      width: '100%'
                    }}
                  >
                    <div
                      className="message-bubble"
                      style={{
                        maxWidth: '75%',
                        padding: '12px 18px',
                        borderRadius: isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                        backgroundColor: isUser ? '#DA1D4B' : '#1C0D14',
                        color: '#FFFFFF',
                        fontSize: '0.92rem',
                        lineHeight: 1.45,
                        boxShadow: isUser ? '0 4px 12px rgba(218, 29, 75, 0.3)' : 'none',
                        border: isUser ? 'none' : '1px solid #2D1420'
                      }}
                    >
                      {msg.text}
                    </div>
                    <span style={{ fontSize: '0.72rem', color: '#736B6E', marginTop: '4px', padding: '0 4px' }}>
                      {msg.timestamp}
                    </span>
                  </div>
                );
              })
            ) : (
              <div style={{ textAlign: 'center', color: '#8E8588', margin: 'auto' }}>
                <p>No messages yet. Send a message to start learning!</p>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Sticky Message Input Bar */}
          <form onSubmit={handleSend} className="chat-input-bar" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '16px 20px',
            borderTop: '1px solid #1E1016',
            backgroundColor: '#0E060A'
          }}>
            <input
              type="text"
              placeholder="Message..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              style={{
                flex: 1,
                backgroundColor: '#160A11',
                border: '1px solid #2D1420',
                borderRadius: '9999px',
                padding: '12px 20px',
                color: '#FFFFFF',
                fontSize: '0.9rem',
                outline: 'none'
              }}
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              style={{
                padding: '10px 24px',
                borderRadius: '9999px',
                border: 'none',
                background: inputText.trim() ? 'linear-gradient(135deg, #FF1F5A 0%, #DA1D4B 100%)' : '#221019',
                color: inputText.trim() ? '#FFFFFF' : '#635359',
                fontSize: '0.9rem',
                fontWeight: 700,
                cursor: inputText.trim() ? 'pointer' : 'default',
                transition: 'all 0.2s ease'
              }}
            >
              Send
            </button>
          </form>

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

export default ChatView;
