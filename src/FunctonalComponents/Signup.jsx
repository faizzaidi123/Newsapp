import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import AuthLayout from './AuthLayout';

function getStrength(password) {
  let score = 0;
  if (password.length >= 6) score++;
  if (password.length >= 10) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return Math.min(score, 4);
}

const STRENGTH_LABELS = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'];

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const strength = getStrength(password);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    const result = signup(name, email, password);
    setLoading(false);

    if (result.success) {
      navigate('/');
    } else {
      setError(result.message);
    }
  }

  return (
    <AuthLayout
      eyebrow="Join The NewsApp"
      headline="Your daily briefing, tailored to what matters to you."
    >
      <span className="auth-kicker">Get started</span>
      <h2 className="auth-title">Create your free account</h2>
      <p className="auth-subtitle">Join thousands of readers getting curated news daily</p>

      {error && (
        <div className="auth-alert auth-alert-error">
          <span className="material-symbols-outlined">error</span>{error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="auth-form-group">
          <label className="auth-label">Full Name</label>
          <div className="auth-input-wrapper">
            <span className="material-symbols-outlined">person</span>
            <input
              type="text"
              className="auth-input"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        </div>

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
          <label className="auth-label">Password</label>
          <div className="auth-input-wrapper">
            <span className="material-symbols-outlined">lock</span>
            <input
              type="password"
              className="auth-input"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {password.length > 0 && (
            <div className="password-strength">
              <div className="password-strength-bars">
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className={`strength-bar level-${strength} ${i < strength ? 'filled' : ''}`}></span>
                ))}
              </div>
              <span className="password-strength-label">{STRENGTH_LABELS[strength]}</span>
            </div>
          )}
        </div>

        <div className="auth-form-group">
          <label className="auth-label">Confirm Password</label>
          <div className="auth-input-wrapper">
            <span className="material-symbols-outlined">lock_reset</span>
            <input
              type="password"
              className="auth-input"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
        </div>

        <button type="submit" className="auth-btn" disabled={loading}>
          {loading ? 'Creating Account…' : 'Create Account'}
          {!loading && <span className="material-symbols-outlined">arrow_forward</span>}
        </button>
      </form>

      <div className="auth-footer">
        <p>Already have an account? <Link to="/login" className="auth-link">Sign In</Link></p>
      </div>
    </AuthLayout>
  );
}
