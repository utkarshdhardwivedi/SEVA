/**
 * Vibration helper for tactile feedback on elder touch actions.
 * Safe fallback on desktop browsers or environments where navigator.vibrate is unsupported.
 */
export function vibrateClick(): void {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(40);
    } catch {
      // Ignore vibration error on unsupported hardware
    }
  }
}

export function vibrateAlert(): void {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate([100, 50, 100]);
    } catch {
      // Ignore vibration error on unsupported hardware
    }
  }
}
