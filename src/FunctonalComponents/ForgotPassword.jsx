import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from './AuthContext';
import AuthLayout from './AuthLayout';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [step, setStep] = useState(1); // 1: email, 2: reset password, 3: done
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { forgotPassword } = useAuth();

  function handleVerifyEmail(e) {
    e.preventDefault();
    setError('');
    setMessage('');

    const users = JSON.parse(localStorage.getItem('newsapp_users') || '[]');
    const user = users.find(u => u.email === email);

    if (!user) {
      setError('No account found with this email address');
      return;
    }

    setStep(2);
    setMessage('Account found! Please enter your new password');
  }

  function handleResetPassword(e) {
    e.preventDefault();
    setError('');
    setMessage('');

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    const result = forgotPassword(email, newPassword);
    setLoading(false);

    if (result.success) {
      setMessage('Password reset successful! You can now login with your new password.');
      setStep(3);
    } else {
      setError(result.message);
    }
  }

  return (
    <AuthLayout
      eyebrow="Account Recovery"
      headline="A couple of quick steps to get you back in."
    >
      <span className="auth-kicker">Reset password</span>
      <h2 className="auth-title">Forgot your password?</h2>

      <div className="auth-steps">
        <div className={`auth-step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'done' : ''}`}>
          <span className="auth-step-dot">{step > 1 ? <span className="material-symbols-outlined">check</span> : 1}</span>
          Verify
        </div>
        <div className="auth-step-line"></div>
        <div className={`auth-step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'done' : ''}`}>
          <span className="auth-step-dot">{step > 2 ? <span className="material-symbols-outlined">check</span> : 2}</span>
          Reset
        </div>
        <div className="auth-step-line"></div>
        <div className={`auth-step ${step >= 3 ? 'active' : ''}`}>
          <span className="auth-step-dot">3</span>
          Done
        </div>
      </div>

      <p className="auth-subtitle">
        {step === 1 && 'Enter your email to verify your account'}
        {step === 2 && 'Create a new password for your account'}
        {step === 3 && 'All done!'}
      </p>

      {error && <div className="auth-alert auth-alert-error"><span className="material-symbols-outlined">error</span>{error}</div>}
      {message && step !== 3 && <div className="auth-alert auth-alert-success"><span className="material-symbols-outlined">check_circle</span>{message}</div>}

      {step === 1 && (
        <form onSubmit={handleVerifyEmail}>
          <div className="auth-form-group">
            <label className="auth-label">Email Address</label>
            <div className="auth-input-wrapper">
              <span className="material-symbols-outlined">mail</span>
              <input
                type="email"
                className="auth-input"
                placeholder="Enter your registered email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>
          <button type="submit" className="auth-btn">Verify Email</button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleResetPassword}>
          <div className="auth-form-group">
            <label className="auth-label">New Password</label>
            <div className="auth-input-wrapper">
              <span className="material-symbols-outlined">lock</span>
              <input
                type="password"
                className="auth-input"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="auth-form-group">
            <label className="auth-label">Confirm New Password</label>
            <div className="auth-input-wrapper">
              <span className="material-symbols-outlined">lock_reset</span>
              <input
                type="password"
                className="auth-input"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          </div>
          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? 'Resetting…' : 'Reset Password'}
          </button>
        </form>
      )}

      {step === 3 && (
        <div className="text-center auth-success-state">
          <span className="material-symbols-outlined auth-success-icon">check_circle</span>
          <p>Your password has been reset successfully!</p>
          <Link to="/login" className="auth-btn auth-btn-link">
            Go to Login <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>
      )}

      {step !== 3 && (
        <div className="auth-footer">
          <p>Remember your password? <Link to="/login" className="auth-link">Sign In</Link></p>
        </div>
      )}
    </AuthLayout>
  );
}
