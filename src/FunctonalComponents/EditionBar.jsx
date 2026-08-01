import React from 'react';
import { useTheme } from './ThemeContext';

const TICKER_ITEMS = [
  'Politics', 'Crime', 'Science', 'Technology', 'Entertainment',
  'Sports', 'Cricket', 'IPL', 'Economics', 'International', 'India', 'Jokes',
];

export default function EditionBar() {
  const { theme, toggleTheme } = useTheme();
  const today = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const loopItems = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="edition-bar">
      <div className="edition-bar-inner">
        <span className="edition-live-tag">
          <span className="edition-live-dot"></span> LIVE
        </span>
        <div className="edition-ticker">
          <div className="edition-ticker-track">
            {loopItems.map((item, i) => (
              <span className="edition-ticker-item" key={i}>{item}</span>
            ))}
          </div>
        </div>
        <span className="edition-date d-none d-md-inline">{today}</span>
        <button
          className="theme-toggle-btn"
          onClick={toggleTheme}
          title={theme === 'light' ? 'Switch to night reading' : 'Switch to day reading'}
          aria-label="Toggle theme"
        >
          <span className="material-symbols-outlined">
            {theme === 'light' ? 'dark_mode' : 'light_mode'}
          </span>
        </button>
      </div>
    </div>
  );
}
