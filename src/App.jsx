import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import SplashScreen from './components/splash/SplashScreen';
import LoginPage from './pages/Login/LoginPage';
import SignupPage from './pages/Signup/SignupPage';
import MockDashboardPage from './pages/Dashboard/MockDashboardPage';
import ProfilePage from './pages/Profile/ProfilePage';
import InboxPage from './pages/Inbox/InboxPage';
import ChatView from './pages/Inbox/ChatView';
import ReelsPage from './pages/Reels/ReelsPage';
import ExplorePage from './pages/Explore/ExplorePage';
import { FollowProvider } from './context/FollowContext';
import { MessageProvider } from './context/MessageContext';

function AppContent() {
  const [splashShown, setSplashShown] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Read session storage to ensure splash screen only plays once on initial entry
  useEffect(() => {
    const hasSeenSplash = sessionStorage.getItem('studyup_splash_seen');
    if (hasSeenSplash) {
      setSplashShown(true);
    }
  }, []);

  const handleSplashComplete = () => {
    sessionStorage.setItem('studyup_splash_seen', 'true');
    setSplashShown(true);
  };

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
  };

  const handleSignupSuccess = (user) => {
    // Optional preset logic
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <>
      {/* Dynamic Background Atmosphere */}
      <div className="app-atmosphere" />

      {/* Main Application Container */}
      <div className="app-content">
        {!splashShown && (
          <SplashScreen onComplete={handleSplashComplete} />
        )}

        <Routes>
          <Route 
            path="/" 
            element={<Navigate to="/login" replace />} 
          />
          
          <Route 
            path="/login" 
            element={
              <LoginPage onLoginSuccess={handleLoginSuccess} />
            } 
          />

          <Route 
            path="/signup" 
            element={
              <SignupPage onSignupSuccess={handleSignupSuccess} />
            } 
          />

          <Route 
            path="/dashboard" 
            element={
              <MockDashboardPage user={currentUser} onLogout={handleLogout} />
            } 
          />

          {/* Profile Route: /profile/:username */}
          <Route 
            path="/profile/:username" 
            element={
              <ProfilePage user={currentUser} onLogout={handleLogout} />
            } 
          />

          {/* Inbox Routes */}
          <Route 
            path="/inbox" 
            element={
              <InboxPage user={currentUser} onLogout={handleLogout} />
            } 
          />

          <Route 
            path="/inbox/:username" 
            element={
              <ChatView user={currentUser} onLogout={handleLogout} />
            } 
          />

          {/* Reels Route: /reels */}
          <Route 
            path="/reels" 
            element={
              <ReelsPage user={currentUser} onLogout={handleLogout} />
            } 
          />

          {/* Explore Route: /explore */}
          <Route 
            path="/explore" 
            element={
              <ExplorePage user={currentUser} onLogout={handleLogout} />
            } 
          />

          {/* Fallback route */}
          <Route 
            path="*" 
            element={<Navigate to="/login" replace />} 
          />
        </Routes>
      </div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <FollowProvider>
        <MessageProvider>
          <AppContent />
        </MessageProvider>
      </FollowProvider>
    </BrowserRouter>
  );
}
