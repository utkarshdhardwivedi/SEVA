export * from './types.js';
export * from './i18n.js';
export * from './intentRouter.js';
export * from './signals.js';
export * from './urlAnalyser.js';
export * from './scamEngine.js';

import type { AppInfo } from './types.js';

export const APP_INFO: AppInfo = {
  name: 'Seva',
  tagline: 'Senior Elderly Voice Assistant',
  version: '0.1.0',
  supportedLanguages: ['en', 'hi', 'mr'],
};

export function getAppInfo(): AppInfo {
  return APP_INFO;
}
