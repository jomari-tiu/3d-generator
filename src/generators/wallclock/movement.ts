import type { CrossSection, Manifold, ManifoldToplevel } from 'manifold-3d';
import { roundedRect } from '../../core/kernel/primitives';
import { serialize } from '../../core/kernel/serialize';
import type { Issue, Params, Part } from '../../core/params/types';
import { bar, cylinder, slab } from '../shared/solid';
import { HAND_SETS, type HandSet } from './schema';

/*
 * What every wall clock design shares: the movement pocket in the back, the
 * shaft hole through the face, the keyhole hanger, the bought parts shown in
 * the preview, and the height-field solid each design's front is made from.
 *
 * Every design is a height field over a star-shaped outline measured from the
 * shaft, lying on a flat back. That is what makes them print without support:
 * every point of the front has exactly one height.
 */

/** Hour and minute hands carry a short tail behind the shaft. */
export const HAND_TAIL = 12;

export interface Movement {
  /** Height of the face at the shaft, from the back. */
  readonly z0: number;
  readonly faceT: number;
  readonly pocketW: number;
  readonly pocketDepth: number;
  readonly movementSize: number;
  readonly movementDepth: number;
  readonly shaftHole: number;
  readonly maxDial: number;
  /** Longest hand tip from the shaft. */
  readonly reach: number;
  /** Radius inside which the surface stays at or below the face. */
  readonly clearR: number;
  readonly hands: { readonly hour: number; readonly minute: number; readonly second: number; readonly tail: number };
  readonly secondHand: boolean;
  readonly keyhole: boolean;
  /** Keyhole: entrance centre and slot top, on the back. */
  readonly keyY0: number;
  readonly keyY1: number;
}

export function deriveMovement(p: Params): Movement {
  const set = HAND_SETS[(String(p.hands) as HandSet) in HAND_SETS ? (String(p.hands) as HandSet) : 'b'];
  const secondHand = p.secondHand === true;
  const tail = Number(p.secondTail) / 100;
  const reach = Math.max(set.hour - HAND_TAIL, set.minute - HAND_TAIL, secondHand ? set.second * (1 - tail) : 0);
  const movementSize = Number(p.movementSize);
  const movementDepth = Number(p.movementDepth);
  const pocketW = movementSize + 2 * Number(p.pocketClearance);
  const pocketDepth = movementDepth + 1;
  const faceT = Number(p.faceThickness);
  return {
    z0: pocketDepth + faceT,
    faceT,
    pocketW,
    pocketDepth,
    movementSize,
    movementDepth,
    shaftHole: Number(p.shaftHole),
    maxDial: Number(p.maxDial),
    reach,
    clearR: reach + Number(p.handClearance),
    hands: { hour: set.hour, minute: set.minute, second: set.second, tail },
    secondHand,
    keyhole: p.keyhole === true,
    keyY0: pocketW / 2 + 9,
    keyY1: pocketW / 2 + 19,
  };
}

// ------------------------------------------------------------------- maths

export function rng(seed: number): () => number {
  let a = (seed * 2654435761) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const smoothstep = (e0: number, e1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};
export const smin = (a: number, b: number, k: number) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - (h * h * k) / 4;
};
export const smax = (a: number, b: number, k: number) => -smin(-a, -b, k);

/**
 * The rules every design's surface obeys, applied last so nothing a design
 * does can undo them:
 *  - enough over the pocket (and the keyhole) for a roof, round and slow to
 *    fall away so it never shows the pocket's square;
 *  - nothing above the face under the hands; past them, climb at 50 degrees
 *    at most;
 *  - dead flat round the shaft, so the washer and nut seat square.
 */
export function faceRules(mv: Movement, x: number, y: number, z: number, cap = true): number {
  const r = Math.hypot(x, y);
  const corner = mv.pocketW / Math.SQRT2 + 2.5;
  z = smax(z, (mv.pocketDepth + 2) * (1 - smoothstep(corner, corner + 40, r)), 6);
  if (mv.keyhole) {
    const k = Math.hypot(x, Math.max(0, Math.abs(y - (mv.keyY0 + mv.keyY1) / 2) - 5)) - 7;
    z = smax(z, 10 * (1 - smoothstep(0, 25, k)), 4);
  }
  // A design that only ever cuts down from the face passes cap = false: it
  // cannot reach the hands, and the soft cap would round its ridges off inside
  // the sweep and not outside, leaving a ring.
  if (cap) z = smin(z, mv.z0 + Math.max(0, r - mv.clearR) * 1.2, 3);
  else z = Math.min(z, mv.z0);
  return mv.z0 + (z - mv.z0) * smoothstep(13, 22, r);
}

// ------------------------------------------------------------------- solid

/**
 * A height field as one closed solid: the field on top, a flat back, and a
 * wall round the edge joining the two. `radius(t)` is the outline at angle t;
 * `height(t, rho, x, y)` the front at a fraction rho of the way out.
 */
export function fieldSolid(
  m: ManifoldToplevel,
  radius: (t: number) => number,
  height: (t: number, rho: number, x: number, y: number) => number,
  NA = 480,
  NR = 110,
): Manifold {
  const rho: number[] = [];
  for (let i = 1; i <= NR; i++) rho.push(1 - (1 - i / NR) ** 1.5);
  const nTop = 1 + NR * NA;
  const verts = new Float32Array((nTop + 1 + NA) * 3);
  const set = (i: number, x: number, y: number, z: number) => {
    verts[3 * i] = x;
    verts[3 * i + 1] = y;
    verts[3 * i + 2] = z;
  };
  set(0, 0, 0, height(0, 0, 0, 0));
  const R = new Float64Array(NA);
  for (let j = 0; j < NA; j++) R[j] = radius((j / NA) * 2 * Math.PI);
  for (let i = 0; i < NR; i++) {
    for (let j = 0; j < NA; j++) {
      const t = (j / NA) * 2 * Math.PI;
      const r = rho[i]! * R[j]!;
      const x = r * Math.cos(t);
      const y = r * Math.sin(t);
      set(1 + i * NA + j, x, y, height(t, rho[i]!, x, y));
    }
  }
  const bc = nTop;
  set(bc, 0, 0, 0);
  for (let j = 0; j < NA; j++) {
    const t = (j / NA) * 2 * Math.PI;
    set(bc + 1 + j, R[j]! * Math.cos(t), R[j]! * Math.sin(t), 0);
  }

  const top = (i: number, j: number) => 1 + i * NA + (j % NA);
  const bot = (j: number) => bc + 1 + (j % NA);
  const tris: number[] = [];
  for (let j = 0; j < NA; j++) {
    tris.push(0, top(0, j), top(0, j + 1));
    for (let i = 0; i + 1 < NR; i++) {
      const a = top(i, j);
      const b = top(i + 1, j);
      const c = top(i + 1, j + 1);
      const e = top(i, j + 1);
      tris.push(a, b, c, a, c, e);
    }
    const tj = top(NR - 1, j);
    const tk = top(NR - 1, j + 1);
    tris.push(bot(j), bot(j + 1), tk, bot(j), tk, tj);
    tris.push(bc, bot(j + 1), bot(j));
  }
  const mesh = new m.Mesh({ numProp: 3, vertProperties: verts, triVerts: new Uint32Array(tris) });
  return new m.Manifold(mesh);
}

/** What is cut from the back: the movement pocket, the shaft hole and the keyhole. */
export function movementCuts(m: ManifoldToplevel, mv: Movement): Manifold {
  const out: Manifold[] = [
    slab(m, roundedRect(m, mv.pocketW, mv.pocketW, 0.5), -1, mv.pocketDepth),
    cylinder(m, mv.shaftHole / 2, 0, 0, -1, mv.z0 + 1),
  ];
  if (mv.keyhole) {
    // Narrow slot the nail shank rides in, a wider chamber behind it for the
    // head, and a round entrance at the bottom to put the head through.
    const head = 4.75;
    out.push(cylinder(m, head, 0, mv.keyY0, -1, 3));
    out.push(slab(m, bar(m, [0, mv.keyY0], [0, mv.keyY1], 4.6), -1, 3.2));
    out.push(slab(m, bar(m, [0, mv.keyY0], [0, mv.keyY1], 2 * head), 3, 8));
  }
  return m.Manifold.union(out);
}

// ---------------------------------------------------------------- preview

export type HandStyle = 'spade' | 'baton';

/** A hand pointing along +y, shaft at the origin. */
function handShape(m: ManifoldToplevel, length: number, width: number, style: HandStyle): CrossSection {
  const tip = length - HAND_TAIL;
  if (style === 'baton') {
    // Plain flat sticks with square ends, like the wooden hands pictured.
    return m.CrossSection.union([
      m.CrossSection.circle(3.2, 32),
      m.CrossSection.square([width * 2, tip + HAND_TAIL - 4]).translate([-width, -HAND_TAIL + 4]),
    ]);
  }
  const parts: CrossSection[] = [m.CrossSection.circle(3.2, 32), bar(m, [0, -HAND_TAIL + 4], [0, tip * 0.6], width)];
  const outer = m.CrossSection.hull([
    m.CrossSection.circle(tip * 0.07, 32).translate([0, tip * 0.7]),
    m.CrossSection.circle(0.6, 12).translate([0, tip * 0.9]),
    m.CrossSection.circle(0.6, 12).translate([0, tip * 0.6]),
  ]);
  parts.push(outer.subtract(outer.offset(-1.1, 'Round', 2, 16)));
  parts.push(bar(m, [0, tip * 0.88], [0, tip], width * 0.55));
  return m.CrossSection.union(parts);
}

/** The bought parts, shown in place in the preview and never exported. */
export function previewParts(m: ManifoldToplevel, mv: Movement, handColor: string, style: HandStyle): Part[] {
  const parts: Part[] = [];
  const back = mv.pocketDepth - mv.movementDepth;
  const movement = slab(m, roundedRect(m, mv.movementSize, mv.movementSize, 3), back, mv.pocketDepth);
  parts.push({ id: 'movement', name: 'Quartz movement (bought)', mesh: serialize(movement), color: '#2b2b2e', previewOnly: true });

  const shaft = m.Manifold.union([
    cylinder(m, 3.8, 0, 0, mv.pocketDepth, mv.z0 + 2.2),
    cylinder(m, 2.2, 0, 0, mv.z0 + 2.2, mv.z0 + 5.5),
    cylinder(m, 1, 0, 0, mv.z0 + 5.5, mv.z0 + 7.2),
    slab(m, m.CrossSection.circle(5.6, 6), mv.z0, mv.z0 + 2),
  ]);
  parts.push({ id: 'shaft', name: 'Shaft and nut (bought)', mesh: serialize(shaft), color: '#c9a548', previewOnly: true });

  // Ten past ten, the way clocks are photographed.
  const at = (shape: CrossSection, clockDeg: number, z: number, t: number) =>
    slab(m, shape.rotate(-clockDeg), z, z + t);
  const w = style === 'baton' ? 2.6 : 2.4;
  const hands = [
    at(handShape(m, mv.hands.hour, w, style), (10 + 9.6 / 60) * 30, mv.z0 + 2.4, 0.6),
    at(handShape(m, mv.hands.minute, w * 0.85, style), 9.6 * 6, mv.z0 + 4, 0.6),
  ];
  if (mv.secondHand) {
    const tip = mv.hands.second * (1 - mv.hands.tail);
    const sec = m.CrossSection.union([
      m.CrossSection.circle(2.4, 24),
      bar(m, [0, -mv.hands.second * mv.hands.tail], [0, tip], 1),
    ]);
    hands.push(at(sec, 37 * 6, mv.z0 + 5.6, 0.4));
  }
  parts.push({ id: 'hands', name: 'Hands (bought)', mesh: serialize(m.Manifold.union(hands)), color: handColor, previewOnly: true });
  return parts;
}

// ------------------------------------------------------------- validation

const fmt = (n: number) => n.toFixed(1);

export function validateMovement(mv: Movement): Issue[] {
  const issues: Issue[] = [];
  if (mv.faceT > mv.maxDial) {
    issues.push({
      level: 'error',
      message: `The face is ${fmt(mv.faceT)} mm thick at the shaft, but the movement only takes a ${fmt(mv.maxDial)} mm dial - the nut would not reach the thread. Make the face thinner.`,
      paramIds: ['faceThickness', 'maxDial'],
    });
  }
  if (mv.shaftHole < 7.8) {
    issues.push({
      level: 'warn',
      message: `A ${fmt(mv.shaftHole)} mm hole is tight for the universal movement's 7.6 mm thread once printed. Check your movement.`,
      paramIds: ['shaftHole'],
    });
  }
  return issues;
}

export function movementReadouts(mv: Movement, size?: readonly [number, number, number]): Record<string, string> {
  const out: Record<string, string> = {};
  if (size) out.Size = `${fmt(size[0])} x ${fmt(size[1])} x ${fmt(size[2])} mm`;
  out['Hand sweep'] = `${fmt(mv.reach)} mm to the longest tip; surface kept below the face out to ${fmt(mv.clearR)} mm`;
  out['Movement pocket'] = `${fmt(mv.pocketW)} x ${fmt(mv.pocketW)} x ${fmt(mv.pocketDepth)} mm deep, from the back`;
  out['Face at shaft'] = `${fmt(mv.faceT)} mm (movement takes up to ${fmt(mv.maxDial)} mm)`;
  return out;
}

export function bodyPart(mesh: ReturnType<typeof serialize>, color: string, pocketW: number): Part {
  return {
    id: 'body',
    name: 'Clock body',
    mesh,
    color,
    orientationNote: `Print on its flat back, as modelled: the front rises without a single overhang. The movement pocket's roof is a ${fmt(pocketW)} mm bridge - fine with bridging on, or put supports inside the pocket only. 10-15 % infill keeps it light.`,
  };
}
