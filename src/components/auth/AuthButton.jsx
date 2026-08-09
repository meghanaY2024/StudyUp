import React from 'react';
import './AuthButton.css';

export const AuthButton = ({
  children,
  onClick,
  type = 'submit',
  loading = false,
  disabled = false,
  fullWidth = true,
  className = ''
}) => {
  return (
    <button
      type={type}
      className={`auth-btn ${fullWidth ? 'full-width' : ''} ${className}`}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {loading ? (
        <span className="auth-btn-loading-wrapper">
          <span className="auth-btn-spinner" />
          <span>Processing...</span>
        </span>
      ) : (
        children
      )}
    </button>
  );
};

export default AuthButton;
