import { bool, choice, color, int, num } from '../../core/params/dsl';
import type { ParamGroup, ParamSpec, Params } from '../../core/params/types';

/*
 * Parameters every wall clock design shares: the movement it is built round,
 * the hands on it, how it hangs, and the printer. Each design adds its own
 * size and surface controls in front of these.
 */

/** The groups after a design's own: movement, hands, hanging, colour, printer. */
export const movementGroups: readonly ParamGroup[] = [
  { id: 'movement', label: 'Clock movement', tab: 'Movement' },
  { id: 'hands', label: 'Hands', tab: 'Movement' },
  { id: 'hang', label: 'Hanging', tab: 'Movement' },
  { id: 'look', label: 'Colour', tab: 'Output' },
  { id: 'printer', label: 'Printer', tab: 'Output', collapsed: true },
];

/**
 * The hands that come with the universal quartz movement, by overall length.
 * Type A is the long set, type B the short one.
 */
export const HAND_SETS = {
  a: { label: 'Type A (long)', hour: 74, minute: 103, second: 129 },
  b: { label: 'Type B (short)', hour: 50, minute: 80, second: 100 },
} as const;
export type HandSet = keyof typeof HAND_SETS;

const withSeconds = (v: Params) => v.secondHand === true;

/** Face thickness at the shaft, in whichever group the design keeps its size. */
export const faceThicknessParam = (group: string, def: number): ParamSpec =>
  num('faceThickness', 'Face thickness at the shaft', {
    group, unit: 'mm', min: 2, max: 6, step: 0.1, default: def,
    help: 'The flat round the shaft hole that the movement clamps to. It has to be thinner than the thickest dial your movement takes, or the nut will not reach its thread.',
  });

export function movementParams(o: { bodyColor: string; handColor: string; secondHand: boolean }): ParamSpec[] {
  return [
    // --------------------------------------------------------------- movement
    num('movementSize', 'Movement width', {
      group: 'movement', unit: 'mm', min: 40, max: 80, step: 0.5, default: 55,
      help: 'The square body of the movement. The universal silent quartz movement is 55 x 55 mm.',
    }),
    num('movementDepth', 'Movement depth', {
      group: 'movement', unit: 'mm', min: 10, max: 30, step: 0.5, default: 16,
      help: 'Front to back, battery cover included. 16 mm for the universal movement.',
    }),
    num('pocketClearance', 'Pocket clearance', {
      group: 'movement', unit: 'mm', min: 0, max: 1.5, step: 0.05, default: 0.4,
      help: 'Gap round each side of the movement in its pocket.',
    }),
    num('shaftHole', 'Shaft hole', {
      group: 'movement', unit: 'mm', min: 5, max: 12, step: 0.1, default: 8.4,
      help: 'Diameter of the hole the threaded shaft goes through. The universal movement has a 7.6 mm thread.',
    }),
    num('maxDial', 'Thickest dial it takes', {
      group: 'movement', unit: 'mm', min: 2, max: 12, step: 0.5, default: 5,
      help: 'From the movement\'s listing or a ruler: how much of the threaded shaft stands clear of the body, less a couple of threads for the nut.',
    }),

    // ------------------------------------------------------------------ hands
    choice('hands', 'Hand set', {
      group: 'hands', default: 'b',
      options: [
        { value: 'a', label: 'Type A: 74 / 103 / 129 mm' },
        { value: 'b', label: 'Type B: 50 / 80 / 100 mm' },
      ],
      help: 'Hour / minute / second hand lengths. Everything the hands sweep over is kept below the face, so the surface never catches them.',
    }),
    bool('secondHand', 'Second hand fitted', {
      group: 'hands', default: o.secondHand,
      help: 'Leave it off and only the minute hand decides how much of the surface has to stay out of the way.',
    }),
    num('handClearance', 'Clear margin past the hands', {
      group: 'hands', unit: 'mm', min: 0, max: 20, step: 0.5, default: 4, advanced: true,
      help: 'Extra radius beyond the longest hand tip before the surface may rise above the face.',
    }),
    num('secondTail', 'Second hand tail', {
      group: 'hands', unit: '%', min: 0, max: 40, step: 1, default: 22, advanced: true, visibleIf: withSeconds,
      help: 'How much of the second hand\'s length is the counterweight behind the shaft.',
    }),

    // ------------------------------------------------------------------- hang
    bool('keyhole', 'Keyhole hanger', {
      group: 'hang', default: true,
      help: 'A keyhole slot in the back above the movement: drive a nail or screw in the wall, leave its head 4 mm proud, and drop the clock onto it.',
    }),
    bool('showMovement', 'Show the movement and hands', {
      group: 'hang', default: true,
      help: 'In the preview only. They are bought, not printed.',
    }),

    // ------------------------------------------------------------------- look
    color('bodyColor', 'Clock', { group: 'look', default: o.bodyColor }),
    color('handColor', 'Hands (preview)', { group: 'look', default: o.handColor }),

    // ---------------------------------------------------------------- printer
    num('bedX', 'Bed width', { group: 'printer', unit: 'mm', min: 100, max: 600, step: 1, default: 256 }),
    num('bedY', 'Bed depth', { group: 'printer', unit: 'mm', min: 100, max: 600, step: 1, default: 256 }),
  ];
}

// ------------------------------------------------------------ design 1: drape

export const clockGroups: readonly ParamGroup[] = [
  { id: 'size', label: 'Size', tab: 'Clock' },
  { id: 'drape', label: 'Drape', tab: 'Clock' },
  ...movementGroups,
];

export const clockParams: readonly ParamSpec[] = [
  num('width', 'Width', {
    group: 'size', unit: 'mm', min: 180, max: 450, step: 1, default: 235,
    help: 'Across the widest part of the cloth, left to right. The height follows from the shape.',
  }),
  faceThicknessParam('size', 3),
  num('foldDepth', 'Fold depth', {
    group: 'drape', unit: '%', min: 0, max: 200, step: 5, default: 100,
    help: 'How deep the folds run. Under the hands they can only fall away from the face, never rise into the hands.',
  }),
  num('rimCurl', 'Rim curl', {
    group: 'drape', unit: '%', min: 0, max: 200, step: 5, default: 100,
    help: 'How far the edges of the cloth lift and roll back from the wall.',
  }),
  num('edgeThickness', 'Edge thickness', {
    group: 'drape', unit: 'mm', min: 1.6, max: 8, step: 0.2, default: 3,
    help: 'Where the cloth meets the wall. Thinner looks more like fabric; thicker is stronger.',
  }),
  int('variation', 'Variation', {
    group: 'drape', min: 0, max: 99, default: 0,
    help: '0 is the design as pictured. Any other number shuffles the folds and the outline a little, so no two clocks are the same.',
  }),
  ...movementParams({ bodyColor: '#efece6', handColor: '#1c1c1e', secondHand: true }),
];

// ----------------------------------------------------------- design 2: crater

export const craterGroups: readonly ParamGroup[] = [
  { id: 'size', label: 'Size', tab: 'Clock' },
  { id: 'facets', label: 'Facets', tab: 'Clock' },
  ...movementGroups,
];

export const craterParams: readonly ParamSpec[] = [
  num('diameter', 'Diameter', {
    group: 'size', unit: 'mm', min: 160, max: 400, step: 1, default: 240,
    help: 'Across the disc. 240 mm is the most that fits a 256 mm bed.',
  }),
  faceThicknessParam('size', 4.5),
  num('edgeRound', 'Edge round-over', {
    group: 'size', unit: 'mm', min: 0, max: 4, step: 0.1, default: 1.2,
    help: 'How much the front edge of the disc is softened.',
  }),
  num('cellSize', 'Facet size', {
    group: 'facets', unit: 'mm', min: 15, max: 80, step: 1, default: 38,
    help: 'Roughly how far across each chiselled facet is.',
  }),
  num('facetDepth', 'Facet depth', {
    group: 'facets', unit: 'mm', min: 0, max: 8, step: 0.1, default: 3.5,
    help: 'How deep the facets are cut below the ridges between them. Over the movement they stay shallower, so its pocket keeps a roof.',
  }),
  num('facetTilt', 'Facet tilt', {
    group: 'facets', unit: '%', min: 0, max: 200, step: 5, default: 100,
    help: 'How much each facet leans its own way, which is what catches the light.',
  }),
  num('ridgeSoftness', 'Ridge softness', {
    group: 'facets', unit: 'mm', min: 0.5, max: 10, step: 0.5, default: 3,
    help: 'Low for crisp, chiselled ridges; high for a hammered, rounded look.',
  }),
  int('variation', 'Variation', {
    group: 'facets', min: 0, max: 99, default: 0,
    help: 'Shuffles where the facets fall, so no two clocks are the same.',
  }),
  ...movementParams({ bodyColor: '#2f3538', handColor: '#6b4430', secondHand: false }),
];
