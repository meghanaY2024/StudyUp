import React, { createContext, useContext, useState } from 'react';

const FollowContext = createContext();

export const FollowProvider = ({ children }) => {
  // Map of username -> boolean (isFollowing)
  const [followingMap, setFollowingMap] = useState({
    krishnaik: false,
    codewithharry: false,
    apnacollege: false,
    twocents: false,
    investopedia: false,
    fireship: false,
    techwithtim: false,
    brancheducation: false,
    nesoacademy: false,
    bbclearningenglish: false,
    rachelsenglish: false,
    englishwithlucy: false,
  });

  // Track manual follower count adjustments (+1 or -1) per username
  const [countOffsetMap, setCountOffsetMap] = useState({});

  const isFollowing = (username) => {
    if (!username) return false;
    const cleanUser = username.toLowerCase();
    return !!followingMap[cleanUser];
  };

  const toggleFollow = (username) => {
    if (!username || username.toLowerCase() === 'me' || username.toLowerCase() === 'meghana') {
      return; // Cannot follow self
    }
    const cleanUser = username.toLowerCase();
    const currentlyFollowing = !!followingMap[cleanUser];
    const newFollowingState = !currentlyFollowing;

    setFollowingMap((prev) => ({
      ...prev,
      [cleanUser]: newFollowingState,
    }));

    setCountOffsetMap((prev) => ({
      ...prev,
      [cleanUser]: (prev[cleanUser] || 0) + (newFollowingState ? 1 : -1),
    }));
  };

  const getAdjustedFollowers = (username, baseFollowers = 0) => {
    if (!username) return baseFollowers;
    const cleanUser = username.toLowerCase();
    const offset = countOffsetMap[cleanUser] || 0;
    return Math.max(0, baseFollowers + offset);
  };

  return (
    <FollowContext.Provider value={{ isFollowing, toggleFollow, getAdjustedFollowers, followingMap }}>
      {children}
    </FollowContext.Provider>
  );
};

export const useFollow = () => {
  const context = useContext(FollowContext);
  if (!context) {
    throw new Error('useFollow must be used within a FollowProvider');
  }
  return context;
};

export default FollowContext;
