import React, { useEffect, useState } from 'react';
import StudyUpLogo from '../brand/StudyUpLogo';
import './SplashScreen.css';

export const SplashScreen = ({ onComplete }) => {
  const [stage, setStage] = useState('entering'); // 'entering' | 'holding' | 'exiting' | 'done'

  useEffect(() => {
    // Sequence timing
    const enterTimer = setTimeout(() => {
      setStage('holding');
    }, 500);

    const exitTimer = setTimeout(() => {
      setStage('exiting');
    }, 1700);

    const doneTimer = setTimeout(() => {
      setStage('done');
      if (onComplete) onComplete();
    }, 2400);

    return () => {
      clearTimeout(enterTimer);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setStage('exiting');
    setTimeout(() => {
      setStage('done');
      if (onComplete) onComplete();
    }, 400);
  };

  if (stage === 'done') return null;

  return (
    <div 
      className={`splash-overlay stage-${stage}`} 
      onClick={handleSkip} 
      title="Click to skip splash animation"
      role="presentation"
    >
      <div className="splash-background-glow" />
      <div className="splash-logo-container">
        <StudyUpLogo size="xl" showTagline={true} />
      </div>
      <div className="splash-footer-hint">
        <span>Tap anywhere to skip</span>
      </div>
    </div>
  );
};

export default SplashScreen;
