import { isModern } from './help.ts';

/**
 * How the party on foot is drawn: 'grid' is the 2x2 of members (U3 2026, overworld), 'leader' the first living member
 * alone (Remastered, overworld, as the Ultima V port shows its Avatar), 'line' the leader with the others following in
 * a line (the modern sets in towns and castles, Nintendo everywhere), 'symbol' the Apple II's single figure.
 */
export type PartyStyle = 'grid' | 'leader' | 'line' | 'symbol';

/** The style for a tile set here. With Party in line (Visuals) off, the leader alone wherever the line would walk. */
export function partyStyle(tileSet: string, inTownOrCastle: boolean, partyLine: boolean): PartyStyle {
  const line = partyLine ? 'line' : 'leader';
  if (tileSet === 'Nintendo') return line;
  if (!isModern(tileSet)) return 'symbol';
  if (inTownOrCastle) return line;
  return tileSet === 'Remastered' ? 'leader' : 'grid';
}
