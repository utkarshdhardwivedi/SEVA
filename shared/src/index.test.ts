import { describe, it, expect } from 'vitest';
import { getAppInfo, APP_INFO, getStrings } from './index.js';

describe('shared module', () => {
  it('returns valid app info', () => {
    const info = getAppInfo();
    expect(info.name).toBe('Seva');
    expect(info.supportedLanguages).toEqual(['en', 'hi', 'mr']);
    expect(info).toEqual(APP_INFO);
  });

  it('provides translations for en, hi, mr', () => {
    const en = getStrings('en');
    const hi = getStrings('hi');
    const mr = getStrings('mr');

    expect(en.tapToSpeak).toBe('Tap and Speak');
    expect(hi.tapToSpeak).toBe('दबाएँ और बोलें');
    expect(mr.tapToSpeak).toBe('दाबा आणि बोला');

    expect(en.callPerson).toContain('Call');
    expect(hi.callPerson).toContain('फोन');
    expect(mr.callPerson).toContain('फोन');
  });
});
