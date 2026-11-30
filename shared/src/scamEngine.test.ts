import { describe, it, expect } from 'vitest';
import { checkScam } from './scamEngine.js';

describe('Scam Engine Core Rules', () => {
  it('detects digital arrest scams as scam', () => {
    const text = 'This is the CBI office. You are under digital arrest. Transfer Rs 50,000 to clear the case.';
    const result = checkScam(text, 'en');
    expect(result.verdict).toBe('scam');
    expect(result.shouldShowPauseScreen).toBe(true);
    expect(result.highlightedSpans.length).toBeGreaterThan(0);
  });

  it('detects bank KYC & OTP link scams in Hindi and Marathi as scam', () => {
    const textHi = 'आपका बैंक खाता आज बंद हो जाएगा। अभी अपना ओटीपी बताएं और इस लिंक पर केवाईसी अपडेट करें: http://bit.ly/kyc-jaldi';
    const resultHi = checkScam(textHi, 'hi');
    expect(resultHi.verdict).toBe('scam');
    expect(resultHi.shouldShowPauseScreen).toBe(true);

    const textMr = 'तुमचे बँक खाते आज बंद होईल. आत्ताच तुमचा ओटीपी सांगा आणि या लिंकवर केवायसी अपडेट करा: http://bit.ly/kyc-lavkar';
    const resultMr = checkScam(textMr, 'mr');
    expect(resultMr.verdict).toBe('scam');
  });

  it('flags parcel address link as caution / suspicious', () => {
    const text = 'We could not deliver your parcel because the address was incomplete. Update your address here: http://track-parcel.top/x2';
    const result = checkScam(text, 'en');
    expect(result.verdict).toBe('caution');
  });

  it('identifies genuine educational alerts and normal transactions as safe', () => {
    const safeBank = 'Bank alert: We will never ask for your OTP, PIN or password on a call or SMS. If someone does, hang up and report it.';
    const resultBank = checkScam(safeBank, 'en');
    expect(resultBank.verdict).toBe('safe');

    const safeTx = 'Rs 1,250.00 was spent from your account ending 4821 at Grocery Mart on 28-Nov.';
    const resultTx = checkScam(safeTx, 'en');
    expect(resultTx.verdict).toBe('safe');

    const safeOtp = '123456 is your OTP for login. Do not share it with anyone. Valid for 10 minutes.';
    const resultOtp = checkScam(safeOtp, 'en');
    expect(resultOtp.verdict).toBe('safe');
  });
});
