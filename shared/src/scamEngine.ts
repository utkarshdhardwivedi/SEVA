import type { SupportedLanguage, ScamVerdictLevel } from './types.js';
import { scanSignals } from './signals.js';
import { analyseUrls } from './urlAnalyser.js';
import { formatVerdict } from './i18n.js';

export interface HighlightedSpan {
  start: number;
  end: number;
  phrase: string;
  reason: string;
}

export interface ScamCheckResult {
  verdict: ScamVerdictLevel;
  score: number;
  title: string;
  spoken: string;
  reasons: string[];
  highlightedSpans: HighlightedSpan[];
  shouldShowPauseScreen: boolean;
  recommendation: string;
}

/**
 * Checks if a message is an educational anti-fraud notice rather than a scam attempt.
 * e.g., "Bank alert: We will never ask for your OTP, PIN or password on a call."
 */
function isAntiFraudEducationNotice(text: string): boolean {
  const lower = text.toLowerCase();
  const educationalPatterns = [
    /will never ask for your (otp|pin|password)/i,
    /never ask for your (otp|pin|password)/i,
    /हम आपसे कभी.*(ओटीपी|पिन|पासवर्ड).*नहीं मांगते/i,
    /आम्ही कधीही.*(ओटीपी|पिन|पासवर्ड).*मागत नाही/i,
    /(otp|pin|password|ओटीपी|पिन|पासवर्ड).*(do not share|do not disclose|साझा न करें|कोणालाही सांगू नका)/i,
  ];

  // Must NOT contain scam demands like arrest, transfer money, or disconnection
  const scamKeywords = [
    /digital arrest/i,
    /डिजिटल अरेस्ट/i,
    /cbi/i,
    /सीबीआई/i,
    /सीबीआय/i,
    /transfer/i,
    /disconnected/i,
    /कट जाएगा/i,
    /तोडले जाईल/i,
  ];

  if (scamKeywords.some((p) => p.test(lower))) {
    return false;
  }

  return educationalPatterns.some((p) => p.test(lower));
}

export function checkScam(text: string, lang: SupportedLanguage): ScamCheckResult {
  const signals = scanSignals(text, lang);
  const urlIssues = analyseUrls(text, lang);

  const highlightedSpans: HighlightedSpan[] = [];
  const reasons: string[] = [];

  // Check educational notice override first
  const isEducation = isAntiFraudEducationNotice(text);

  if (!isEducation) {
    for (const sig of signals) {
      highlightedSpans.push({
        start: sig.start,
        end: sig.end,
        phrase: sig.phrase,
        reason: sig.reason,
      });
      if (!reasons.includes(sig.reason)) {
        reasons.push(sig.reason);
      }
    }

    for (const u of urlIssues) {
      highlightedSpans.push({
        start: u.start,
        end: u.end,
        phrase: u.url,
        reason: u.reason,
      });
      if (!reasons.includes(u.reason)) {
        reasons.push(u.reason);
      }
    }
  }

  // Calculate composite score
  let score = 0;
  if (!isEducation) {
    for (const sig of signals) {
      score += sig.weight;
    }
    for (const u of urlIssues) {
      score += u.weight;
    }
  }

  // Sort and deduplicate highlighted spans
  highlightedSpans.sort((a, b) => a.start - b.start);

  // Verdict determination with safety constraints
  let verdict: ScamVerdictLevel = 'safe';

  if (!isEducation) {
    // Hard Rule 1: High severity triggers (Digital arrest, fake emergency + money, AnyDesk remote install)
    const hasDigitalArrest = signals.some((s) => s.id === 'threat_digital_arrest');
    const hasRemoteAccess = signals.some((s) => s.id === 'remote_access');
    const hasImpersonation = signals.some((s) => s.id === 'impersonation_emergency');
    const hasCredentials = signals.some((s) => s.id === 'cred_otp_pin');
    const hasPaymentDemand = signals.some((s) => s.id === 'payment_demand');
    const hasLottery = signals.some((s) => s.id === 'lottery_prize');
    const hasKycOrDisconnection = signals.some((s) => s.id === 'block_kyc_threat');
    const hasUrgency = signals.some((s) => s.id === 'urgency_secrecy');
    const hasSuspiciousUrl = urlIssues.length > 0;

    if (
      hasDigitalArrest ||
      hasRemoteAccess ||
      hasImpersonation ||
      (hasCredentials && (hasKycOrDisconnection || hasSuspiciousUrl || hasUrgency)) ||
      (hasLottery && hasPaymentDemand) ||
      (hasKycOrDisconnection && hasUrgency && (hasSuspiciousUrl || hasPaymentDemand || /call.*immediately|call.*9/i.test(text))) ||
      score >= 45
    ) {
      verdict = 'scam';
    } else if (
      hasCredentials ||
      hasSuspiciousUrl ||
      hasKycOrDisconnection ||
      hasLottery ||
      score >= 20
    ) {
      verdict = 'caution';
    }
  }

  const vInfo = formatVerdict(verdict, lang);

  let recommendation = '';
  switch (verdict) {
    case 'scam':
      recommendation =
        lang === 'hi'
          ? 'रुकिए! किसी भी लिंक पर क्लिक न करें, कोई पैसा न भेजें। अपने परिवार (सुनीता) या 1930 साइबर हेल्पलाइन पर संपर्क करें।'
          : lang === 'mr'
          ? 'थांबा! कोणत्याही लिंकवर क्लिक करू नका, पैसे पाठवू नका. आपल्या कुटुंबाशी (सुनीता) किंवा १९३० सायबर हेल्पलाइनवर संपर्क साधा.'
          : 'Do not click any links or send money. Contact your trusted family member (Sunita) or dial 1930 for the national cyber fraud helpline.';
      break;
    case 'caution':
      recommendation =
        lang === 'hi'
          ? 'सावधानी बरतें। बिना आधिकारिक पुष्टि के कोई निजी जानकारी न दें।'
          : lang === 'mr'
          ? 'सावधगिरी बाळगा. अधिकृत खात्री केल्याशिवाय कोणतीही वैयक्तिक माहिती देऊ नका.'
          : 'Proceed with caution. Do not share personal details without verifying directly with the official company or branch.';
      break;
    case 'safe':
    default:
      recommendation =
        lang === 'hi'
          ? 'संदेश सामान्य लगता है। फिर भी कभी किसी अजनबी को अपना पासवर्ड या ओटीपी न बताएं।'
          : lang === 'mr'
          ? 'संदेश नेहमीसारखा वाटतो. तरीही कधीही अनोळखी व्यक्तीला आपला पासवर्ड किंवा ओटीपी सांगू नका.'
          : 'The message appears routine. Remember to never share personal banking PINs or OTPs with anyone.';
      break;
  }

  return {
    verdict,
    score,
    title: vInfo.title,
    spoken: vInfo.spoken,
    reasons,
    highlightedSpans,
    shouldShowPauseScreen: verdict === 'scam',
    recommendation,
  };
}
