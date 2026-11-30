import type { SupportedLanguage } from '@seva/shared';

// Type declaration for Web Speech API
interface SpeechRecognitionEventLike extends Event {
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      length: number;
      [index: number]: {
        transcript: string;
        confidence: number;
      };
    };
  };
  resultIndex: number;
}

interface SpeechRecognitionErrorEventLike extends Event {
  error: string;
  message?: string;
}

interface SpeechRecognitionLike extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
}

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window;
}

export function getLanguageCode(lang: SupportedLanguage): string {
  switch (lang) {
    case 'hi':
      return 'hi-IN';
    case 'mr':
      return 'mr-IN';
    case 'en':
    default:
      return 'en-IN';
  }
}

export interface VoiceListenerOptions {
  lang: SupportedLanguage;
  onInterim?: (transcript: string) => void;
  onFinal: (transcript: string) => void;
  onError?: (error: string) => void;
  onEnd?: () => void;
}

export class SevaVoiceRecognizer {
  private recognition: SpeechRecognitionLike | null = null;
  private silenceTimer: ReturnType<typeof setTimeout> | null = null;
  private isListening = false;

  constructor() {
    if (typeof window !== 'undefined') {
      const WinWithSpeech = window as unknown as {
        SpeechRecognition?: new () => SpeechRecognitionLike;
        webkitSpeechRecognition?: new () => SpeechRecognitionLike;
      };
      const SpeechClass = WinWithSpeech.SpeechRecognition || WinWithSpeech.webkitSpeechRecognition;
      if (SpeechClass) {
        this.recognition = new SpeechClass();
      }
    }
  }

  public start(options: VoiceListenerOptions): boolean {
    if (!this.recognition) {
      if (options.onError) {
        options.onError('not_supported');
      }
      return false;
    }

    try {
      this.stop();
      this.recognition.continuous = false;
      this.recognition.interimResults = true;
      this.recognition.lang = getLanguageCode(options.lang);

      let accumulated = '';

      this.recognition.onresult = (event: SpeechRecognitionEventLike) => {
        this.resetSilenceTimer();

        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const item = event.results[i];
          if (item[0]) {
            if (item.isFinal) {
              accumulated += item[0].transcript + ' ';
            } else {
              interim += item[0].transcript;
            }
          }
        }

        const currentText = (accumulated + ' ' + interim).trim();
        if (options.onInterim && currentText) {
          options.onInterim(currentText);
        }
      };

      this.recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
        this.clearSilenceTimer();
        this.isListening = false;
        if (options.onError) {
          options.onError(event.error);
        }
      };

      this.recognition.onend = () => {
        this.clearSilenceTimer();
        this.isListening = false;
        const finalText = accumulated.trim();
        if (finalText) {
          options.onFinal(finalText);
        }
        if (options.onEnd) {
          options.onEnd();
        }
      };

      this.recognition.start();
      this.isListening = true;
      this.resetSilenceTimer();
      return true;
    } catch (err) {
      this.isListening = false;
      if (options.onError) {
        options.onError(String(err));
      }
      return false;
    }
  }

  public stop(): void {
    this.clearSilenceTimer();
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch {
        // Ignore errors on stopping
      }
    }
    this.isListening = false;
  }

  public active(): boolean {
    return this.isListening;
  }

  private resetSilenceTimer(): void {
    this.clearSilenceTimer();
    // 5-second patient silence timeout for older adults
    this.silenceTimer = setTimeout(() => {
      this.stop();
    }, 5000);
  }

  private clearSilenceTimer(): void {
    if (this.silenceTimer) {
      clearTimeout(this.silenceTimer);
      this.silenceTimer = null;
    }
  }
}
