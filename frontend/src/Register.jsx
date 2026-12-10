
import React, { useState } from 'react';
import './Register.css';

function Register() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [agreeTerms, setAgreeTerms] = useState(false);

  const [emailTouched, setEmailTouched] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);
  const [confirmTouched, setConfirmTouched] = useState(false);

  const [message, setMessage] = useState('');

  // Email validation
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.com$/i;

  const validEmail = emailRegex.test(email.trim());

  // Password validation
  const validPassword =
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password);

  // Confirm password validation
  const passwordsMatch =
    password === confirmPassword && confirmPassword !== '';

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage('');

    // Name validation
    if (!fullName.trim()) {
      setMessage('Please enter your full name.');
      return;
    }

    // Email validation
    setEmailTouched(true);

    if (!email.trim() || !validEmail) {
      return;
    }

    // Password validation
    setPasswordTouched(true);

    if (!validPassword) {
      return;
    }

    // Confirm password validation
    setConfirmTouched(true);

    if (!passwordsMatch) {
      return;
    }

    // Terms validation
    if (!agreeTerms) {
      setMessage('Please accept the Terms and Conditions.');
      return;
    }

    setMessage(
      'Registration UI is ready! Account creation will be connected soon.'
    );
  };

  return (
    <div className="register-page">

      {/* Logo */}
      <a href="/" className="register-logo">
        <img src="/tracktask-logo.png" alt="TrackTask Logo" />
        <span>TrackTask</span>
      </a>

      {/* Registration Card */}
      <div className="register-card">

        <div className="register-heading">
          <h1>Create Account</h1>
          <p>Start organizing your day with TrackTask.</p>
        </div>

        <form onSubmit={handleRegister} noValidate>

          {/* Full Name */}
          <div className="register-form-group">
            <label htmlFor="fullName">Full Name</label>

            <input
              type="text"
              id="fullName"
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                setMessage('');
              }}
              required
            />
          </div>

          {/* Email Address */}
          <div className="register-form-group">
            <label htmlFor="registerEmail">Email Address</label>

            <input
              type="text"
              id="registerEmail"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setMessage('');
              }}
              onBlur={() => setEmailTouched(true)}
              required
            />

            {emailTouched && !validEmail && (
              <p className="email-error">
                Enter valid email address including @ and .com
              </p>
            )}
          </div>

          {/* Password */}
          <div className="register-form-group">
            <label htmlFor="registerPassword">Password</label>

            <div className="register-password-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                id="registerPassword"
                placeholder="Create a password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setMessage('');
                }}
                onBlur={() => setPasswordTouched(true)}
                required
              />

              <button
                type="button"
                className="register-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>

            {passwordTouched && !validPassword && (
              <p className="password-error">
                Please enter at least 8 characters, including one capital
                letter, one small letter, and one number (0–9).
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="register-form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>

            <div className="register-password-wrapper">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                id="confirmPassword"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setMessage('');
                }}
                onBlur={() => setConfirmTouched(true)}
                required
              />

              <button
                type="button"
                className="register-password-toggle"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
              >
                {showConfirmPassword ? 'Hide' : 'Show'}
              </button>
            </div>

            {confirmTouched && !passwordsMatch && (
              <p className="password-error">
                Passwords do not match. Please enter the same password.
              </p>
            )}
          </div>

          {/* Terms and Conditions */}
          <label className="register-terms">
            <input
              type="checkbox"
              checked={agreeTerms}
              onChange={(e) => {
                setAgreeTerms(e.target.checked);
                setMessage('');
              }}
            />

            <span>I agree to the Terms and Conditions</span>
          </label>

          {/* General Message */}
          {message && (
            <p
              className={
                message.startsWith('Registration UI')
                  ? 'register-success'
                  : 'register-message'
              }
              role="alert"
            >
              {message}
            </p>
          )}

          {/* Submit Button */}
          <button type="submit" className="register-submit">
            Create Account
          </button>

        </form>

        {/* Login Link */}
        <p className="register-login-prompt">
          Already have an account?
          <a href="/login"> Log In</a>
        </p>

      </div>

      {/* Footer */}
      <p className="register-footer">
        © 2026 TrackTask. All rights reserved.
      </p>

    </div>
  );
}

export default Register;
