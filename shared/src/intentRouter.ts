import type { SupportedLanguage } from './types.js';

export type AppIntentType = 'check_scam' | 'explain_doc' | 'remind' | 'call_person' | 'unknown';

export interface IntentMatchResult {
  intent: AppIntentType;
  confidence: number;
  extractedQuery: string;
  kindReprompt?: string;
}

export function routeIntent(text: string, lang: SupportedLanguage): IntentMatchResult {
  const clean = text.trim().toLowerCase();

  if (!clean) {
    return {
      intent: 'unknown',
      confidence: 0,
      extractedQuery: text,
      kindReprompt: getReprompt(lang),
    };
  }

  // 1. Call Person intent
  const callPatterns = [
    /\bcall\b/i,
    /\bphone\b/i,
    /\bdial\b/i,
    /\bring\b/i,
    /फोन/,
    /कॉल/,
    /मिलाओ/,
    /बात करा/,
    /फोन कर/,
    /बोलणे करून दे/,
    /phone lagao/i,
    /call karo/i,
  ];
  if (callPatterns.some((pattern) => pattern.test(clean))) {
    return { intent: 'call_person', confidence: 0.9, extractedQuery: text };
  }

  // 2. Reminder intent
  const remindPatterns = [
    /\bremind\b/i,
    /\breminder\b/i,
    /\balarm\b/i,
    /\bappointment\b/i,
    /याद दिला/i,
    /रिमाइंडर/i,
    /अलार्म/i,
    /आठवण/i,
    /दवा लेनी है/i,
    /औषध घ्या/i,
    /after dinner/i,
    /before dinner/i,
    /khane ke baad/i,
    /जेवणानंतर/i,
    /\b(at \d{1,2}(:\d{2})?\s*(am|pm)?)\b/i,
  ];
  if (remindPatterns.some((pattern) => pattern.test(clean))) {
    return { intent: 'remind', confidence: 0.85, extractedQuery: text };
  }

  // 3. Document explainer intent
  const docPatterns = [
    /\bbill\b/i,
    /\belectricity\b/i,
    /\bnotice\b/i,
    /\bprescription\b/i,
    /\bmedicine label\b/i,
    /\bdocument\b/i,
    /बिजली बिल/i,
    /बिल/i,
    /कागज़/i,
    /पर्चा/i,
    /कागदपत्र/i,
    /वीज बिल/i,
    /कितने पैसे देने/i,
    /kitna pay karna/i,
    /units consumed/i,
  ];
  if (docPatterns.some((pattern) => pattern.test(clean))) {
    return { intent: 'explain_doc', confidence: 0.85, extractedQuery: text };
  }

  // 4. Check Scam intent explicit keywords or typical message signatures
  const scamKeywords = [
    /\bcheck\b/i,
    /\bscam\b/i,
    /\bfraud\b/i,
    /\botp\b/i,
    /\bkyc\b/i,
    /\bblock(ed)?\b/i,
    /\bdigital arrest\b/i,
    /\bcbi\b/i,
    /\bpolice\b/i,
    /\blottery\b/i,
    /\bprize\b/i,
    /\brefund\b/i,
    /जांच/i,
    /धोखा/i,
    /फ्रॉड/i,
    /ओटीपी/i,
    /केवाईसी/i,
    /तपासा/i,
    /फसवणूक/i,
    /अटक/i,
  ];
  if (scamKeywords.some((pattern) => pattern.test(clean))) {
    return { intent: 'check_scam', confidence: 0.9, extractedQuery: text };
  }

  // If text looks like a pasted message (contains URL, or length > 30 characters)
  if (/https?:\/\/|www\.|\.com|\.top|\.ly|rs\.?\s*\d+/i.test(clean) || clean.length > 25) {
    return { intent: 'check_scam', confidence: 0.75, extractedQuery: text };
  }

  // Unknown input: return kind re-prompt
  return {
    intent: 'unknown',
    confidence: 0.2,
    extractedQuery: text,
    kindReprompt: getReprompt(lang),
  };
}

function getReprompt(lang: SupportedLanguage): string {
  switch (lang) {
    case 'hi':
      return 'माफ़ कीजिए, मैं समझ नहीं पाया। आप किसी संदेश की जांच के लिए कह सकते हैं, बिल समझने के लिए कह सकते हैं, या याद दिलाने के लिए कह सकते हैं।';
    case 'mr':
      return 'क्षमस्व, मला समजले नाही. तुम्ही संशयास्पद संदेश तपासण्यास सांगू शकता, बिल समजून घेण्यास सांगू शकता, किंवा आठवण करण्यास सांगू शकता.';
    case 'en':
    default:
      return 'I did not quite catch that. You can ask me to check a suspicious message, explain a bill, or set a reminder.';
  }
}
