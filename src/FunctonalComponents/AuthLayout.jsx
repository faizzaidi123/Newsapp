import React from 'react';
import { Link } from 'react-router-dom';

export default function AuthLayout({ children, eyebrow, headline }) {
  return (
    <div className="auth-shell">
      <div className="auth-visual">
        <div className="auth-visual-overlay"></div>
        <div className="auth-visual-content">
          <Link to="/" className="auth-visual-brand">
            <span className="material-symbols-outlined">newspaper</span>
            The News<em>App</em>
          </Link>
          <span className="auth-visual-eyebrow">{eyebrow}</span>
          <h2 className="auth-visual-headline">{headline}</h2>
          <ul className="auth-visual-points">
            <li><span className="material-symbols-outlined">bolt</span> Real-time headlines across 12+ sections</li>
            <li><span className="material-symbols-outlined">translate</span> Read in Hindi or English, your choice</li>
            <li><span className="material-symbols-outlined">location_on</span> Local city news and live weather</li>
          </ul>
          <p className="auth-visual-quote">"A well-informed reader is a free reader."</p>
        </div>
      </div>
      <div className="auth-form-side">
        <div className="auth-card">
          {children}
        </div>
      </div>
    </div>
  );
}
