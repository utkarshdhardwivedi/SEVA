import { describe, it, expect, vi } from 'vitest';
import { vibrateClick, vibrateAlert } from './vibrate.js';

describe('vibrate helper', () => {
  it('calls navigator.vibrate when available', () => {
    const vibrateMock = vi.fn();
    vi.stubGlobal('navigator', { vibrate: vibrateMock });

    vibrateClick();
    expect(vibrateMock).toHaveBeenCalledWith(40);

    vibrateAlert();
    expect(vibrateMock).toHaveBeenCalledWith([100, 50, 100]);

    vi.unstubAllGlobals();
  });

  it('runs safely without crashing when vibrate is undefined', () => {
    vi.stubGlobal('navigator', {});
    expect(() => vibrateClick()).not.toThrow();
    expect(() => vibrateAlert()).not.toThrow();
    vi.unstubAllGlobals();
  });
});
