import React from 'react';
import { vibrateClick } from '../utils/vibrate.js';
import './DemoSheet.css';

export interface DemoScenario {
  id: string;
  category: 'scam' | 'suspicious' | 'safe';
  tag: string;
  title: string;
  messageText: string;
  lang: 'en' | 'hi' | 'mr';
}

export const DEMO_SCENARIOS: DemoScenario[] = [
  {
    id: 'demo-1',
    category: 'scam',
    tag: '🚨 SCAM (EN)',
    title: 'CBI & Digital Arrest Scam',
    messageText:
      'This is the CBI office. A parcel in your name contains illegal items. You are under digital arrest. Stay on the video call, do not tell anyone, and transfer Rs 50,000 to clear the case.',
    lang: 'en',
  },
  {
    id: 'demo-2',
    category: 'scam',
    tag: '🚨 धोखाधड़ी (HI)',
    title: 'Bank Account Block & Fake KYC Link',
    messageText:
      'आपका बैंक खाता आज बंद हो जाएगा। अभी अपना ओटीपी बताएं और इस लिंक पर केवाईसी अपडेट करें: http://bit.ly/kyc-jaldi',
    lang: 'hi',
  },
  {
    id: 'demo-3',
    category: 'scam',
    tag: '🚨 फसवणूक (MR)',
    title: 'Electricity Disconnection Threat',
    messageText:
      'बिल न भरल्यामुळे तुमचे वीज कनेक्शन आज रात्री 9:30 वाजता तोडले जाईल. त्वरित या क्रमांकावर कॉल करा: 9XXXXXXXXX.',
    lang: 'mr',
  },
  {
    id: 'demo-4',
    category: 'scam',
    tag: '🚨 आपातकाल धोखा (HI)',
    title: 'Child Fake Accident Panic Call',
    messageText:
      'मम्मी, मैं मुसीबत में हूं। मेरा एक्सीडेंट हो गया है। अभी इस यूपीआई आईडी पर 20,000 रुपये भेज दो, पापा को मत बताना।',
    lang: 'hi',
  },
  {
    id: 'demo-5',
    category: 'suspicious',
    tag: '⚠️ BORDERLINE',
    title: 'Suspicious Delivery Address Link',
    messageText:
      'We could not deliver your parcel because the address was incomplete. Update your address here: http://track-parcel.top/x2',
    lang: 'en',
  },
  {
    id: 'demo-6',
    category: 'safe',
    tag: '🛡️ SAFE ALERT',
    title: 'Genuine Bank Debit Notification',
    messageText:
      'Rs 1,250.00 was spent from your account ending 4821 at Grocery Mart on 28-Nov. If this was not you, contact the number printed on the back of your card.',
    lang: 'en',
  },
];

interface DemoSheetProps {
  onSelectScenario: (scenario: DemoScenario) => void;
  onClose: () => void;
}

export function DemoSheet({ onSelectScenario, onClose }: DemoSheetProps): React.JSX.Element {
  return (
    <div className="demo-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="demo-title">
      <div className="demo-modal-card">
        <div className="demo-header-row">
          <div>
            <h2 id="demo-title" className="demo-title">
              ⚡ Try a Demo (One-Tap Test)
            </h2>
            <p className="demo-subtitle">
              Evaluator shortcuts: Test real scam SMS, suspicious links, and safe bank alerts.
            </p>
          </div>
          <button
            type="button"
            className="demo-close-btn"
            onClick={() => {
              vibrateClick();
              onClose();
            }}
            aria-label="Close demo sheet"
          >
            ✕
          </button>
        </div>

        <div className="demo-scenarios-grid">
          {DEMO_SCENARIOS.map((scenario) => (
            <button
              key={scenario.id}
              type="button"
              className={`demo-tile-btn category-${scenario.category}`}
              onClick={() => {
                vibrateClick();
                onSelectScenario(scenario);
              }}
            >
              <span className="demo-tag">{scenario.tag}</span>
              <strong className="demo-scenario-title">{scenario.title}</strong>
              <p className="demo-preview-text">"{scenario.messageText.slice(0, 90)}..."</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
