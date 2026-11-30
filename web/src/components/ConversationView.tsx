import React, { useEffect } from 'react';
import { getStrings, type SupportedLanguage } from '@seva/shared';
import { speak, stopSpeaking } from '../voice/speechSynthesis.js';
import { vibrateClick } from '../utils/vibrate.js';
import './ConversationView.css';

export interface ConversationTurn {
  id: string;
  userText: string;
  sevaReply: string;
  spokenReply?: string;
  isConfirmationNeeded?: boolean;
  onConfirm?: () => void;
  onCancel?: () => void;
}

interface ConversationViewProps {
  turn: ConversationTurn;
  lang: SupportedLanguage;
  onClose: () => void;
}

export function ConversationView({
  turn,
  lang,
  onClose,
}: ConversationViewProps): React.JSX.Element {
  const t = getStrings(lang);

  const textToSpeak = turn.spokenReply || turn.sevaReply;

  useEffect(() => {
    speak(textToSpeak, lang);
    return () => {
      stopSpeaking();
    };
  }, [textToSpeak, lang]);

  const handleSayAgain = () => {
    vibrateClick();
    speak(textToSpeak, lang);
  };

  const handleStop = () => {
    vibrateClick();
    stopSpeaking();
  };

  return (
    <div className="conversation-container" role="region" aria-label="Conversation view">
      {/* User message card */}
      <div className="speech-bubble user-bubble">
        <span className="bubble-speaker">👤 You asked:</span>
        <p className="bubble-text">{turn.userText}</p>
      </div>

      {/* Seva reply card */}
      <div className="speech-bubble seva-bubble">
        <span className="bubble-speaker">✨ Seva replied:</span>
        <p className="bubble-text seva-text">{turn.sevaReply}</p>
      </div>

      {/* Spoken control buttons (Say again / Stop) */}
      <div className="speech-controls-row">
        <button
          type="button"
          className="speech-btn say-again-btn"
          onClick={handleSayAgain}
          aria-label={t.sayAgain}
        >
          <span aria-hidden="true">🔁</span> {t.sayAgain}
        </button>

        <button
          type="button"
          className="speech-btn stop-speech-btn"
          onClick={handleStop}
          aria-label={t.stopListening}
        >
          <span aria-hidden="true">⏹️</span> {t.stopListening}
        </button>
      </div>

      {/* Reusable confirmation step */}
      {turn.isConfirmationNeeded && (
        <div className="confirm-step-box" role="alertdialog" aria-labelledby="confirm-prompt-title">
          <p id="confirm-prompt-title" className="confirm-prompt-text">
            {t.confirmPrompt}
          </p>
          <div className="confirm-actions-row">
            <button
              type="button"
              className="confirm-btn confirm-yes-btn"
              onClick={() => {
                vibrateClick();
                turn.onConfirm?.();
              }}
              aria-label={t.confirmYes}
            >
              <span aria-hidden="true">✅</span> {t.confirmYes}
            </button>
            <button
              type="button"
              className="confirm-btn confirm-no-btn"
              onClick={() => {
                vibrateClick();
                turn.onCancel?.();
              }}
              aria-label={t.confirmNo}
            >
              <span aria-hidden="true">❌</span> {t.confirmNo}
            </button>
          </div>
        </div>
      )}

      {/* Back / Close button */}
      <button
        type="button"
        className="conversation-back-btn"
        onClick={() => {
          vibrateClick();
          stopSpeaking();
          onClose();
        }}
        aria-label="Back to home"
      >
        ← {t.goBackButton || 'Back'}
      </button>
    </div>
  );
}
