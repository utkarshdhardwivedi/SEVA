import React, { useState, useEffect, useRef } from 'react';
import {
  getStrings,
  routeIntent,
  checkScam,
  type SupportedLanguage,
  type ThemeMode,
  type ScamCheckResult,
} from '@seva/shared';
import { vibrateClick, vibrateAlert } from './utils/vibrate.js';
import { SevaVoiceRecognizer, isSpeechRecognitionSupported } from './voice/speechRecognition.js';
import { speak, stopSpeaking } from './voice/speechSynthesis.js';
import { ConversationView, type ConversationTurn } from './components/ConversationView.js';
import { ResultView } from './components/ResultView.js';
import { PauseScreen } from './components/PauseScreen.js';
import { DemoSheet, type DemoScenario } from './components/DemoSheet.js';
import './App.css';

export default function App(): React.JSX.Element {
  const [lang, setLang] = useState<SupportedLanguage>(() => {
    const saved = localStorage.getItem('seva_lang') as SupportedLanguage;
    return saved === 'en' || saved === 'hi' || saved === 'mr' ? saved : 'hi';
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('seva_theme') as ThemeMode;
    return saved === 'light' ? 'light' : 'dark';
  });

  const [isListening, setIsListening] = useState<boolean>(false);
  const [isTypeModalOpen, setIsTypeModalOpen] = useState<boolean>(false);
  const [isDemoSheetOpen, setIsDemoSheetOpen] = useState<boolean>(false);
  const [isPauseScreenOpen, setIsPauseScreenOpen] = useState<boolean>(false);

  const [typedMessage, setTypedMessage] = useState<string>('');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [interimText, setInterimText] = useState<string>('');
  const [callAlert, setCallAlert] = useState<string | null>(null);

  const [activeTurn, setActiveTurn] = useState<ConversationTurn | null>(null);
  const [activeResult, setActiveResult] = useState<ScamCheckResult | null>(null);
  const [inspectedText, setInspectedText] = useState<string>('');

  const recognizerRef = useRef<SevaVoiceRecognizer | null>(null);
  const t = getStrings(lang);

  useEffect(() => {
    recognizerRef.current = new SevaVoiceRecognizer();
    return () => {
      recognizerRef.current?.stop();
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    localStorage.setItem('seva_lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('seva_theme', theme);
    if (theme === 'light') {
      document.body.classList.add('theme-light');
    } else {
      document.body.classList.remove('theme-light');
    }
  }, [theme]);

  const toggleTheme = () => {
    vibrateClick();
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleLanguageChange = (newLang: SupportedLanguage) => {
    vibrateClick();
    setLang(newLang);
    stopSpeaking();
  };

  const handleMicClick = () => {
    vibrateClick();

    if (isListening) {
      recognizerRef.current?.stop();
      setIsListening(false);
      setInterimText('');
      setStatusMessage('');
      stopSpeaking();
      return;
    }

    if (!isSpeechRecognitionSupported()) {
      setStatusMessage(t.micDeniedDesc);
      setIsTypeModalOpen(true);
      return;
    }

    setIsListening(true);
    setInterimText('');
    setStatusMessage(t.listening);

    const started = recognizerRef.current?.start({
      lang,
      onInterim: (text) => {
        setInterimText(text);
      },
      onFinal: (finalText) => {
        setIsListening(false);
        setInterimText('');
        handleProcessInput(finalText);
      },
      onError: () => {
        setIsListening(false);
        setInterimText('');
        setStatusMessage(t.micDeniedDesc);
      },
      onEnd: () => {
        setIsListening(false);
      },
    });

    if (!started) {
      setIsListening(false);
      setStatusMessage(t.micDeniedDesc);
      setIsTypeModalOpen(true);
    }
  };

  const handleProcessInput = (text: string) => {
    const match = routeIntent(text, lang);

    if (match.intent === 'call_person') {
      handleCallPerson();
      return;
    }

    if (match.intent === 'check_scam') {
      const result = checkScam(text, lang);
      setInspectedText(text);
      setActiveResult(result);
      setActiveTurn(null);

      // Auto-open Pause Screen for severe scam detection
      if (result.shouldShowPauseScreen) {
        setIsPauseScreenOpen(true);
      }
      return;
    }

    let reply = '';
    if (match.intent === 'unknown') {
      reply = match.kindReprompt || t.listeningHint;
    } else if (match.intent === 'explain_doc') {
      reply =
        lang === 'hi'
          ? 'दस्तावेज़ की जांच कर रहा हूँ। बिल और अंतिम तिथि देख रहा हूँ...'
          : lang === 'mr'
          ? 'कागदपत्र तपासत आहे. बिल आणि देय तारीख शोधत आहे...'
          : 'Reviewing this document. Checking amount due and deadlines...';
    } else if (match.intent === 'remind') {
      reply =
        lang === 'hi'
          ? 'रिमाइंडर का अनुरोध मिला। समय और काम की जांच कर रहा हूँ...'
          : lang === 'mr'
          ? 'आठवण करण्याची विनंती मिळाली. वेळ तपासत आहे...'
          : 'Reminder request noted. Checking time and task details...';
    }

    const newTurn: ConversationTurn = {
      id: `turn-${Date.now()}`,
      userText: text,
      sevaReply: reply,
      spokenReply: reply,
      isConfirmationNeeded: false,
    };

    setActiveResult(null);
    setActiveTurn(newTurn);
  };

  const handleSelectDemo = (scenario: DemoScenario) => {
    setIsDemoSheetOpen(false);
    setLang(scenario.lang);
    setInspectedText(scenario.messageText);
    const result = checkScam(scenario.messageText, scenario.lang);
    setActiveResult(result);
    setActiveTurn(null);

    if (result.shouldShowPauseScreen) {
      setIsPauseScreenOpen(true);
    }
  };

  const handleCallPerson = () => {
    vibrateAlert();
    const callText =
      lang === 'hi'
        ? `सुनीता (बेटी) को कॉल किया जा रहा है... (+91 98765 43210)`
        : lang === 'mr'
        ? `सुनीता (मुलगी) ला कॉल करत आहे... (+91 98765 43210)`
        : `Calling Sunita (Daughter)... (+91 98765 43210)`;
    setCallAlert(callText);
    speak(callText, lang);
  };

  return (
    <div className={`seva-shell theme-${theme}`}>
      {/* Top Header */}
      <header className="seva-header" role="banner">
        <div className="seva-brand">
          <h1 className="seva-title">{t.appName}</h1>
          <p className="seva-tagline">{t.tagline}</p>
        </div>

        <div className="header-actions">
          {/* Try a Demo Evaluator Button */}
          <button
            type="button"
            className="demo-header-trigger"
            onClick={() => {
              vibrateClick();
              setIsDemoSheetOpen(true);
            }}
            aria-label="Open Demo Scenarios"
          >
            ⚡ {t.tryDemo}
          </button>

          {/* Language Switcher */}
          <div className="lang-switcher" role="group" aria-label="Language selection">
            <button
              type="button"
              className={`lang-btn ${lang === 'hi' ? 'active' : ''}`}
              onClick={() => handleLanguageChange('hi')}
              aria-pressed={lang === 'hi'}
            >
              हिं
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
              onClick={() => handleLanguageChange('en')}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === 'mr' ? 'active' : ''}`}
              onClick={() => handleLanguageChange('mr')}
              aria-pressed={lang === 'mr'}
            >
              मरा
            </button>
          </div>

          {/* High Contrast / Light Theme Toggle */}
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle Yellow on Black or Light Theme"
          >
            {theme === 'dark' ? t.themeToggleDark : t.themeToggleLight}
          </button>
        </div>
      </header>

      {/* Main Home Screen Body */}
      <main className="seva-home-main" role="main">
        {/* Render ResultView if active */}
        {activeResult ? (
          <ResultView
            result={activeResult}
            originalText={inspectedText}
            lang={lang}
            onOpenPauseScreen={() => setIsPauseScreenOpen(true)}
            onCallPerson={handleCallPerson}
            onClose={() => setActiveResult(null)}
          />
        ) : activeTurn ? (
          /* Render ConversationView if active */
          <ConversationView
            turn={activeTurn}
            lang={lang}
            onClose={() => setActiveTurn(null)}
          />
        ) : (
          /* Home Screen Default View */
          <>
            {/* Active Status Announcement */}
            {(statusMessage || interimText) && (
              <div className="status-announcer" role="status" aria-live="polite">
                <span className="status-dot"></span>
                <span>{interimText || statusMessage}</span>
              </div>
            )}

            {/* Call Feedback Banner */}
            {callAlert && (
              <div className="call-banner" role="alert">
                <div className="call-banner-content">
                  <span className="call-icon">📞</span>
                  <p>{callAlert}</p>
                </div>
                <button
                  type="button"
                  className="banner-close-btn"
                  onClick={() => {
                    setCallAlert(null);
                    stopSpeaking();
                  }}
                  aria-label="Close notification"
                >
                  ✕
                </button>
              </div>
            )}

            {/* Giant Mic Button Section */}
            <section className="mic-wrapper" aria-label="Microphone button">
              <button
                type="button"
                className={`giant-mic-button ${isListening ? 'listening' : ''}`}
                onClick={handleMicClick}
                aria-label={isListening ? t.listening : t.tapToSpeak}
              >
                <div className="mic-visual" aria-hidden="true">
                  <svg
                    className="mic-svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    width="110"
                    height="110"
                  >
                    <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
                    <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
                  </svg>
                </div>
                <span className="mic-primary-label">
                  {isListening ? t.listening : t.tapToSpeak}
                </span>
                <span className="mic-hint-label">
                  {isListening ? (interimText || t.listeningHint) : t.tapToSpeakSub}
                </span>
              </button>
            </section>

            {/* Action Row: Type Instead & Call My Person */}
            <section className="bottom-action-grid" aria-label="Alternative options">
              <button
                type="button"
                className="action-button type-button"
                onClick={() => {
                  vibrateClick();
                  setIsTypeModalOpen(true);
                }}
                aria-label={t.typeInstead}
              >
                <span className="action-icon" aria-hidden="true">⌨️</span>
                <span className="action-text">{t.typeInstead}</span>
              </button>

              <button
                type="button"
                className="action-button call-button"
                onClick={handleCallPerson}
                aria-label={`${t.callPerson}: ${t.callPersonSub}`}
              >
                <span className="action-icon" aria-hidden="true">📞</span>
                <div className="call-labels">
                  <span className="action-text">{t.callPerson}</span>
                  <span className="action-sub">{t.callPersonSub}</span>
                </div>
              </button>
            </section>
          </>
        )}
      </main>

      {/* Typing Modal / Sheet */}
      {isTypeModalOpen && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="type-modal-title">
          <div className="modal-card">
            <h2 id="type-modal-title" className="modal-title">
              {t.typeSheetTitle}
            </h2>
            <textarea
              className="type-input"
              rows={4}
              placeholder={t.typePlaceholder}
              value={typedMessage}
              onChange={(e) => setTypedMessage(e.target.value)}
              aria-label={t.typePlaceholder}
            />

            <div className="modal-actions">
              <button
                type="button"
                className="modal-btn submit-btn"
                onClick={() => {
                  vibrateClick();
                  if (typedMessage.trim()) {
                    handleProcessInput(typedMessage.trim());
                    setIsTypeModalOpen(false);
                    setTypedMessage('');
                  }
                }}
              >
                {t.checkButton}
              </button>
              <button
                type="button"
                className="modal-btn cancel-btn"
                onClick={() => {
                  vibrateClick();
                  setIsTypeModalOpen(false);
                }}
              >
                {t.closeButton}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Try a Demo Sheet */}
      {isDemoSheetOpen && (
        <DemoSheet
          onSelectScenario={handleSelectDemo}
          onClose={() => setIsDemoSheetOpen(false)}
        />
      )}

      {/* Signature Pause Screen */}
      {isPauseScreenOpen && (
        <PauseScreen
          lang={lang}
          contactName="Sunita (Daughter)"
          contactPhone="+91 98765 43210"
          onClose={() => setIsPauseScreenOpen(false)}
        />
      )}

      {/* Trust & Privacy Badge */}
      <footer className="seva-footer" role="contentinfo">
        <p className="privacy-badge">{t.offlineBadge}</p>
      </footer>
    </div>
  );
}
