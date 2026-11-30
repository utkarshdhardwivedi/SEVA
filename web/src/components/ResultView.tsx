import React, { useEffect } from 'react';
import type { ScamCheckResult, SupportedLanguage } from '@seva/shared';
import { getStrings } from '@seva/shared';
import { speak, stopSpeaking } from '../voice/speechSynthesis.js';
import { vibrateClick, vibrateAlert } from '../utils/vibrate.js';
import './ResultView.css';

interface ResultViewProps {
  result: ScamCheckResult;
  originalText: string;
  lang: SupportedLanguage;
  onOpenPauseScreen: () => void;
  onCallPerson: () => void;
  onClose: () => void;
}

export function ResultView({
  result,
  originalText,
  lang,
  onOpenPauseScreen,
  onCallPerson,
  onClose,
}: ResultViewProps): React.JSX.Element {
  const t = getStrings(lang);

  useEffect(() => {
    // Speak verdict spoken advice automatically
    speak(result.spoken, lang);
    if (result.verdict === 'scam') {
      vibrateAlert();
    }
    return () => {
      stopSpeaking();
    };
  }, [result, lang]);

  const renderHighlightedMessage = () => {
    if (!result.highlightedSpans || result.highlightedSpans.length === 0) {
      return <p className="result-message-text">{originalText}</p>;
    }

    // Slice text and insert <mark> for each span
    const elements: React.ReactNode[] = [];
    let lastIndex = 0;

    for (let i = 0; i < result.highlightedSpans.length; i++) {
      const span = result.highlightedSpans[i];
      if (span.start > lastIndex) {
        elements.push(originalText.slice(lastIndex, span.start));
      }
      elements.push(
        <mark
          key={`span-${i}`}
          className={`scam-highlight ${result.verdict}`}
          title={span.reason}
        >
          {originalText.slice(span.start, span.end)}
        </mark>,
      );
      lastIndex = Math.max(lastIndex, span.end);
    }

    if (lastIndex < originalText.length) {
      elements.push(originalText.slice(lastIndex));
    }

    return <p className="result-message-text">{elements}</p>;
  };

  const getVerdictIcon = () => {
    switch (result.verdict) {
      case 'scam':
        return '🚨';
      case 'caution':
        return '⚠️';
      case 'safe':
      default:
        return '🛡️';
    }
  };

  return (
    <div className={`result-view-container verdict-${result.verdict}`} role="region" aria-label="Scam check result">
      {/* Top Verdict Banner */}
      <div className="verdict-banner-card">
        <div className="verdict-header">
          <span className="verdict-icon" aria-hidden="true">{getVerdictIcon()}</span>
          <div className="verdict-titles">
            <h2 className="verdict-title">{result.title}</h2>
            <p className="verdict-subtitle">{result.spoken}</p>
          </div>
        </div>

        {/* If scam, primary button to trigger Pause Screen */}
        {result.shouldShowPauseScreen && (
          <button
            type="button"
            className="open-pause-btn"
            onClick={() => {
              vibrateAlert();
              onOpenPauseScreen();
            }}
          >
            🛡️ {t.pauseScreenTitle} →
          </button>
        )}
      </div>

      {/* Message with Spans Highlighted */}
      <div className="inspected-message-box">
        <h3 className="section-label">Inspected Message / जांचा गया संदेश:</h3>
        {renderHighlightedMessage()}
      </div>

      {/* Flagged Reasons */}
      {result.reasons.length > 0 && (
        <div className="flagged-reasons-box">
          <h3 className="section-label">{t.whyHighlighted}</h3>
          <ul className="reasons-list">
            {result.reasons.map((reason, idx) => (
              <li key={`reason-${idx}`} className="reason-item">
                <span className="reason-bullet">📌</span> {reason}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Recommended Action */}
      <div className="action-advice-box">
        <h3 className="section-label">{t.recommendation}</h3>
        <p className="advice-text">{result.recommendation}</p>
      </div>

      {/* Bottom Actions Row */}
      <div className="result-actions-row">
        <button
          type="button"
          className="result-action-btn call-action-btn"
          onClick={() => {
            vibrateAlert();
            onCallPerson();
          }}
          aria-label={t.callPerson}
        >
          <span aria-hidden="true">📞</span> {t.callPerson}
        </button>

        <button
          type="button"
          className="result-action-btn home-action-btn"
          onClick={() => {
            vibrateClick();
            stopSpeaking();
            onClose();
          }}
          aria-label={t.goBackButton}
        >
          ← {t.goBackButton}
        </button>
      </div>
    </div>
  );
}
