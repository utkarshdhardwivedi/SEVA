import { describe, it, expect } from 'vitest';
import { getAppInfo, APP_INFO, getStrings, formatVerdict, type SupportedLanguage } from './index.js';

describe('shared module i18n', () => {
  it('returns valid app info', () => {
    const info = getAppInfo();
    expect(info.name).toBe('Seva');
    expect(info.supportedLanguages).toEqual(['en', 'hi', 'mr']);
    expect(info).toEqual(APP_INFO);
  });

  it('provides complete translations for en, hi, mr', () => {
    const langs: SupportedLanguage[] = ['en', 'hi', 'mr'];
    for (const lang of langs) {
      const s = getStrings(lang);
      expect(s.appName).toBeTruthy();
      expect(s.tapToSpeak).toBeTruthy();
      expect(s.pauseScreenTitle).toBeTruthy();
      expect(s.verdictScamTitle).toBeTruthy();
      expect(s.docTypeMedicine).toBeTruthy();
      expect(s.medicineWarningFixed).toBeTruthy();
    }
  });

  it('formats verdicts correctly across languages', () => {
    const enScam = formatVerdict('scam', 'en');
    expect(enScam.title).toBe('Likely a scam');
    expect(enScam.spoken.toLowerCase()).toContain('likely a scam');

    const hiScam = formatVerdict('scam', 'hi');
    expect(hiScam.title).toContain('धोखाधड़ी');

    const mrSafe = formatVerdict('safe', 'mr');
    expect(mrSafe.title).toBe('सुरक्षित दिसते');
  });
});
