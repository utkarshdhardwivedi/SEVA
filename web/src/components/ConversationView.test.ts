import { describe, it, expect } from 'vitest';
import type { ConversationTurn } from './ConversationView.js';

describe('ConversationView Turn Model', () => {
  it('constructs a conversation turn with confirm callback properly', () => {
    let confirmed = false;
    const turn: ConversationTurn = {
      id: 'turn-1',
      userText: 'Take BP medicine at 8 PM',
      sevaReply: 'I will remind you to take your BP tablet at 8:00 PM.',
      isConfirmationNeeded: true,
      onConfirm: () => {
        confirmed = true;
      },
    };

    expect(turn.id).toBe('turn-1');
    expect(turn.isConfirmationNeeded).toBe(true);
    turn.onConfirm?.();
    expect(confirmed).toBe(true);
  });
});
