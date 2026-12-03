import { parsePicks } from '../../core/params/partColors';
import type { Params } from '../../core/params/types';

/**
 * The filaments on the shelf. Every colour a clicker can come out in is one of
 * these, so whatever is designed here can actually be printed: the pickers
 * choose a filament, not an arbitrary hex.
 *
 * The hexes are for the preview only -- what the spool looks like on screen.
 */
export const FILAMENTS = {
  black: { label: 'Black', hex: '#1e1f22' },
  white: { label: 'White', hex: '#f3f2ee' },
  yellow: { label: 'Yellow', hex: '#f5c21b' },
  green: { label: 'Matte green', hex: '#7f9a72' },
  blue: { label: 'Matte blue', hex: '#5f7fa3' },
  beige: { label: 'Matte beige', hex: '#d8c6a5' },
  pink: { label: 'Pink', hex: '#f1a7c1' },
} as const;

export type Filament = keyof typeof FILAMENTS;

export const FILAMENT_OPTIONS = (Object.keys(FILAMENTS) as Filament[]).map((value) => ({
  value,
  label: FILAMENTS[value].label,
}));

interface Combo {
  readonly label: string;
  readonly body: Filament;
  readonly caps: Filament;
  readonly legends: Filament;
}

/**
 * Ready-made combinations, body / keycaps / legends. Every legend is picked to
 * stand out against its keycap -- never the same filament, never two pales.
 */
export const COMBOS: Readonly<Record<string, Combo>> = {
  latte: { label: 'Latte - beige, white keys, black letters', body: 'beige', caps: 'white', legends: 'black' },
  noir: { label: 'Noir - all black, white letters', body: 'black', caps: 'black', legends: 'white' },
  stealth: { label: 'Stealth - all black, yellow letters', body: 'black', caps: 'black', legends: 'yellow' },
  bumblebee: { label: 'Bumblebee - black, yellow keys, black letters', body: 'black', caps: 'yellow', legends: 'black' },
  lemon: { label: 'Lemon - white, yellow keys, black letters', body: 'white', caps: 'yellow', legends: 'black' },
  panda: { label: 'Panda - white, black keys, white letters', body: 'white', caps: 'black', legends: 'white' },
  snow: { label: 'Snow - all white, black letters', body: 'white', caps: 'white', legends: 'black' },
  sage: { label: 'Sage - beige, green keys, white letters', body: 'beige', caps: 'green', legends: 'white' },
  forest: { label: 'Forest - green, beige keys, green letters', body: 'green', caps: 'beige', legends: 'green' },
  ocean: { label: 'Ocean - blue, white keys, blue letters', body: 'blue', caps: 'white', legends: 'blue' },
  denim: { label: 'Denim - white, blue keys, white letters', body: 'white', caps: 'blue', legends: 'white' },
  sunny: { label: 'Sunny - blue, yellow keys, blue letters', body: 'blue', caps: 'yellow', legends: 'blue' },
  sakura: { label: 'Sakura - white, pink keys, white letters', body: 'white', caps: 'pink', legends: 'white' },
  bubblegum: { label: 'Bubblegum - pink, white keys, pink letters', body: 'pink', caps: 'white', legends: 'pink' },
  garden: { label: 'Garden - green, pink keys, white letters', body: 'green', caps: 'pink', legends: 'white' },
};

export const COMBO_OPTIONS = [
  ...Object.entries(COMBOS).map(([value, c]) => ({ value, label: c.label })),
  { value: 'custom', label: 'Mix your own' },
];

const hexOf = (f: unknown, fallback: Filament): string =>
  (FILAMENTS[f as Filament] ?? FILAMENTS[fallback]).hex;

/** What each part prints in, for these settings: a combination, or the user's own mix. */
export function clickerColours(p: Params): { body: string; caps: string; legends: string; domes: string } {
  const combo = COMBOS[String(p.colorCombo)];
  if (combo) {
    return {
      body: hexOf(combo.body, 'beige'),
      caps: hexOf(combo.caps, 'white'),
      legends: hexOf(combo.legends, 'black'),
      // Hidden under the keys: printed with whatever the keycaps are, so it
      // needs no spool of its own.
      domes: hexOf(combo.caps, 'white'),
    };
  }
  return {
    body: hexOf(p.bodyFilament, 'beige'),
    caps: hexOf(p.capFilament, 'white'),
    legends: hexOf(p.legendFilament, 'black'),
    domes: hexOf(p.domeFilament, 'white'),
  };
}

/** The filaments as swatches, for the parts panel's colour picker. */
export const FILAMENT_PALETTE = (Object.keys(FILAMENTS) as Filament[]).map((value) => ({
  value,
  label: FILAMENTS[value].label,
  hex: FILAMENTS[value].hex,
}));

/** The parts, each in its own filament where one was picked for it. */
export function withPartColors<T extends { readonly id: string; readonly color: string }>(parts: T[], p: Params): T[] {
  // A pick that is not one of the filaments (an old link, a hand-edited
  // one) is ignored rather than trusted as a colour.
  const picks = parsePicks(p.partColors);
  return parts.map((part) => {
    const f = picks[part.id];
    return f && f in FILAMENTS ? { ...part, color: FILAMENTS[f as Filament].hex } : part;
  });
}
