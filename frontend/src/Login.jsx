
import React, { useState } from 'react';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);

  const [emailTouched, setEmailTouched] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);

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

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage('');

    setEmailTouched(true);
    setPasswordTouched(true);

    if (!email.trim() || !validEmail) {
      return;
    }

    if (!validPassword) {
      return;
    }

    setMessage(
      'Login UI is ready! Authentication will be connected soon.'
    );
  };

  return (
    <div className="login-page">

      <a href="/" className="login-logo">
        <img src="/tracktask-logo.png" alt="TrackTask Logo" />
        <span>TrackTask</span>
      </a>

      <div className="login-card">

        <div className="login-heading">
          <h1>Welcome Back!</h1>
          <p>Log in to continue managing your tasks.</p>
        </div>

        <form onSubmit={handleLogin} noValidate>

          {/* Email */}
          <div className="login-form-group">
            <label htmlFor="email">Email Address</label>

            <input
              type="text"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setMessage('');
              }}
              onBlur={() => setEmailTouched(true)}
            />

            {emailTouched && !validEmail && (
              <p className="email-error">
                Enter valid email address including @ and .com
              </p>
            )}
          </div>

          {/* Password */}
          <div className="login-form-group">
            <label htmlFor="password">Password</label>

            <div className="login-password-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setMessage('');
                }}
                onBlur={() => setPasswordTouched(true)}
              />

              <button
                type="button"
                className="login-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>

          </div>

          {/* Remember Me */}
          <label className="login-remember">
            <input type="checkbox" />
            <span>Remember me</span>
          </label>

          {/* Message */}
          {message && (
            <p className="login-success" role="alert">
              {message}
            </p>
          )}

          <button type="submit" className="login-submit">
            Log In
          </button>

        </form>

        <p className="login-register-prompt">
          Don't have an account?
          <a href="/register"> Create Account</a>
        </p>

      </div>

      <p className="login-footer">
        © 2026 TrackTask. All rights reserved.
      </p>

    </div>
  );
}

export default Login;
