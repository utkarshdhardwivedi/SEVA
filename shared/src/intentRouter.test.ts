import { describe, it, expect } from 'vitest';
import { routeIntent } from './intentRouter.js';

describe('Intent Router', () => {
  describe('Call intent', () => {
    it('routes English call requests', () => {
      expect(routeIntent('Call my daughter', 'en').intent).toBe('call_person');
      expect(routeIntent('Phone Sunita please', 'en').intent).toBe('call_person');
    });

    it('routes Hindi & Marathi call requests', () => {
      expect(routeIntent('सुनीता को फोन लगाओ', 'hi').intent).toBe('call_person');
      expect(routeIntent('सुनीताला फोन करा', 'mr').intent).toBe('call_person');
    });

    it('routes Hinglish call requests', () => {
      expect(routeIntent('meri beti ko call karo', 'en').intent).toBe('call_person');
    });
  });

  describe('Reminder intent', () => {
    it('routes English reminder requests', () => {
      expect(routeIntent('Remind me to take BP medicine at 8 PM', 'en').intent).toBe('remind');
      expect(routeIntent('Set an alarm after dinner', 'en').intent).toBe('remind');
    });

    it('routes Hindi & Marathi reminder requests', () => {
      expect(routeIntent('मुझे रात के खाने के बाद दवा लेने की याद दिलाओ', 'hi').intent).toBe('remind');
      expect(routeIntent('जेवणानंतर गोळी घेण्याची आठवण करा', 'mr').intent).toBe('remind');
    });
  });

  describe('Document explainer intent', () => {
    it('routes electricity bill requests', () => {
      expect(routeIntent('Explain this electricity bill for me', 'en').intent).toBe('explain_doc');
      expect(routeIntent('यह बिजली का बिल कितना आया है', 'hi').intent).toBe('explain_doc');
      expect(routeIntent('वीज बिल किती आले आहे', 'mr').intent).toBe('explain_doc');
    });
  });

  describe('Scam check intent', () => {
    it('routes explicit scam questions', () => {
      expect(routeIntent('Check if this is a scam', 'en').intent).toBe('check_scam');
      expect(routeIntent('इस संदेश की जांच करो क्या यह धोखा है', 'hi').intent).toBe('check_scam');
    });

    it('routes pasted SMS messages with links or bank threats directly to check_scam', () => {
      const sms = 'Your bank account will be blocked today. Share your OTP at http://bit.ly/kyc';
      expect(routeIntent(sms, 'en').intent).toBe('check_scam');
    });
  });

  describe('Unknown intent & re-prompts', () => {
    it('returns kind multilingual re-prompt on unclear input', () => {
      const resHi = routeIntent('कुछ अजीब', 'hi');
      expect(resHi.intent).toBe('unknown');
      expect(resHi.kindReprompt).toContain('माफ़ कीजिए');

      const resEn = routeIntent('random blurbs', 'en');
      expect(resEn.intent).toBe('unknown');
      expect(resEn.kindReprompt).toContain('catch that');
    });
  });
});
