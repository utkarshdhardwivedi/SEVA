import { describe, it, expect } from 'vitest';
import { getAppInfo } from '@seva/shared';

describe('App baseline', () => {
  it('loads shared app info correctly', () => {
    const info = getAppInfo();
    expect(info.name).toBe('Seva');
    expect(info.supportedLanguages).toContain('en');
    expect(info.supportedLanguages).toContain('hi');
    expect(info.supportedLanguages).toContain('mr');
  });
});
