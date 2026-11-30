import { describe, it, expect } from 'vitest';
import { getAppInfo, APP_INFO } from './index.js';

describe('shared module', () => {
  it('returns valid app info', () => {
    const info = getAppInfo();
    expect(info.name).toBe('Seva');
    expect(info.supportedLanguages).toEqual(['en', 'hi', 'mr']);
    expect(info).toEqual(APP_INFO);
  });
});
