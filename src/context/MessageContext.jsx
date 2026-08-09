import React, { createContext, useContext, useState } from 'react';
import initialConversations from '../data/mockMessages';
import profiles from '../data/profiles';

const MessageContext = createContext();

export const MessageProvider = ({ children }) => {
  const [conversations, setConversations] = useState(initialConversations);

  const getConversation = (username) => {
    if (!username) return null;
    const cleanUser = username.toLowerCase();
    
    let conv = conversations.find((c) => c.participantUsername.toLowerCase() === cleanUser);

    if (!conv) {
      // Create empty conversation state if none exists yet for this creator
      const profile = profiles[cleanUser] || {
        displayName: username.charAt(0).toUpperCase() + username.slice(1),
        profileImage: `https://api.dicebear.com/7.x/avataaars/svg?seed=${cleanUser}&backgroundColor=ff1f5a`,
        domain: 'Education'
      };

      conv = {
        id: `conv-${cleanUser}`,
        participantUsername: cleanUser,
        participantName: profile.displayName,
        participantAvatar: profile.profileImage,
        domain: profile.domain || 'Educator',
        unread: false,
        lastUpdated: 'Just now',
        messages: []
      };
    }

    return conv;
  };

  const markAsRead = (username) => {
    if (!username) return;
    const cleanUser = username.toLowerCase();

    setConversations((prev) =>
      prev.map((conv) => {
        if (conv.participantUsername.toLowerCase() === cleanUser) {
          return { ...conv, unread: false };
        }
        return conv;
      })
    );
  };

  const sendMessage = (username, text) => {
    if (!username || !text || text.trim() === '') return;
    const cleanUser = username.toLowerCase();
    const messageText = text.trim();

    const userMessage = {
      id: `msg-user-${Date.now()}`,
      sender: 'me',
      text: messageText,
      timestamp: 'Just now'
    };

    setConversations((prev) => {
      let found = false;
      const updated = prev.map((conv) => {
        if (conv.participantUsername.toLowerCase() === cleanUser) {
          found = true;
          return {
            ...conv,
            unread: false,
            lastUpdated: 'Just now',
            messages: [...conv.messages, userMessage]
          };
        }
        return conv;
      });

      if (!found) {
        const newConv = getConversation(cleanUser);
        newConv.messages.push(userMessage);
        newConv.lastUpdated = 'Just now';
        return [newConv, ...updated];
      }

      return updated;
    });

    // Simulate creator auto-reply after 1 second delay
    setTimeout(() => {
      const creatorReply = {
        id: `msg-reply-${Date.now()}`,
        sender: cleanUser,
        text: "That's a great question! Keep practicing and you'll get there.",
        timestamp: 'Just now'
      };

      setConversations((prev) =>
        prev.map((conv) => {
          if (conv.participantUsername.toLowerCase() === cleanUser) {
            return {
              ...conv,
              lastUpdated: 'Just now',
              messages: [...conv.messages, creatorReply]
            };
          }
          return conv;
        })
      );
    }, 1000);
  };

  return (
    <MessageContext.Provider value={{ conversations, getConversation, markAsRead, sendMessage }}>
      {children}
    </MessageContext.Provider>
  );
};

export const useMessage = () => {
  const context = useContext(MessageContext);
  if (!context) {
    throw new Error('useMessage must be used within a MessageProvider');
  }
  return context;
};

export default MessageContext;
