import React, { useState } from 'react';
import { getAppInfo, type SupportedLanguage, type ThemeMode } from '@seva/shared';
import './App.css';

export default function App(): React.JSX.Element {
  const [lang] = useState<SupportedLanguage>('en');
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const appInfo = getAppInfo();

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    if (nextTheme === 'light') {
      document.body.classList.add('theme-light');
    } else {
      document.body.classList.remove('theme-light');
    }
  };

  return (
    <div className={`seva-container theme-${theme}`}>
      <header className="seva-header">
        <div className="seva-brand">
          <h1 className="seva-title">{appInfo.name}</h1>
          <p className="seva-tagline">{appInfo.tagline}</p>
        </div>
        <div className="header-controls">
          <button 
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label="Toggle High Contrast or Light Theme"
          >
            {theme === 'dark' ? '☀️ Light' : '🌙 Yellow/Black'}
          </button>
        </div>
      </header>

      <main className="seva-main">
        {/* Giant Mic Button */}
        <section className="mic-section" aria-label="Voice input">
          <button 
            type="button" 
            className="giant-mic-btn"
            aria-label="Tap to speak with Seva"
            onClick={() => alert('Mic tapped')}
          >
            <span className="mic-icon" aria-hidden="true">🎙️</span>
            <span className="mic-label">Tap and Speak</span>
            <span className="mic-subtext">बोलो / Speak</span>
          </button>
        </section>

        {/* Action Row */}
        <section className="action-row" aria-label="Alternative actions">
          <button 
            type="button" 
            className="action-btn action-type"
            onClick={() => alert('Type instead')}
          >
            <span aria-hidden="true">⌨️</span> Type instead
          </button>

          <button 
            type="button" 
            className="action-btn action-call"
            onClick={() => alert('Call my person')}
          >
            <span aria-hidden="true">📞</span> Call my person
          </button>
        </section>
      </main>

      <footer className="seva-footer">
        <p>Language: {lang.toUpperCase()} • Offline Rule Engine Ready</p>
      </footer>
    </div>
  );
}
