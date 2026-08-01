import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import AuthLayout from './AuthLayout';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = login(email, password);
    setLoading(false);

    if (result.success) {
      navigate('/');
    } else {
      setError(result.message);
    }
  }

  return (
    <AuthLayout
      eyebrow="Member Sign In"
      headline="Pick up right where the headlines left off."
    >
      <span className="auth-kicker">Welcome back</span>
      <h2 className="auth-title">Sign in to your account</h2>
      <p className="auth-subtitle">Enter your details to access your personalised feed</p>

      {error && (
        <div className="auth-alert auth-alert-error">
          <span className="material-symbols-outlined">error</span>{error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="auth-form-group">
          <label className="auth-label">Email Address</label>
          <div className="auth-input-wrapper">
            <span className="material-symbols-outlined">mail</span>
            <input
              type="email"
              className="auth-input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="auth-form-group">
          <div className="d-flex justify-content-between align-items-center">
            <label className="auth-label">Password</label>
            <Link to="/forgot-password" className="auth-link auth-link-sm">Forgot Password?</Link>
          </div>
          <div className="auth-input-wrapper">
            <span className="material-symbols-outlined">lock</span>
            <input
              type={showPassword ? 'text' : 'password'}
              className="auth-input"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="button" className="auth-input-suffix-btn" onClick={() => setShowPassword(!showPassword)} tabIndex={-1}>
              <span className="material-symbols-outlined">{showPassword ? 'visibility_off' : 'visibility'}</span>
            </button>
          </div>
        </div>

        <button type="submit" className="auth-btn" disabled={loading}>
          {loading ? 'Signing In…' : 'Sign In'}
          {!loading && <span className="material-symbols-outlined">arrow_forward</span>}
        </button>
      </form>

      <div className="auth-footer">
        <p>Don't have an account? <Link to="/signup" className="auth-link">Create one</Link></p>
      </div>
    </AuthLayout>
  );
}
