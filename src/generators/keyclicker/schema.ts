import { bool, choice, font, num, text } from '../../core/params/dsl';
import type { ParamGroup, ParamSpec } from '../../core/params/types';
import { COMBO_OPTIONS, FILAMENT_OPTIONS } from './colors';
import { SIZE_SCALE, SIZE_SCALED } from './geometry';

export const keyClickerGroups: readonly ParamGroup[] = [
  { id: 'keys', label: 'Keys & legends', tab: 'Keys' },
  { id: 'switch', label: 'Switches', tab: 'Keys' },
  { id: 'cap', label: 'Keycaps', tab: 'Shape' },
  { id: 'body', label: 'Body', tab: 'Shape' },
  { id: 'look', label: 'Colours', tab: 'Output' },
  { id: 'tol', label: 'Tolerances', tab: 'Output', collapsed: true },
  { id: 'printer', label: 'Printer', tab: 'Output', collapsed: true },
];

const isTray = (v: Record<string, unknown>) => v.baseStyle !== 'cells';
const isCells = (v: Record<string, unknown>) => v.baseStyle === 'cells';
const isPrinted = (v: Record<string, unknown>) => v.switchType === 'printed';
/** Each part's filament picked by hand rather than from a combination. */
const isCustomColour = (v: Record<string, unknown>) => v.colorCombo === 'custom';
const isMx = (v: Record<string, unknown>) => (v.switchType ?? 'mx') === 'mx';

const baseParams: readonly ParamSpec[] = [
  // ------------------------------------------------------------------- keys
  text('text', 'Letters', {
    group: 'keys',
    default: 'KONG',
    maxLength: 12,
    placeholder: 'One key per character',
    help: 'One key per character, up to twelve. Spaces are ignored.',
    debounceMs: 250,
  }),
  font('legendFont', 'Legend font', { group: 'keys', default: 'nunito-extrabold', debounceMs: 250 }),
  num('legendSize', 'Legend size', {
    group: 'keys',
    unit: 'mm',
    min: 2,
    max: 14,
    step: 0.5,
    default: 9.5,
    help: 'Cap height. Legends are small, so this is where a thin font gives up first.',
  }),
  num('legendDepth', 'Legend depth', {
    group: 'keys',
    unit: 'mm',
    min: 0.2,
    max: 1.5,
    step: 0.1,
    default: 0.6,
    help: 'How far the letter stands proud, or how deep it is cut in.',
  }),
  choice('legendStyle', 'Legend', {
    group: 'keys',
    default: 'separate',
    options: [
      { value: 'separate', label: 'Separate letters (press in)' },
      { value: 'raised', label: 'Raised' },
      { value: 'inlay', label: 'Two-colour inlay' },
      { value: 'engraved', label: 'Engraved only' },
      { value: 'none', label: 'Blank keys' },
    ],
    help: 'Separate letters print flat on their own, in any colour, and press into a recess in the cap - no filament swap; the cap prints top up, with supports under it. Raised letters are built onto the cap, printed legend-up with supports. The inlay prints upside down with none: swap filament at the right layer and the letters come out in a second colour.',
  }),

  // --------------------------------------------------------------- switches
  choice('switchType', 'Switch', {
    group: 'switch',
    default: 'mx',
    options: [
      { value: 'mx', label: 'Cherry MX or clone' },
      { value: 'choc', label: 'Kailh Choc v1 (low profile)' },
      { value: 'printed', label: 'Printed snap dome (no hardware)' },
    ],
    help: 'A real switch is what makes it click properly. The printed dome needs no parts but is a softer tick.',
  }),
  num('travel', 'Key travel', {
    group: 'switch',
    unit: 'mm',
    min: 0.6,
    max: 4,
    step: 0.1,
    default: 1.6,
    visibleIf: isPrinted,
  }),
  num('domeDiameter', 'Dome diameter', {
    group: 'switch',
    unit: 'mm',
    min: 5,
    max: 16,
    step: 0.5,
    default: 9,
    visibleIf: isPrinted,
  }),
  num('domeHeight', 'Dome height', {
    group: 'switch',
    unit: 'mm',
    min: 0.6,
    max: 3,
    step: 0.1,
    default: 1.4,
    visibleIf: isPrinted,
    help: 'Against the dome wall thickness, this is what decides whether it snaps or just squashes.',
  }),
  num('stemDiameter', 'Stem diameter', {
    group: 'switch',
    unit: 'mm',
    min: 4.6,
    max: 7.5,
    step: 0.05,
    // 6.4, not the 5.57 of a moulded cap: printed, 5.57 leaves only ~0.7 mm
    // of wall past the ends of the cross, and that is where it splits.
    default: 6.4,
    visibleIf: isMx,
    help: 'The round boss on the underside of the keycap that the cross socket is cut into. 6.4 leaves about 1.1 mm of wall past the cross; a moulded MX cap is 5.57. Thicker is stronger, but it has to stay clear of the switch housing - drop it back toward 5.57 if a key catches at the bottom of its press.',
  }),
  num('crossArm', 'Cross arm length', {
    group: 'switch',
    unit: 'mm',
    min: 3.4,
    max: 4.6,
    step: 0.01,
    default: 4.0,
    visibleIf: isMx,
    help: 'End to end across the + socket, before clearance. A switch stem measures 4.0 mm.',
  }),
  num('crossSlot', 'Cross slot width', {
    group: 'switch',
    unit: 'mm',
    min: 0.8,
    max: 1.6,
    step: 0.01,
    default: 1.17,
    visibleIf: isMx,
    help: 'Width of each arm of the + socket, before clearance. A switch stem measures 1.17 mm.',
  }),

  // ---------------------------------------------------------------- keycaps
  choice('size', 'Size', {
    group: 'cap',
    default: 'regular',
    options: [
      { value: 'regular', label: 'Regular' },
      { value: 'big', label: 'Big - everything 1.5x, same switches' },
    ],
    help: 'Big scales the keycaps, letters, spacing and body up by half again, and the sizes below change to match. The switches, their sockets, the travel and every fit stay exactly as they are, so it takes the same keyboard switches.',
  }),
  num('keyPitch', 'Key pitch', {
    group: 'cap',
    unit: 'mm',
    min: 14,
    max: 24,
    step: 0.05,
    default: 19.05,
    visibleIf: isTray,
    help: 'Centre to centre. 19.05 is standard keyboard spacing.',
  }),
  num('keySize', 'Keycap size', {
    group: 'cap',
    unit: 'mm',
    min: 10,
    max: 22,
    step: 0.1,
    default: 17.4,
  }),
  num('capHeight', 'Keycap height', {
    group: 'cap',
    unit: 'mm',
    min: 3,
    max: 14,
    step: 0.5,
    default: 7,
  }),
  num('capTaper', 'Side taper', {
    group: 'cap',
    unit: 'deg',
    min: 0,
    max: 20,
    step: 1,
    default: 6,
  }),
  num('capCorner', 'Corner radius', {
    group: 'cap',
    unit: 'mm',
    min: 0,
    max: 5,
    step: 0.1,
    default: 1.6,
  }),
  num('topCurve', 'Top surface', {
    group: 'cap',
    unit: 'mm',
    min: -3,
    max: 3,
    step: 0.1,
    default: 0,
    help: 'Below zero scoops the top down for a fingertip (dished), zero is flat, above zero rounds it up like a button (domed). The number is how far the middle sits from the edges. Raised letters follow the curve.',
  }),
  num('capRound', 'Top edge rounding', {
    group: 'cap',
    unit: 'mm',
    min: 0,
    max: 10,
    step: 0.1,
    default: 0,
    help: 'Rounds over the edge where the top meets the sides. All the way up, the whole top rounds into a ball - it stops at half the top face, or at the cap height if that comes first. Legends follow the curve.',
  }),

  // ------------------------------------------------------------------- body
  choice('baseStyle', 'Base', {
    group: 'body',
    default: 'tray',
    options: [
      { value: 'tray', label: 'Tray - keys sunk in one long pocket' },
      { value: 'cells', label: 'Cells - a rounded housing per key' },
    ],
    help: 'Both print as one body. Cells space the keys by their housings, so the key pitch is set for you.',
  }),
  num('keyDepth', 'Keys sunk by', {
    group: 'body',
    unit: 'mm',
    min: 0,
    max: 8,
    step: 0.5,
    default: 2,
    help: 'How much of each keycap the rim hides at rest. Too deep and a pressed key disappears below the rim.',
  }),
  num('keyGap', 'Gap around keys', {
    group: 'body',
    unit: 'mm',
    min: 0.3,
    max: 2,
    step: 0.1,
    default: 0.8,
    help: 'Between each keycap and the pocket wall. Under half a millimetre and a cap that prints slightly wide will rub.',
  }),
  num('cellCorner', 'Cell corner radius', {
    group: 'body',
    unit: 'mm',
    min: 0,
    max: 10,
    step: 0.5,
    default: 4,
    visibleIf: isCells,
    help: 'Rounder corners pinch in deeper between the cells.',
  }),
  num('cellRound', 'Cell top rounding', {
    group: 'body',
    unit: 'mm',
    min: 0,
    max: 6,
    step: 0.1,
    default: 0,
    visibleIf: isCells,
    help: 'Rounds over the top edge of each housing instead of the small chamfer. It cannot round past the wall around the key, so it stops just short of the wall thickness - thicken the wall to round further.',
  }),
  num('wall', 'Wall thickness', {
    group: 'body',
    unit: 'mm',
    min: 1,
    max: 5,
    step: 0.1,
    default: 2,
  }),
  num('floor', 'Floor thickness', {
    group: 'body',
    unit: 'mm',
    min: 1.6,
    max: 8,
    step: 0.1,
    default: 3,
    help: 'The bottom of the body, under the switches. It takes every press, and the keyring pulls on it.',
  }),
  num('endWall', 'End wall', {
    group: 'body',
    unit: 'mm',
    min: 1,
    max: 12,
    step: 0.5,
    default: 3,
    visibleIf: isTray,
  }),
  num('baseCorner', 'Body corner radius', {
    group: 'body',
    unit: 'mm',
    min: 0,
    max: 10,
    step: 0.5,
    default: 3,
    visibleIf: isTray,
  }),
  bool('supportWalls', 'Support walls', {
    group: 'body',
    default: true,
    visibleIf: (v) => !isPrinted(v),
    help: 'A wall under the plate between each pair of switches, so the plate does not flex when you press a key.',
  }),
  bool('keyring', 'Keyring loop', { group: 'body', default: true }),
  num('loopDiameter', 'Loop hole', {
    group: 'body',
    unit: 'mm',
    min: 2,
    max: 10,
    step: 0.5,
    default: 5,
    visibleIf: (v) => v.keyring === true,
  }),
  choice('loopPosition', 'Loop position', {
    group: 'body',
    default: 'end',
    options: [
      { value: 'end', label: 'On the end' },
      { value: 'side', label: 'On the side' },
    ],
    visibleIf: (v) => v.keyring === true,
  }),

  // ---------------------------------------------------------------- colours
  choice('material', 'Material', {
    group: 'look',
    default: 'PETG',
    options: [
      { value: 'PLA', label: 'PLA' },
      { value: 'PETG', label: 'PETG' },
      { value: 'ABS', label: 'ABS' },
      { value: 'ASA', label: 'ASA' },
    ],
  }),
  choice('colorCombo', 'Colour combination', {
    group: 'look',
    default: 'latte',
    options: COMBO_OPTIONS,
    help: 'Body, keycaps and legends, all from the filaments on hand: black, white, yellow, matte green, matte blue, matte beige and pink. "Mix your own" picks each one.',
  }),
  choice('bodyFilament', 'Body', { group: 'look', default: 'beige', options: FILAMENT_OPTIONS, visibleIf: isCustomColour }),
  choice('capFilament', 'Keycaps', { group: 'look', default: 'white', options: FILAMENT_OPTIONS, visibleIf: isCustomColour }),
  choice('legendFilament', 'Legends', { group: 'look', default: 'black', options: FILAMENT_OPTIONS, visibleIf: isCustomColour }),
  choice('domeFilament', 'Snap domes', {
    group: 'look',
    default: 'white',
    options: FILAMENT_OPTIONS,
    visibleIf: (v) => isPrinted(v) && isCustomColour(v),
    help: 'Hidden under the keys. A colour combination prints them in the keycap filament.',
  }),

  // Set from the parts list in the viewer, not from the sidebar.
  text('partColors', 'Part colours', {
    group: 'look',
    default: '',
    maxLength: 2000,
    content: false,
    visibleIf: () => false,
    help: 'Filaments picked for single parts in the parts list, over the colour combination.',
  }),

  // -------------------------------------------------------------- tolerances
  num('partClearance', 'Fit clearance', {
    group: 'tol',
    unit: 'mm',
    min: 0.02,
    max: 0.4,
    step: 0.01,
    default: 0.1,
    help: 'Applied to the switch cutouts in the plate. Switch fits want this TIGHT - 0.1 mm, not 0.25.',
  }),
  num('letterClearance', 'Letter clearance', {
    group: 'tol',
    unit: 'mm',
    min: 0,
    max: 0.4,
    step: 0.01,
    default: 0.12,
    visibleIf: (v) => v.legendStyle === 'separate',
    help: 'Gap all round each separate letter in its recess. Too tight and it will not press in; too loose and it wants a drop of glue.',
  }),
  num('stemClearance', 'Stem socket clearance', {
    group: 'tol',
    unit: 'mm',
    min: 0,
    max: 0.4,
    step: 0.01,
    default: 0.2,
    help: 'Added to the cross (or Choc) hole in the keycap. Printed holes come out small - if the switch stem will not push in, raise this; if the cap falls off, lower it.',
  }),
  num('fitOffset', 'Fit offset', {
    group: 'tol',
    unit: 'mm',
    min: -0.15,
    max: 0.25,
    step: 0.01,
    default: 0,
    help: 'Global correction for your printer. Add to loosen everything at once.',
  }),

  // ----------------------------------------------------------------- printer
  num('nozzle', 'Nozzle diameter', {
    group: 'printer',
    unit: 'mm',
    min: 0.2,
    max: 1,
    step: 0.05,
    default: 0.4,
  }),
  num('layer', 'Layer height', {
    group: 'printer',
    unit: 'mm',
    min: 0.08,
    max: 0.32,
    step: 0.02,
    default: 0.2,
  }),
  num('bedX', 'Bed width', {
    group: 'printer',
    unit: 'mm',
    min: 100,
    max: 500,
    step: 1,
    default: 256,
    advanced: true,
  }),
  num('bedY', 'Bed depth', {
    group: 'printer',
    unit: 'mm',
    min: 100,
    max: 500,
    step: 1,
    default: 256,
    advanced: true,
  }),
];

/**
 * The settings, with room in every size-scaled slider for the big clicker:
 * its maximum (and a negative minimum) stretched by the biggest size, so a
 * big value is never clamped back down.
 */
export const keyClickerParams: readonly ParamSpec[] = baseParams.map((spec): ParamSpec => {
  if (spec.type !== 'number' || !(SIZE_SCALED as readonly string[]).includes(spec.id)) return spec;
  const k = Math.max(...Object.values(SIZE_SCALE));
  return { ...spec, max: spec.max * k, min: spec.min < 0 ? spec.min * k : spec.min };
});
