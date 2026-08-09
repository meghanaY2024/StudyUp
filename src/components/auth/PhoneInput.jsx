import React from 'react';
import './PhoneInput.css';

export const PhoneInput = ({
  value,
  onChange,
  error,
  label = "Phone Number",
  placeholder = "Enter your phone number",
  id = "phone-input",
  disabled = false,
  countryCode = "+91"
}) => {
  const handleTextChange = (e) => {
    // Keep only numbers and spaces
    const val = e.target.value.replace(/[^\d\s]/g, '');
    onChange(val);
  };

  return (
    <div className={`form-field-group ${error ? 'has-error' : ''}`}>
      {label && <label htmlFor={id} className="field-label">{label}</label>}
      
      <div className="phone-input-wrapper">
        <div className="country-code-badge" aria-label="Country Code">
          {countryCode}
        </div>
        <input
          type="tel"
          id={id}
          className="phone-input-field"
          value={value}
          onChange={handleTextChange}
          placeholder={placeholder}
          disabled={disabled}
          autoComplete="tel-national"
        />
      </div>

      {error && <span className="field-error-msg" role="alert">{error}</span>}
    </div>
  );
};

export default PhoneInput;
