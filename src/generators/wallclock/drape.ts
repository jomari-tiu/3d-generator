import type { Params } from '../../core/params/types';
import { deriveMovement, faceRules, rng, smax, smoothstep, type Movement } from './movement';

/*
 * Design 1: a sheet of cloth caught on the wall, the movement behind it.
 *
 * The whole body is one height field over a star-shaped outline, both measured
 * from the shaft. That is what makes it printable: lying on its flat back, every
 * point of the front has exactly one height, so nothing overhangs and nothing
 * needs support.
 *
 * The rules every clock design obeys -- below the face under the hands, a
 * roof over the pocket, flat round the shaft -- live in faceRules().
 */

const DEG = Math.PI / 180;

/** Outline as drawn, radius per angle (degrees, anticlockwise from 3 o'clock), unit = shaft to right edge. */
const OUTLINE: readonly (readonly [number, number])[] = [
  [0, 1.0], [29, 1.01], [54, 0.95], [69, 0.84], [78, 0.74], [99, 0.96], [114, 0.85],
  [137, 0.74], [152, 0.72], [167, 0.8], [181, 0.84], [195, 0.81], [222, 0.7],
  [262, 0.69], [288, 0.77], [317, 0.99], [340, 1.06],
];

/** A fold: a ridge (+) or a valley (-) running out from the middle. a in mm at 250 mm wide. */
interface Fold { readonly at: number; readonly a: number; readonly w: number; readonly twist: number }
const FOLDS: readonly Fold[] = [
  { at: 99, a: 10, w: 13, twist: 0 },
  { at: 78, a: -7, w: 8, twist: 0 },
  { at: 52, a: 8, w: 16, twist: -12 },
  { at: 22, a: -5, w: 9, twist: 6 },
  { at: -8, a: 7, w: 11, twist: 14 },
  { at: -40, a: 9, w: 10, twist: -10 },
  { at: -65, a: -6, w: 8, twist: 8 },
  { at: -90, a: 6, w: 8, twist: 18 },
  { at: -115, a: -5, w: 7, twist: 0 },
  { at: -132, a: 8, w: 8, twist: -14 },
  { at: -150, a: -6, w: 7, twist: 4 },
  { at: -165, a: 7, w: 8, twist: 0 },
  { at: 178, a: 6, w: 11, twist: 10 },
  { at: 152, a: -8, w: 10, twist: 0 },
  { at: 128, a: 5, w: 10, twist: -6 },
];

/** Where the rim lifts off the wall and rolls back. a in mm at 250 mm wide. */
const CURLS: readonly { readonly at: number; readonly a: number; readonly w: number }[] = [
  { at: 52, a: 14, w: 26 }, { at: 99, a: 12, w: 16 }, { at: 181, a: 8, w: 20 },
  { at: -43, a: 10, w: 26 }, { at: 0, a: 6, w: 18 }, { at: -120, a: 6, w: 18 },
];

export interface Drape extends Movement {
  readonly width: number;
  /** mm per outline unit. */
  readonly scale: number;
  readonly outline: readonly (readonly [number, number])[];
  readonly folds: readonly Fold[];
  readonly curls: typeof CURLS;
  readonly foldGain: number;
  readonly curlGain: number;
  readonly edge: number;
  /** Smallest radius the outline is allowed, so the hands stay over cloth. */
  readonly minR: number;
}

export function derive(p: Params): Drape {
  const width = Number(p.width);
  const mv = deriveMovement(p);

  let outline = OUTLINE;
  let folds = FOLDS;
  let curls = CURLS;
  const seed = Math.round(Number(p.variation));
  if (seed > 0) {
    const r = rng(seed);
    const j = (s: number) => (r() * 2 - 1) * s;
    outline = OUTLINE.map(([a, v]) => [(((a + j(4)) % 360) + 360) % 360, v * (1 + j(0.09))] as const)
      .sort((u, w) => u[0] - w[0]);
    const turn = j(25);
    folds = FOLDS.map((f) => ({ at: f.at + turn + j(8), a: f.a * (1 + j(0.4)), w: f.w * (1 + j(0.25)), twist: f.twist + j(12) }));
    curls = CURLS.map((c) => ({ at: c.at + turn + j(10), a: c.a * (1 + j(0.5)), w: c.w * (1 + j(0.3)) }));
  }

  // Scale the outline so its bounding box is `width` across.
  let x0 = Infinity;
  let x1 = -Infinity;
  for (let i = 0; i < 720; i++) {
    const t = (i / 720) * 2 * Math.PI;
    const v = rawRadius(outline, t);
    x0 = Math.min(x0, v * Math.cos(t));
    x1 = Math.max(x1, v * Math.cos(t));
  }
  const scale = width / (x1 - x0);

  return {
    ...mv,
    width,
    scale,
    outline,
    folds,
    curls,
    foldGain: 1.4 * (Number(p.foldDepth) / 100) * (width / 250),
    curlGain: (Number(p.rimCurl) / 100) * (width / 250),
    edge: Number(p.edgeThickness),
    minR: Math.max(mv.clearR + 4, mv.pocketW / Math.SQRT2 + 12),
  };
}

/** Periodic Hermite through the outline points, unit radius at angle t (radians). */
function rawRadius(pts: readonly (readonly [number, number])[], t: number): number {
  const n = pts.length;
  const deg = ((t / DEG) % 360 + 360) % 360;
  const ang = (i: number) => pts[((i % n) + n) % n]![0] + 360 * Math.floor(i / n);
  const val = (i: number) => pts[((i % n) + n) % n]![1];
  // Points are sorted by angle in [0, 360); find the span holding deg, wrapping.
  let i = -1;
  for (let k = 0; k < n; k++) if (ang(k) <= deg) i = k;
  const a0 = ang(i);
  const a1 = ang(i + 1);
  const h = a1 - a0;
  const slope = (k: number) => {
    const d0 = (val(k) - val(k - 1)) / (ang(k) - ang(k - 1));
    const d1 = (val(k + 1) - val(k)) / (ang(k + 1) - ang(k));
    return (d0 + d1) / 2;
  };
  const s = (deg - a0) / h;
  const h00 = 2 * s ** 3 - 3 * s ** 2 + 1;
  const h10 = s ** 3 - 2 * s ** 2 + s;
  const h01 = -2 * s ** 3 + 3 * s ** 2;
  const h11 = s ** 3 - s ** 2;
  return h00 * val(i) + h10 * h * slope(i) + h01 * val(i + 1) + h11 * h * slope(i + 1);
}

/** Signed angle difference, radians, in (-pi, pi]. */
const angDiff = (a: number, b: number) => {
  let d = (a - b) % (2 * Math.PI);
  if (d > Math.PI) d -= 2 * Math.PI;
  if (d <= -Math.PI) d += 2 * Math.PI;
  return d;
};

/** Outline radius in mm at angle t, never so close that a hand tip leaves the cloth. */
export function radiusAt(d: Drape, t: number): number {
  const r = rawRadius(d.outline, t) * d.scale;
  // The fine ripple a cut cloth edge has.
  const ripple = 1 + 0.012 * Math.sin(11 * t + 1) + 0.008 * Math.sin(17 * t + 2);
  return smax(r * ripple, d.minR, 12);
}

/** Front surface height (from the back) at angle t, fraction rho of the way to the edge. */
export function heightAt(d: Drape, t: number, rho: number): number {
  const R = radiusAt(d, t);
  const r = rho * R;
  const x = r * Math.cos(t);
  const y = r * Math.sin(t);

  // How much the rim lifts here.
  let curl = 0;
  for (const c of d.curls) curl += c.a * Math.exp(-((angDiff(t, c.at * DEG) / (c.w * DEG)) ** 2));
  curl *= d.curlGain;

  // A dome falling from the face to the edge.
  // Held up over the movement, then falling away to the edge.
  const r0 = Math.min(0.8 * (d.pocketW / Math.SQRT2), 0.6 * R);
  const s = Math.min(1, Math.max(0, (r - r0) / (R - r0)));
  const fall = 0.5 + 0.5 * Math.cos(Math.PI * s);
  const edgeZ = d.edge + 0.35 * curl;
  let z = edgeZ + (d.z0 - edgeZ) * fall;

  // Folds, fanning out and twisting a little as they go.
  const ramp = smoothstep(d.pocketW * 0.75, d.pocketW * 1.3, r) * (0.45 + 0.55 * rho);
  let folds = 0;
  for (const f of d.folds) {
    const dt = angDiff(t, (f.at + f.twist * rho) * DEG);
    folds += f.a * Math.exp(-((dt / (f.w * DEG)) ** 2));
  }
  folds += 1.6 * Math.sin(5 * t + 3 * rho + 0.7) + 1.1 * Math.sin(8 * t - 4 * rho + 2.1);
  z += folds * d.foldGain * ramp;

  // The rim lifting, then rolling down to the wall at the very edge.
  z += curl * Math.exp(-(((rho - 0.86) / 0.08) ** 2));
  const edgeBand = Math.min(1, Math.max(0, (1 - rho) / Math.min(0.08, 7 / R)));
  z = edgeZ + (z - edgeZ) * Math.sin((Math.PI / 2) * edgeBand);

  // The pocket roof, the hands' sweep and the flat round the shaft.
  z = faceRules(d, x, y, z);
  return Math.max(z, Math.min(d.edge, 1.6));
}
