import React from 'react';
import StudyUpLogo from '../brand/StudyUpLogo';
import './AuthLayout.css';

export const AuthLayout = ({ children, title, subtitle, showLogo = true }) => {
  return (
    <div className="auth-page-wrapper animate-page">
      <div className="auth-card">
        {showLogo && (
          <div className="auth-logo-header">
            <StudyUpLogo size="md" />
          </div>
        )}

        {(title || subtitle) && (
          <div className="auth-header-text">
            {title && <h1 className="auth-title">{title}</h1>}
            {subtitle && <p className="auth-subtitle">{subtitle}</p>}
          </div>
        )}

        <div className="auth-card-body">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
