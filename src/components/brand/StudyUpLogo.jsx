import React from 'react';
import './StudyUpLogo.css';

export const StudyUpLogo = ({ size = 'md', showTagline = false, className = '' }) => {
  const sizeMap = {
    sm: { iconWidth: 28, fontSize: '1.25rem' },
    md: { iconWidth: 38, fontSize: '1.65rem' },
    lg: { iconWidth: 54, fontSize: '2.25rem' },
    xl: { iconWidth: 76, fontSize: '3.00rem' }
  };

  const currentSize = typeof size === 'string' ? (sizeMap[size] || sizeMap.md) : { iconWidth: size, fontSize: `${size * 0.045}rem` };

  return (
    <div className={`studyup-logo-container size-${size} ${className}`}>
      <div className="studyup-logo-mark-wrapper">
        <svg 
          width={currentSize.iconWidth} 
          height={currentSize.iconWidth} 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="studyup-logo-svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="logoBurgundyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF1F5A" />
              <stop offset="60%" stopColor="#DA1D4B" />
              <stop offset="100%" stopColor="#B21A3D" />
            </linearGradient>
            
            <filter id="burgundyGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Stylized Pink/Burgundy S-Curve Mark from Reference Image */}
          <path 
            d="M 28,68 C 22,50 36,34 50,34 C 64,34 76,46 70,68 C 64,88 38,84 32,68" 
            stroke="url(#logoBurgundyGrad)" 
            strokeWidth="11" 
            strokeLinecap="round"
            filter="url(#burgundyGlow)"
          />
          
          <path 
            d="M 32,32 C 38,16 62,12 68,32" 
            stroke="url(#logoBurgundyGrad)" 
            strokeWidth="11" 
            strokeLinecap="round"
          />

          <circle cx="68" cy="32" r="5.5" fill="#FFFFFF" />
        </svg>
      </div>

      <div className="studyup-logo-text-group">
        <span className="studyup-wordmark" style={{ fontSize: currentSize.fontSize }}>
          Study<span className="studyup-wordmark-accent">Up</span>
        </span>
        {showTagline && (
          <span className="studyup-logo-tagline">SHORT-FORM LEARNING</span>
        )}
      </div>
    </div>
  );
};

export default StudyUpLogo;
