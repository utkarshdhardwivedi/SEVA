import React, { useState, useEffect } from 'react';
import { getStrings, type SupportedLanguage } from '@seva/shared';
import { speak, stopSpeaking } from '../voice/speechSynthesis.js';
import { vibrateAlert, vibrateClick } from '../utils/vibrate.js';
import './PauseScreen.css';

interface PauseScreenProps {
  lang: SupportedLanguage;
  contactName?: string;
  contactPhone?: string;
  onClose: () => void;
}

export function PauseScreen({
  lang,
  contactName = 'Sunita (Daughter)',
  contactPhone = '+91 98765 43210',
  onClose,
}: PauseScreenProps): React.JSX.Element {
  const [countdown, setCountdown] = useState<number>(30);
  const [alertSent, setAlertSent] = useState<boolean>(true);
  const t = getStrings(lang);

  useEffect(() => {
    vibrateAlert();
    const spokenWarning =
      lang === 'hi'
        ? 'रुकिए! शांत हो जाइए और गहरी सांस लीजिए। कोई भी आपको वीडियो कॉल पर गिरफ्तार नहीं कर सकता। अपनी बेटी सुनीता को अभी फोन लगाएं।'
        : lang === 'mr'
        ? 'थांबा! शांत व्हा आणि दीर्घ श्वास घ्या. व्हिडिओ कॉलवर कोणालाही अटक होत नाही. आपल्या मुलीला, सुनीताला आत्ताच फोन करा.'
        : 'Stop! Take a calm breath. Nobody can arrest you on a video call or disconnect your services immediately. Please call Sunita right now.';

    speak(spokenWarning, lang);

    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => {
      clearInterval(timer);
      stopSpeaking();
    };
  }, [lang]);

  const handleCall = () => {
    vibrateAlert();
    window.location.href = `tel:${contactPhone.replace(/\s+/g, '')}`;
  };

  return (
    <div className="pause-screen-overlay" role="dialog" aria-modal="true" aria-labelledby="pause-title">
      <div className="pause-screen-card">
        {/* Header with Stop Sign */}
        <div className="pause-badge">
          <span className="stop-icon" aria-hidden="true">🛑</span>
          <h1 id="pause-title" className="pause-heading">
            {t.pauseScreenTitle}
          </h1>
        </div>

        {/* Calm Spoken Warning Box */}
        <div className="pause-message-box">
          <p className="pause-warning-text">{t.pauseScreenWarning}</p>
        </div>

        {/* 30-Second Countdown */}
        <div className="countdown-container" aria-live="polite">
          <div className="countdown-circle">
            <span className="countdown-number">{countdown}</span>
            <span className="countdown-sec">sec</span>
          </div>
          <p className="countdown-caption">
            {t.pauseCountdownLabel.replace('{seconds}', String(countdown))}
          </p>
        </div>

        {/* Simulated Family Alert Card (T3.3) */}
        {alertSent && (
          <div className="family-alert-card" role="status">
            <span className="family-alert-icon">📲</span>
            <div className="family-alert-text">
              <strong>{t.simulatedAlertSent}</strong>
              <span>"{contactName} received an alert about this suspicious message"</span>
            </div>
          </div>
        )}

        {/* The One Huge Call Trusted Person Button */}
        <div className="pause-actions-group">
          <button
            type="button"
            className="giant-call-person-btn"
            onClick={handleCall}
            aria-label={`Call ${contactName} on ${contactPhone}`}
          >
            <span className="call-phone-icon" aria-hidden="true">📞</span>
            <div className="call-btn-text">
              <span className="call-primary-label">
                {lang === 'hi'
                  ? `${contactName} को अभी फोन करें`
                  : lang === 'mr'
                  ? `${contactName} ला आत्ताच फोन करा`
                  : `Call ${contactName} Now`}
              </span>
              <span className="call-phone-number">{contactPhone}</span>
            </div>
          </button>

          {/* Go Back Safely Button — strictly NO proceed button */}
          <button
            type="button"
            className="pause-go-back-btn"
            onClick={() => {
              vibrateClick();
              stopSpeaking();
              onClose();
            }}
          >
            ← {t.goBackButton}
          </button>
        </div>
      </div>
    </div>
  );
}
