import React, { useEffect, useState, useCallback } from 'react';
import './Auth.css';

const API = '/api';

export default function Auth({ onSuccess }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [googleReady, setGoogleReady] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setError('');
    setMessage('');
  };

  const handleGoogleCredential = useCallback(
    async (response) => {
      if (!response || !response.credential) return;
      setError('');
      setMessage('');
      setGoogleLoading(true);
      try {
        const res = await fetch(API + '/auth/google', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ idToken: response.credential }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          setError(data.error || 'Google sign-in failed.');
          setGoogleLoading(false);
          return;
        }
        if (data.token) {
          localStorage.setItem('tasknova_token', data.token);
          if (data.user) localStorage.setItem('tasknova_user', JSON.stringify(data.user));
          onSuccess(data.user);
        }
      } catch (err) {
        setError('Google sign-in failed. Please try again.');
      } finally {
        setGoogleLoading(false);
      }
    },
    [onSuccess]
  );

  useEffect(() => {
    if (!googleClientId) return;
    const win = window;
    if (!win.google || !win.google.accounts || !win.google.accounts.id) {
      const check = setInterval(() => {
        if (win.google && win.google.accounts && win.google.accounts.id) {
          clearInterval(check);
          setGoogleReady(true);
          win.google.accounts.id.initialize({
            client_id: googleClientId,
            callback: handleGoogleCredential,
          });
          const btn = document.getElementById('google-signin-button');
          if (btn) {
            win.google.accounts.id.renderButton(btn, {
              type: 'standard',
              shape: 'pill',
              theme: 'outline',
              text: 'continue_with',
              size: 'large',
              width: '100%',
            });
          }
        }
      }, 300);
      return () => clearInterval(check);
    }
    setGoogleReady(true);
    win.google.accounts.id.initialize({
      client_id: googleClientId,
      callback: handleGoogleCredential,
    });
    const btn = document.getElementById('google-signin-button');
    if (btn) {
      win.google.accounts.id.renderButton(btn, {
        type: 'standard',
        shape: 'pill',
        theme: 'outline',
        text: 'continue_with',
        size: 'large',
        width: '100%',
      });
    }
  }, [googleClientId, handleGoogleCredential]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError('Please enter your email.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }
    if (mode === 'signup') {
      if (password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
    }

    setLoading(true);
    try {
      const endpoint = mode === 'login' ? '/auth/login' : '/auth/signup';
      const body = mode === 'signup' ? { email: trimmedEmail, password } : { email: trimmedEmail, password };
      const res = await fetch(API + endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Something went wrong.');
        setLoading(false);
        return;
      }
      if (data.token) {
        localStorage.setItem('tasknova_token', data.token);
        if (data.user) localStorage.setItem('tasknova_user', JSON.stringify(data.user));
        onSuccess(data.user);
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const switchMode = (newMode) => {
    setMode(newMode);
    resetForm();
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">
            <span className="auth-logo-icon">T</span>
            <span className="auth-logo-text">TaskNova</span>
          </div>
          <p className="auth-tagline">
            {mode === 'login' ? 'Sign in to your account' : 'Create your account'}
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <div className="auth-error">{error}</div>}
          {message && <div className="auth-message">{message}</div>}

          <label className="auth-label">Email</label>
          <input
            type="email"
            className="auth-input"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            disabled={loading}
          />

          <label className="auth-label">Password</label>
          <input
            type="password"
            className="auth-input"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
            disabled={loading}
          />

          {mode === 'signup' && (
            <>
              <label className="auth-label">Confirm password</label>
              <input
                type="password"
                className="auth-input"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
                disabled={loading}
              />
            </>
          )}

          <button type="submit" className="auth-submit" disabled={loading || googleLoading}>
            {loading ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Sign up'}
          </button>
        </form>

        {googleClientId && (
          <div className="auth-divider">
            <span className="auth-divider-line" />
            <span className="auth-divider-text">or</span>
            <span className="auth-divider-line" />
          </div>
        )}

        {googleClientId && (
          <div className="auth-google-wrap">
            <div id="google-signin-button" className={!googleReady ? 'auth-google-disabled' : ''} />
          </div>
        )}

        <div className="auth-switch">
          <span className="auth-switch-text">
            {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}
          </span>
          <button
            type="button"
            className="auth-switch-btn"
            onClick={() => switchMode(mode === 'login' ? 'signup' : 'login')}
          >
            {mode === 'login' ? 'Sign up' : 'Sign in'}
          </button>
        </div>
      </div>
    </div>
  );
}
