import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/auth/AuthLayout';
import AuthInput from '../../components/auth/AuthInput';
import AuthButton from '../../components/auth/AuthButton';
import './SignupPage.css';

// SVG Icon Definitions
const UserIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const MobileIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
    <line x1="12" y1="18" x2="12.01" y2="18"></line>
  </svg>
);

const LockIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
  </svg>
);

export const SignupPage = ({ onSignupSuccess }) => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [mobileNo, setMobileNo] = useState('');
  const [password, setPassword] = useState('');

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [formShake, setFormShake] = useState(false);
  const [successToast, setSuccessToast] = useState(false);

  const validateForm = () => {
    let isValid = true;
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = 'Please enter your name.';
      isValid = false;
    }

    const cleanMobile = mobileNo.replace(/[^\d]/g, '');
    if (!cleanMobile || cleanMobile.length < 10) {
      newErrors.mobileNo = 'Please enter a valid mobile number.';
      isValid = false;
    }

    if (!password) {
      newErrors.password = 'Please enter a password.';
      isValid = false;
    }

    setErrors(newErrors);

    if (!isValid) {
      setFormShake(true);
      setTimeout(() => setFormShake(false), 500);
    }

    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);

    // Mock registration delay
    setTimeout(() => {
      setLoading(false);
      setSuccessToast(true);

      if (onSignupSuccess) {
        onSignupSuccess({ name, mobileNo });
      }

      // Redirect to /login after registration success
      setTimeout(() => {
        navigate('/login');
      }, 1200);
    }, 800);
  };

  return (
    <AuthLayout 
      title="Get Started" 
      subtitle="Create your account to begin your learning journey."
    >
      {successToast && (
        <div className="signup-success-toast animate-page" role="status">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          <span>Registration successful! Redirecting to Login...</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className={`signup-form ${formShake ? 'shake' : ''}`} noValidate>
        {/* Name Field */}
        <AuthInput
          type="text"
          value={name}
          onChange={(val) => {
            setName(val);
            if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
          }}
          error={errors.name}
          placeholder="Name"
          id="signup-name"
          icon={UserIcon}
          disabled={loading || successToast}
          autoComplete="name"
        />

        {/* Mobile No. Field */}
        <AuthInput
          type="tel"
          value={mobileNo}
          onChange={(val) => {
            // Keep digits and spaces only
            const cleaned = val.replace(/[^\d\s]/g, '');
            setMobileNo(cleaned);
            if (errors.mobileNo) setErrors((prev) => ({ ...prev, mobileNo: '' }));
          }}
          error={errors.mobileNo}
          placeholder="Mobile No."
          id="signup-mobile"
          icon={MobileIcon}
          disabled={loading || successToast}
          autoComplete="tel"
        />

        {/* Password Field */}
        <AuthInput
          type="password"
          value={password}
          onChange={(val) => {
            setPassword(val);
            if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
          }}
          error={errors.password}
          placeholder="Password"
          id="signup-password"
          icon={LockIcon}
          isPassword={true}
          disabled={loading || successToast}
          autoComplete="new-password"
        />

        <div className="signup-button-container">
          <AuthButton type="submit" loading={loading} disabled={successToast}>
            Register
          </AuthButton>
        </div>

        <div className="auth-footer-msg">
          <span>Already have an account? </span>
          <Link to="/login" className="auth-footer-link">
            Sign In
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
};

export default SignupPage;
