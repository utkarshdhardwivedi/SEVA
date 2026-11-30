import type { SupportedLanguage } from './types.js';

export type SignalCategory =
  | 'credentials'
  | 'threats_legal'
  | 'account_kyc'
  | 'urgency_secrecy'
  | 'remote_access'
  | 'payment_demand'
  | 'lottery_prize'
  | 'impersonation';

export interface SignalDefinition {
  id: string;
  category: SignalCategory;
  weight: number;
  patterns: RegExp[];
  descriptions: Record<SupportedLanguage, string>;
}

export interface DetectedSignal {
  id: string;
  category: SignalCategory;
  weight: number;
  phrase: string;
  start: number;
  end: number;
  reason: string;
}

export const SIGNAL_CATALOGUE: SignalDefinition[] = [
  // 1. Credentials (OTP, PIN, Password, Card, Aadhaar)
  {
    id: 'cred_otp_pin',
    category: 'credentials',
    weight: 40,
    patterns: [
      /\b(share|give|tell|enter|send)\s+(your\s+)?(otp|pin|password|cvv|card|aadhaar)\b/i,
      /\b(otp|pin|password|cvv|aadhaar)\s+(batao|share karo|bhejo|de do|number batao)\b/i,
      /(ओटीपी|पिन|पासवर्ड|आधार\s*क्रमांक|आधार\s*नंबर)\s*(बताएं|साझा|दें|लिखें)/i,
      /(ओटीपी|पिन|पासवर्ड|आधार\s*क्रमांक)\s*(सांगा|पाठवा|द्या)/i,
      /\bshare your otp\b/i,
      /\benter your pin\b/i,
      /\bअपना ओटीपी बताएं\b/i,
      /\bतुमचा ओटीपी सांगा\b/i,
      /\bआधार क्रमांक सांगा\b/i,
    ],
    descriptions: {
      en: 'Demands your confidential OTP, PIN, password, or Aadhaar — genuine banks NEVER ask for this.',
      hi: 'गोपनीय ओटीपी, पिन या आधार मांग रहा है — कोई भी बैंक या अधिकारी कभी यह जानकारी नहीं मांगता।',
      mr: 'गोपनीय ओटीपी, पिन किंवा आधार मागत आहे — कोणतीही अधिकृत संस्था अशी माहिती मागत नाही.',
    },
  },

  // 2. Threats (CBI, Police, Digital Arrest, Court, Customs)
  {
    id: 'threat_digital_arrest',
    category: 'threats_legal',
    weight: 45,
    patterns: [
      /\b(digital arrest|cbi|police|customs|crime branch|illegal items|parcel in your name|court order|arrest warrant)\b/i,
      /(डिजिटल अरेस्ट|सीबीआई|पुलिस|कस्टम|गैरकानूनी|अरेस्ट)/i,
      /(डिजिटल अरेस्ट|सीबीआय|पोलीस|कस्टम|बेकायदेशीर|अटक)/i,
      /\bvideo call par\b/i,
      /\bdigital arrest me\b/i,
    ],
    descriptions: {
      en: 'Fakes police or "digital arrest" — the Supreme Court confirms "digital arrest" is 100% a scam. Police never arrest via video call.',
      hi: 'पुलिस या "डिजिटल अरेस्ट" का डर — सुप्रीम कोर्ट ने साफ किया है कि डिजिटल अरेस्ट 100% फ्रॉड है। वीडियो कॉल पर कोई गिरफ्तारी नहीं होती।',
      mr: 'पोलीस किंवा "डिजिटल अरेस्ट" ची भीती — डिजिटल अरेस्ट पूर्णतः खोटी संकल्पना आहे. व्हिडिओ कॉलवर कोणालाही अटक होत नाही.',
    },
  },

  // 3. Account Block / KYC Threat / Utility Disconnection
  {
    id: 'block_kyc_threat',
    category: 'account_kyc',
    weight: 30,
    patterns: [
      /\b(account (will be )?block(ed)?|electricity will be disconnected|sim card (will be )?block(ed)?|kyc (will )?expire(d)?|update kyc|kyc jaldi expire|sim card.*validity)\b/i,
      /(खाता\s*(बंद|ब्लॉक)|बिजली\s*(कट|काट)|सिम\s*(कार्ड)?\s*(बंद|ब्लॉक)|केवाईसी\s*(अपडेट|जल्द\s*समाप्त|समाप्त))/i,
      /(खाते\s*बंद|वीज\s*(तोडली|कापली)|सिम\s*कार्ड\s*(बंद|वैधता)|केवायसी\s*(अपडेट|लवकरच\s*संपणार|संपणार))/i,
      /\bbijli.*kat jayegi\b/i,
      /\baccount.*block\b/i,
      /\bkyc.*upd\b/i,
      /\bkyc.*expire\b/i,
    ],
    descriptions: {
      en: 'Threatens sudden account blocking, KYC expiry, or disconnection to cause panic and rush you.',
      hi: 'खाता बंद, बिजली काटने या केवाईसी समाप्त होने की धमकी देकर डराने की कोशिश की जा रही है।',
      mr: 'खाते बंद, वीज कापण्याची किंवा केवायसी संपण्याची भीती दाखवून घाईगडबड करण्याचा प्रयत्न आहे.',
    },
  },

  // 4. Urgency & Secrecy Pressure
  {
    id: 'urgency_secrecy',
    category: 'urgency_secrecy',
    weight: 25,
    patterns: [
      /\b(immediately|right now|tonight at \d|do not tell anyone|do not tell dad|stay on the video call|stay on the call)\b/i,
      /(तुरंत|अभी|आज रात|किसी को न बताएं|पापा को मत बताना|कॉल पर बने रहें)/i,
      /(त्वरित|आत्ताच|आज रात्री|कोणालाही सांगू नका|बाबांना सांगू नकोस|कॉलवर रहा)/i,
      /\bkisi ko mat batana\b/i,
      /\bturant\b/i,
    ],
    descriptions: {
      en: 'Forces urgency and secrecy so you cannot consult your children or bank.',
      hi: 'तुरंत करने और किसी को न बताने का दबाव — ताकि आप परिवार या बैंक से सलाह न ले सकें।',
      mr: 'घाई करण्याचा आणि कोणालाही न सांगण्याचा दबाव — जेणेकरून तुम्ही कोणाचाही सल्ला घेऊ नये.',
    },
  },

  // 5. Remote Access & Malicious Apps
  {
    id: 'remote_access',
    category: 'remote_access',
    weight: 40,
    patterns: [
      /\b(install this app|anydesk|teamviewer|quicksupport|read out the \d-digit code|download app)\b/i,
      /(ऐप डाउनलोड करें|स्क्रीन पर दिखने वाला कोड|ऐप इनस्टॉल)/i,
      /(अ‍ॅप डाउनलोड करा|स्क्रीनवरील कोड|अ‍ॅप इन्स्टॉल)/i,
      /\bapp install\b/i,
      /\bapp download\b/i,
    ],
    descriptions: {
      en: 'Asks to install remote screen-sharing app to take over your mobile banking.',
      hi: 'स्क्रीन शेयर या अनजान ऐप डाउनलोड करने को कह रहा है — इससे फोन का पूरा नियंत्रण उनके पास चला जाता है।',
      mr: 'अनोळखी अ‍ॅप इन्स्टॉल करण्यास सांगत आहे — यामुळे तुमच्या फोनचे नियंत्रण इतरांकडे जाऊ शकते.',
    },
  },

  // 6. Payment Demands & Fees
  {
    id: 'payment_demand',
    category: 'payment_demand',
    weight: 35,
    patterns: [
      /\b(transfer rs\.?\s*\d+|pay a processing fee|send rs\.?\s*\d+|send.*upi id|transfer.*case)\b/i,
      /(पैसे जमा करें|प्रोसेसिंग फीस|रुपये भेजें|यूपीआई आईडी पर|रुपये ट्रांसफर)/i,
      /(पैसे भरा|प्रक्रिया शुल्क|रुपये पाठवा|यूपीआई आयडीवर|रुपये भरा)/i,
      /\bprocessing fee\b/i,
      /\bpaise bhejo\b/i,
      /\btransfer.*clear\b/i,
    ],
    descriptions: {
      en: 'Demands upfront payment or UPI transfer to clear a fake charge or prize.',
      hi: 'नकली समस्या सुलझाने या इनाम के नाम पर तुरंत पैसे या यूपीआई ट्रांसफर की मांग कर रहा है।',
      mr: 'खोट्या प्रकरणातून सुटण्यासाठी किंवा बक्षीसासाठी त्वरित पैसे भरण्याची मागणी करत आहे.',
    },
  },

  // 7. Lottery & Unrealistic Prize / Work From Home
  {
    id: 'lottery_prize',
    category: 'lottery_prize',
    weight: 25,
    patterns: [
      /\b(won rs\.?\s*\d+|lucky draw|lottery|claim your prize|earn rs\.?\s*\d+ daily|liking videos|ghar baithe.*kamao|videos like karo)\b/i,
      /(लॉटरी|लकी ड्रॉ|इनाम|घर बैठे.*कमाएं|वीडियो लाइक)/i,
      /(लॉटरी|बक्षीस|घरबसल्या.*कमवा|व्हिडिओ लाईक)/i,
      /\blottery jeeti\b/i,
      /\bfree prize\b/i,
      /\bghar baithe\b/i,
    ],
    descriptions: {
      en: 'Offers a fake lottery, lucky draw, or effortless high-paying job.',
      hi: 'फर्जी लॉटरी, लकी ड्रॉ या घर बैठे लाखों कमाने का लालच दिया जा रहा है।',
      mr: 'खोट्या लॉटरी, बक्षीस किंवा घरबसल्या अवाजवी कमाईचे आमिष दाखवले जात आहे.',
    },
  },

  // 8. Impersonation of Family in Distress
  {
    id: 'impersonation_emergency',
    category: 'impersonation',
    weight: 40,
    patterns: [
      /\b(mom,? i am in trouble|dad,? i had an accident|send \d+ right now and please do not tell)\b/i,
      /(मम्मी.*मुसीबत में हूं|मेरा एक्सीडेंट हो गया|पापा को मत बताना)/i,
      /(आई.*अडचणीत आहे|माझा अपघात झाला|बाबांना सांगू नकोस)/i,
      /\baccident ho gaya\b/i,
    ],
    descriptions: {
      en: 'Pretends to be your child in an accident to panic you into sending money.',
      hi: 'बच्चे का एक्सीडेंट बताकर घबराहट में पैसे ऐंठने का धोखा। पहले बच्चे के असली नंबर पर फोन करें।',
      mr: 'मुलाचा अपघात झाल्याचे भासवून भीतीपोटी पैसे उकळण्याचा प्रयत्न. आधी मुलाला फोन करून खात्री करा.',
    },
  },
];

/**
 * Pure function: Scans input text and returns all detected signals with exact character spans.
 */
export function scanSignals(text: string, lang: SupportedLanguage): DetectedSignal[] {
  const detected: DetectedSignal[] = [];

  for (const sig of SIGNAL_CATALOGUE) {
    for (const pat of sig.patterns) {
      // Create a global copy of pattern to extract all occurrences
      const globalRegex = new RegExp(pat.source, pat.flags.includes('g') ? pat.flags : pat.flags + 'g');
      let match: RegExpExecArray | null;

      while ((match = globalRegex.exec(text)) !== null) {
        const start = match.index;
        const end = start + match[0].length;
        const phrase = match[0];

        // Avoid adding exact duplicate spans for the same signal
        const alreadyFound = detected.some(
          (d) => d.id === sig.id && Math.abs(d.start - start) < 4,
        );

        if (!alreadyFound) {
          detected.push({
            id: sig.id,
            category: sig.category,
            weight: sig.weight,
            phrase,
            start,
            end,
            reason: sig.descriptions[lang] || sig.descriptions.en,
          });
        }
      }
    }
  }

  // Sort by start position
  return detected.sort((a, b) => a.start - b.start);
}
