import type { SupportedLanguage } from './types.js';

export interface UIStrings {
  appName: string;
  tagline: string;
  tapToSpeak: string;
  tapToSpeakSub: string;
  listening: string;
  readyToListen: string;
  typeInstead: string;
  callPerson: string;
  callPersonSub: string;
  themeToggleDark: string;
  themeToggleLight: string;
  typeSheetTitle: string;
  typePlaceholder: string;
  checkButton: string;
  closeButton: string;
  trustedContactDefault: string;
  offlineBadge: string;
}

export const STRINGS: Record<SupportedLanguage, UIStrings> = {
  en: {
    appName: 'SEVA',
    tagline: 'Senior Elderly Voice Assistant',
    tapToSpeak: 'Tap and Speak',
    tapToSpeakSub: 'Check scam, read bill, or remind',
    listening: 'Listening... (Speak now)',
    readyToListen: 'Ready to listen',
    typeInstead: 'Type instead',
    callPerson: 'Call my person',
    callPersonSub: 'Sunita (Daughter)',
    themeToggleDark: '🌙 Yellow/Black',
    themeToggleLight: '☀️ Light Theme',
    typeSheetTitle: 'Type or Paste Message',
    typePlaceholder: 'Paste SMS, bank message, or question here...',
    checkButton: 'Check Message',
    closeButton: 'Close',
    trustedContactDefault: 'Sunita (Daughter)',
    offlineBadge: '100% Private • Rule Engine Ready • No Keys Needed',
  },
  hi: {
    appName: 'सेवा',
    tagline: 'वरिष्ठ नागरिक आवाज़ साथी',
    tapToSpeak: 'दबाएँ और बोलें',
    tapToSpeakSub: 'संदेश की जांच, बिल समझना, या याद दिलाना',
    listening: 'सुन रहे हैं... (अब बोलिए)',
    readyToListen: 'सुनने के लिए तैयार',
    typeInstead: 'लिखकर पूछें',
    callPerson: 'मेरे अपने को फोन',
    callPersonSub: 'सुनीता (बेटी)',
    themeToggleDark: '🌙 पीला/काला',
    themeToggleLight: '☀️ हल्का रंग',
    typeSheetTitle: 'संदेश लिखें या चिपकाएँ',
    typePlaceholder: 'यहाँ बैंक या अन्य संदेश लिखें...',
    checkButton: 'जांच करें',
    closeButton: 'बंद करें',
    trustedContactDefault: 'सुनीता (बेटी)',
    offlineBadge: 'पूर्णतः सुरक्षित • बिना इंटरनेट/कुंजी तैयार',
  },
  mr: {
    appName: 'सेवा',
    tagline: 'ज्येष्ठ नागरिक आवाज मदतनीस',
    tapToSpeak: 'दाबा आणि बोला',
    tapToSpeakSub: 'मेसेज तपासा, बिल वाचा, किंवा आठवण करा',
    listening: 'ऐकत आहे... (आता बोला)',
    readyToListen: 'ऐकण्यासाठी सज्ज',
    typeInstead: 'टाइप करा',
    callPerson: 'आपल्या व्यक्तीला फोन',
    callPersonSub: 'सुनीता (मुलगी)',
    themeToggleDark: '🌙 पिवळा/काळा',
    themeToggleLight: '☀️ हलका रंग',
    typeSheetTitle: 'संदेश टाइप करा किंवा पेस्ट करा',
    typePlaceholder: 'येथे बँकेचा किंवा संशयास्पद संदेश लिहा...',
    checkButton: 'तपासा',
    closeButton: 'बंद करा',
    trustedContactDefault: 'सुनीता (मुलगी)',
    offlineBadge: 'संपूर्ण खाजगी • किल्लीशिवाय कार्यरत',
  },
};

export function getStrings(lang: SupportedLanguage): UIStrings {
  return STRINGS[lang] || STRINGS.en;
}
