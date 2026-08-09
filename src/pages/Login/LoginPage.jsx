import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/auth/AuthLayout';
import PhoneInput from '../../components/auth/PhoneInput';
import PasswordInput from '../../components/auth/PasswordInput';
import AuthButton from '../../components/auth/AuthButton';
import './LoginPage.css';

export const LoginPage = ({ onLoginSuccess }) => {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  
  const [errors, setErrors] = useState({ phone: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [formShake, setFormShake] = useState(false);

  const validateForm = () => {
    let isValid = true;
    const newErrors = { phone: '', password: '' };

    const cleanPhone = phone.replace(/\s+/g, '');

    if (!cleanPhone) {
      newErrors.phone = 'Phone number is required.';
      isValid = false;
    } else if (cleanPhone.length < 10) {
      newErrors.phone = 'Please enter a valid 10-digit phone number.';
      isValid = false;
    }

    if (!password) {
      newErrors.password = 'Password is required.';
      isValid = false;
    } else if (password.length < 4) {
      newErrors.password = 'Password must be at least 4 characters.';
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

    // Mock authentication delay for prototype demonstration
    setTimeout(() => {
      setLoading(false);
      if (onLoginSuccess) {
        onLoginSuccess({ phone, user: 'Student User' });
      }
      navigate('/dashboard');
    }, 900);
  };

  return (
    <AuthLayout title="Welcome Back" subtitle="Please enter your details to sign in">
      <form onSubmit={handleSubmit} className={`login-form ${formShake ? 'shake' : ''}`} noValidate>
        <PhoneInput
          value={phone}
          onChange={(val) => {
            setPhone(val);
            if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
          }}
          error={errors.phone}
          id="login-phone"
          disabled={loading}
        />

        <PasswordInput
          value={password}
          onChange={(val) => {
            setPassword(val);
            if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
          }}
          error={errors.password}
          id="login-password"
          disabled={loading}
          autoComplete="current-password"
        />

        <div className="login-button-container">
          <AuthButton type="submit" loading={loading}>
            Sign In
          </AuthButton>
        </div>

        <div className="auth-footer-msg">
          <span>New to this App? </span>
          <Link to="/signup" className="auth-footer-link">
            Sign Up
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
};

export default LoginPage;
