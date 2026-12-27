import { describe, it, expect } from 'vitest';
import { partyStyle } from '../src/ui/partyStyle.ts';

describe('how the party on foot is drawn', () => {
  it('shows the leader alone in towns with Party in line off', () => {
    for (const set of ['Remastered', 'Standard', 'Nintendo']) expect(partyStyle(set, true, false)).toBe('leader');
    expect(partyStyle('Nintendo', false, false)).toBe('leader');
  });

  it('shows the line where it always walked with Party in line on', () => {
    for (const set of ['Remastered', 'Standard', 'Nintendo']) expect(partyStyle(set, true, true)).toBe('line');
    expect(partyStyle('Nintendo', false, true)).toBe('line');
  });

  it('leaves the overworld and the older sets as they were', () => {
    for (const on of [false, true]) {
      expect(partyStyle('Remastered', false, on)).toBe('leader');
      expect(partyStyle('Standard', false, on)).toBe('grid');
      expect(partyStyle('Apple II Color', true, on)).toBe('symbol');
    }
  });
});
