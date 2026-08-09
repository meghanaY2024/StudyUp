import React, { useState } from 'react';
import './AuthInput.css';

export const AuthInput = ({
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  id,
  disabled = false,
  icon: Icon,
  isPassword = false,
  autoComplete
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  const currentType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className={`auth-input-group ${error ? 'has-error' : ''}`}>
      <div className="auth-input-wrapper">
        {Icon && (
          <div className="auth-input-icon-left" aria-hidden="true">
            <Icon />
          </div>
        )}

        <input
          type={currentType}
          id={id}
          className="auth-input-field"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          autoComplete={autoComplete}
        />

        {isPassword && (
          <button
            type="button"
            className="auth-password-toggle-btn"
            onClick={toggleShowPassword}
            aria-label={showPassword ? "Hide password" : "Show password"}
            tabIndex={0}
          >
            {showPassword ? (
              /* Eye Off SVG */
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                <line x1="1" y1="1" x2="23" y2="23"></line>
              </svg>
            ) : (
              /* Eye SVG */
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
            )}
          </button>
        )}
      </div>

      {error && <span className="auth-input-error-msg" role="alert">{error}</span>}
    </div>
  );
};

export default AuthInput;
