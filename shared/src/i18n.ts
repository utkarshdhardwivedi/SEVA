import type { SupportedLanguage, ScamVerdictLevel } from './types.js';

export interface UIStrings {
  appName: string;
  tagline: string;
  tapToSpeak: string;
  tapToSpeakSub: string;
  listening: string;
  listeningHint: string;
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

  // Navigation & tabs
  navHome: string;
  navCheck: string;
  navExplain: string;
  navRemind: string;
  tryDemo: string;

  // Common voice & confirm controls
  sayAgain: string;
  stopListening: string;
  confirmYes: string;
  confirmNo: string;
  confirmPrompt: string;

  // Scam Engine verdicts
  verdictSafeTitle: string;
  verdictSafeSpoken: string;
  verdictCautionTitle: string;
  verdictCautionSpoken: string;
  verdictScamTitle: string;
  verdictScamSpoken: string;
  whyHighlighted: string;
  recommendation: string;

  // Pause Screen
  pauseScreenTitle: string;
  pauseScreenWarning: string;
  pauseCountdownLabel: string;
  callTrustedButton: string;
  goBackButton: string;
  simulatedAlertSent: string;

  // Document Explainer
  docTitle: string;
  sampleDocsTitle: string;
  docTypeElectricity: string;
  docTypeBank: string;
  docTypeMedicine: string;
  medicineWarningFixed: string;
  docAmountDue: string;
  docDueDate: string;
  docActionRequired: string;

  // Reminders
  reminderTitle: string;
  reminderPrompt: string;
  reminderSaved: string;
  reminderDueNow: string;
  reminderDone: string;
  reminderSnooze: string;
  demoFastForward: string;
  noReminders: string;

  // Fallbacks & accessibility
  micDeniedTitle: string;
  micDeniedDesc: string;
  offlineNotice: string;
}

export const STRINGS: Record<SupportedLanguage, UIStrings> = {
  en: {
    appName: 'SEVA',
    tagline: 'Senior Elderly Voice Assistant',
    tapToSpeak: 'Tap and Speak',
    tapToSpeakSub: 'Check scam, read bill, or remind',
    listening: 'Listening... (Speak now)',
    listeningHint: 'Tell me your message, document, or reminder...',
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

    navHome: 'Home',
    navCheck: 'Check Scam',
    navExplain: 'Explain Bill',
    navRemind: 'Reminders',
    tryDemo: 'Try a Demo',

    sayAgain: 'Say again',
    stopListening: 'Stop',
    confirmYes: 'Yes, proceed',
    confirmNo: 'No, cancel',
    confirmPrompt: 'Did I get that right?',

    verdictSafeTitle: 'Looks safe',
    verdictSafeSpoken: 'This message looks genuine, but always be careful and never share your PIN or OTP.',
    verdictCautionTitle: 'Be careful',
    verdictCautionSpoken: 'Please be cautious. There are signs in this message that need careful verification.',
    verdictScamTitle: 'Likely a scam',
    verdictScamSpoken: 'Stop! This message is very likely a scam. Do not send any money, OTP, or click links.',
    whyHighlighted: 'Why we flagged this:',
    recommendation: 'What you should do:',

    pauseScreenTitle: 'PAUSE AND CHECK',
    pauseScreenWarning: 'Do not hurry! Nobody can arrest you on a video call or cut your electricity immediately.',
    pauseCountdownLabel: 'Take a calm breath for {seconds} seconds',
    callTrustedButton: 'Call Sunita (Daughter) now',
    goBackButton: 'Go back safely',
    simulatedAlertSent: 'Family notification sent to Sunita',

    docTitle: 'Read and Explain Document',
    sampleDocsTitle: 'Try a Sample Document:',
    docTypeElectricity: 'Electricity Bill',
    docTypeBank: 'Bank Official Letter',
    docTypeMedicine: 'Prescription Medicine Label',
    medicineWarningFixed: 'Always take medicines exactly as advised by your doctor or pharmacist.',
    docAmountDue: 'Total Amount',
    docDueDate: 'Last Date / Due Date',
    docActionRequired: 'Recommended Action',

    reminderTitle: 'Remind and Reach',
    reminderPrompt: 'What should I remind you about and when?',
    reminderSaved: 'Reminder saved safely!',
    reminderDueNow: 'REMINDER TIME!',
    reminderDone: 'Done',
    reminderSnooze: 'Remind in 10 min',
    demoFastForward: 'Fast-Forward Demo (Trigger now)',
    noReminders: 'No active reminders today.',

    micDeniedTitle: 'Microphone Not Available',
    micDeniedDesc: 'You can easily type or tap any sample button below.',
    offlineNotice: 'Working completely offline. Your messages never leave this device.',
  },
  hi: {
    appName: 'सेवा',
    tagline: 'वरिष्ठ नागरिक आवाज़ साथी',
    tapToSpeak: 'दबाएँ और बोलें',
    tapToSpeakSub: 'संदेश की जांच, बिल समझना, या याद दिलाना',
    listening: 'सुन रहे हैं... (अब बोलिए)',
    listeningHint: 'अपना संदेश, बिल या दवा की बात बताइए...',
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

    navHome: 'मुख्य',
    navCheck: 'धोखाधड़ी जांच',
    navExplain: 'बिल समझें',
    navRemind: 'याद दिलाना',
    tryDemo: 'नमूना आज़माएँ',

    sayAgain: 'फिर से बोलें',
    stopListening: 'रोकें',
    confirmYes: 'हाँ, ठीक है',
    confirmNo: 'नहीं, रद्द करें',
    confirmPrompt: 'क्या मैंने सही समझा?',

    verdictSafeTitle: 'सुरक्षित लगता है',
    verdictSafeSpoken: 'यह संदेश सुरक्षित लगता है, लेकिन कभी भी अपना गुप्त पिन या ओटीपी किसी को न दें।',
    verdictCautionTitle: 'सावधान रहें',
    verdictCautionSpoken: 'कृपया सावधानी बरतें। इस संदेश में कुछ बातें संदिग्ध लग रही हैं।',
    verdictScamTitle: 'धोखाधड़ी की पूरी संभावना',
    verdictScamSpoken: 'रुकिए! यह संदेश धोखाधड़ी होने की पूरी संभावना है। कोई पैसा या ओटीपी न भेजें।',
    whyHighlighted: 'हमने यह क्यों चिन्हित किया:',
    recommendation: 'आपको क्या करना चाहिए:',

    pauseScreenTitle: 'रुकिए और जांचिए',
    pauseScreenWarning: 'जल्दबाजी न करें! कोई भी आपको वीडियो कॉल पर गिरफ्तार नहीं कर सकता और न ही तुरंत बिजली काट सकता है।',
    pauseCountdownLabel: 'शांत होकर {seconds} सेकंड सांस लें',
    callTrustedButton: 'सुनीता (बेटी) को अभी फोन करें',
    goBackButton: 'सुरक्षित वापस जाएँ',
    simulatedAlertSent: 'सुनीता को सुरक्षा संदेश भेज दिया गया है',

    docTitle: 'दस्तावेज़ पढ़ें और समझें',
    sampleDocsTitle: 'नमूना दस्तावेज़ चुनें:',
    docTypeElectricity: 'बिजली का बिल',
    docTypeBank: 'बैंक का आधिकारिक पत्र',
    docTypeMedicine: 'दवा का पर्चा / लेबल',
    medicineWarningFixed: 'दवा हमेशा डॉक्टर या फार्मासिस्ट की सलाह के अनुसार ही लें।',
    docAmountDue: 'कुल देय राशि',
    docDueDate: 'अंतिम तिथि',
    docActionRequired: 'आवश्यक कदम',

    reminderTitle: 'याद दिलाना और संपर्क',
    reminderPrompt: 'मुझे आपको क्या और कब याद दिलाना है?',
    reminderSaved: 'याद दिलाने का समय सुरक्षित कर लिया गया!',
    reminderDueNow: 'याद दिलाने का समय हो गया!',
    reminderDone: 'हो गया',
    reminderSnooze: '10 मिनट बाद याद दिलाएँ',
    demoFastForward: 'डेमो: अभी घंटी बजाएँ',
    noReminders: 'आज के लिए कोई रिमाइंडर नहीं है।',

    micDeniedTitle: 'माइक उपलब्ध नहीं है',
    micDeniedDesc: 'आप नीचे दिए बटन दबाकर या लिखकर आसानी से पूछ सकते हैं।',
    offlineNotice: 'पूर्णतः ऑफलाइन काम कर रहा है। आपका डेटा आपके फोन में ही रहता है।',
  },
  mr: {
    appName: 'सेवा',
    tagline: 'ज्येष्ठ नागरिक आवाज मदतनीस',
    tapToSpeak: 'दाबा आणि बोला',
    tapToSpeakSub: 'मेसेज तपासा, बिल वाचा, किंवा आठवण करा',
    listening: 'ऐकत आहे... (आता बोला)',
    listeningHint: 'तुमचा संदेश किंवा आठवण सांगा...',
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

    navHome: 'मुख्य',
    navCheck: 'तपासणी',
    navExplain: 'बिल समजावून घ्या',
    navRemind: 'आठवण करा',
    tryDemo: 'डेमो पहा',

    sayAgain: 'पुन्हा सांगा',
    stopListening: 'थांबवा',
    confirmYes: 'होय, बरोबर',
    confirmNo: 'नाही, रद्द करा',
    confirmPrompt: 'मी बरोबर ऐकले का?',

    verdictSafeTitle: 'सुरक्षित दिसते',
    verdictSafeSpoken: 'हा संदेश सुरक्षित वाटतो, पण कधीही आपला पिन किंवा ओटीपी कोणालाही सांगू नका.',
    verdictCautionTitle: 'काळजी घ्या',
    verdictCautionSpoken: 'कृपया सावधगिरी बाळगा. या संदेशात काही संशयास्पद बाबी आहेत.',
    verdictScamTitle: 'फसवणूक असण्याची शक्यता',
    verdictScamSpoken: 'थांबा! ही फसवणूक असण्याची दाट शक्यता आहे. पैसे किंवा ओटीपी पाठवू नका.',
    whyHighlighted: 'आम्ही हे का नोंदवले:',
    recommendation: 'तुम्ही काय करावे:',

    pauseScreenTitle: 'थांबा आणि तपासा',
    pauseScreenWarning: 'घाई करू नका! कोणीही व्हिडिओ कॉलवर अटक करू शकत नाही किंवा लगेच वीज कापू शकत नाही.',
    pauseCountdownLabel: 'शांतपणे {seconds} सेकंद श्वास घ्या',
    callTrustedButton: 'सुनीता (मुलगी) ला आत्ताच फोन करा',
    goBackButton: 'सुरक्षित मागे जा',
    simulatedAlertSent: 'सुनीता यांना सतर्कतेचा संदेश पाठवला आहे',

    docTitle: 'कागदपत्र वाचा आणि समजा',
    sampleDocsTitle: 'नमुना कागदपत्र निवडा:',
    docTypeElectricity: 'वीज बिल',
    docTypeBank: 'बँकेचे पत्र',
    docTypeMedicine: 'औषधाचे लेबल',
    medicineWarningFixed: 'औषध नेहमी डॉक्टर किंवा फार्मासिस्टच्या सल्ल्यानेच घ्या.',
    docAmountDue: 'एकूण रक्कम',
    docDueDate: 'शेवटची तारीख',
    docActionRequired: 'पुढील कृती',

    reminderTitle: 'आठवण आणि संपर्क',
    reminderPrompt: 'मी तुम्हाला काय आणि कधी आठवण करू?',
    reminderSaved: 'आठवण नोंदवून ठेवली आहे!',
    reminderDueNow: 'आठवणीची वेळ झाली आहे!',
    reminderDone: 'झाले',
    reminderSnooze: '१० मिनिटांनी आठवण करा',
    demoFastForward: 'डेमो: आत्ताच वाजवा',
    noReminders: 'आज कोणतीही आठवण नाही.',

    micDeniedTitle: 'माइक उपलब्ध नाही',
    micDeniedDesc: 'तुम्ही खालील बटणे दाबून किंवा टाइप करून माहिती घेऊ शकता.',
    offlineNotice: 'पूर्णपणे ऑफलाइन काम करत आहे. तुमची माहिती सुरक्षित आहे.',
  },
};

export function getStrings(lang: SupportedLanguage): UIStrings {
  return STRINGS[lang] || STRINGS.en;
}

export function formatVerdict(level: ScamVerdictLevel, lang: SupportedLanguage): { title: string; spoken: string } {
  const s = getStrings(lang);
  switch (level) {
    case 'safe':
      return { title: s.verdictSafeTitle, spoken: s.verdictSafeSpoken };
    case 'caution':
      return { title: s.verdictCautionTitle, spoken: s.verdictCautionSpoken };
    case 'scam':
      return { title: s.verdictScamTitle, spoken: s.verdictScamSpoken };
  }
}
