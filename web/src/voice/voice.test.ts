import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getLanguageCode, isSpeechRecognitionSupported, SevaVoiceRecognizer } from './speechRecognition.js';
import { isSpeechSynthesisSupported, speak, stopSpeaking } from './speechSynthesis.js';

describe('Voice Layer', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('maps languages to BCP-47 locale tags accurately', () => {
    expect(getLanguageCode('en')).toBe('en-IN');
    expect(getLanguageCode('hi')).toBe('hi-IN');
    expect(getLanguageCode('mr')).toBe('mr-IN');
  });

  it('detects capability cleanly', () => {
    expect(typeof isSpeechRecognitionSupported()).toBe('boolean');
    expect(typeof isSpeechSynthesisSupported()).toBe('boolean');
  });

  it('falls back safely when speech recognition is not supported', () => {
    const recognizer = new SevaVoiceRecognizer();
    const onError = vi.fn();
    const started = recognizer.start({
      lang: 'en',
      onFinal: vi.fn(),
      onError,
    });
    expect(started).toBe(false);
    expect(onError).toHaveBeenCalledWith('not_supported');
  });

  it('handles speak fallback safely in node test environment', () => {
    const onError = vi.fn();
    const result = speak('Hello', 'en', { onError });
    expect(result).toBe(false);
    expect(onError).toHaveBeenCalledWith('speech_synthesis_not_supported');
    expect(() => stopSpeaking()).not.toThrow();
  });
});
