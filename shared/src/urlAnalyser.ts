import type { SupportedLanguage } from './types.js';

export interface DetectedUrlIssue {
  url: string;
  start: number;
  end: number;
  flags: string[];
  weight: number;
  reason: string;
}

const SHORTENERS = [
  'bit.ly',
  'tinyurl.com',
  't.co',
  'is.gd',
  'cutt.ly',
  'rb.gy',
  'shorturl.at',
  'ow.ly',
];

const ODD_TLDS = [
  '.top',
  '.xyz',
  '.cc',
  '.pw',
  '.tk',
  '.ml',
  '.ga',
  '.cf',
  '.gq',
  '.work',
  '.click',
  '.link',
  '.live',
];

const LOOKALIKE_KEYWORDS = [
  'kyc-upd',
  'kyc-jaldi',
  'kyc-lavkar',
  'track-parcel',
  'sbi-login',
  'hdfc-net',
  'bijli-bill',
  'parcel-track',
  'courier-track',
  'claim-prize',
  'lottery-win',
  'refund-portal',
];

export function analyseUrls(text: string, lang: SupportedLanguage): DetectedUrlIssue[] {
  const issues: DetectedUrlIssue[] = [];

  // Match URLs starting with http://, https://, or common shortener / domain patterns
  const urlRegex = /(https?:\/\/[^\s]+|bit\.ly\/[^\s]+|tinyurl\.com\/[^\s]+|[a-zA-Z0-9-]+\.(top|xyz|cc|pw|link|live|work|click)\/[^\s]*)/gi;

  let match: RegExpExecArray | null;
  while ((match = urlRegex.exec(text)) !== null) {
    const rawUrl = match[0].replace(/[.,;:!?)]+$/, ''); // Strip trailing punctuation
    const start = match.index;
    const end = start + rawUrl.length;
    const lower = rawUrl.toLowerCase();

    const flags: string[] = [];
    let weight = 0;

    // 1. Shortener check
    if (SHORTENERS.some((sh) => lower.includes(sh))) {
      flags.push('shortener');
      weight = Math.max(weight, 25);
    }

    // 2. Odd TLD check
    if (ODD_TLDS.some((tld) => lower.includes(tld))) {
      flags.push('odd_tld');
      weight = Math.max(weight, 30);
    }

    // 3. Brand lookalike
    if (LOOKALIKE_KEYWORDS.some((kw) => lower.includes(kw))) {
      flags.push('brand_lookalike');
      weight = Math.max(weight, 35);
    }

    // 4. Raw IP
    if (/https?:\/\/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/i.test(lower)) {
      flags.push('raw_ip');
      weight = Math.max(weight, 35);
    }

    // 5. Insecure HTTP
    if (lower.startsWith('http://') && !lower.startsWith('https://')) {
      flags.push('no_https');
      weight = Math.max(weight, 20);
    }

    if (flags.length > 0) {
      issues.push({
        url: rawUrl,
        start,
        end,
        flags,
        weight,
        reason: getUrlReason(flags, lang),
      });
    }
  }

  return issues;
}

function getUrlReason(flags: string[], lang: SupportedLanguage): string {
  if (flags.includes('brand_lookalike')) {
    switch (lang) {
      case 'hi':
        return 'संदिग्ध नकली वेबसाइट लिंक (फिशिंग) — बैंक या संस्था की आधिकारिक वेबसाइट नहीं है।';
      case 'mr':
        return 'संशयास्पद बनावट संकेतस्थळ (फिशिंग) — ही अधिकृत बँक किंवा संस्थेची वेबसाइट नाही.';
      case 'en':
      default:
        return 'Fake lookalike website link (phishing) — this is not an official organisation portal.';
    }
  }

  if (flags.includes('shortener')) {
    switch (lang) {
      case 'hi':
        return 'छुपा हुआ छोटा लिंक (Short link) — असली वेबसाइट छुपाने के लिए इस्तेमाल किया गया है।';
      case 'mr':
        return 'लपवलेली शॉर्ट लिंक — खरी वेबसाइट लपवण्यासाठी याचा वापर केला जातो.';
      case 'en':
      default:
        return 'Shortened link hiding destination — commonly used to conceal fraudulent pages.';
    }
  }

  if (flags.includes('odd_tld')) {
    switch (lang) {
      case 'hi':
        return 'असामान्य वेबसाइट एक्सटेंशन (.top, .xyz) — धोखेबाज ऐसी वेबसाइट आसानी से बनाते हैं।';
      case 'mr':
        return 'संशयास्पद डोमेन विस्तार (.top, .xyz) — अशा लिंक्स फसवणुकीसाठी वापरल्या जातात.';
      case 'en':
      default:
        return 'Suspicious web extension (.top, .xyz) frequently associated with fraudulent scams.';
    }
  }

  switch (lang) {
    case 'hi':
      return 'असुरक्षित या संदिग्ध वेब लिंक।';
    case 'mr':
      return 'असुरक्षित किंवा संशयास्पद वेब लिंक.';
    case 'en':
    default:
      return 'Insecure or unverified web link.';
  }
}
