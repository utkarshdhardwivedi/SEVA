export type SupportedLanguage = 'en' | 'hi' | 'mr';

export type ThemeMode = 'dark' | 'light';

export type ScreenMode = 'home' | 'check' | 'explain' | 'remind' | 'contacts' | 'pause';

export type ScamVerdictLevel = 'safe' | 'caution' | 'scam';

export interface AppInfo {
  name: string;
  tagline: string;
  version: string;
  supportedLanguages: SupportedLanguage[];
}
