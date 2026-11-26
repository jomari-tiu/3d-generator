import type { CrossSection, ManifoldToplevel } from 'manifold-3d';
import { filletProfile } from '../../core/kernel/primitives';

/**
 * Tag outlines with a shaped edge: a pill, a scalloped edge, a crinkle-cut
 * edge like pinking shears.
 *
 * Every one starts as a rounded rectangle. The waved edges are that outline
 * walked by arc length and pushed in along its normal by a periodic profile,
 * with a whole number of waves round the perimeter so the seam closes on
 * itself. The profile only ever pushes inward, so the tag never grows past the
 * box it was asked for, and the corner radius is kept above the wave depth so
 * the pushed-in points on a corner cannot cross each other.
 */

export type TagShape = 'rounded' | 'pill' | 'scallop' | 'crinkle';

export interface WaveSpec {
  /** Spacing from one bump to the next, mm. */
  readonly size: number;
  /** How far the troughs sit in from the peaks, mm. */
  readonly depth: number;
}

/** The wave a shape uses, `size` 0 meaning "whatever suits the shape". */
export function waveFor(shape: TagShape, size: number): WaveSpec | null {
  if (shape === 'scallop') {
    const s = size > 0 ? size : 7;
    return { size: s, depth: s * 0.2 };
  }
  if (shape === 'crinkle') {
    const s = size > 0 ? size : 3;
    return { size: s, depth: s * 0.38 };
  }
  return null;
}

type Vec = readonly [number, number];
interface Segment {
  readonly len: number;
  at(u: number): { p: Vec; n: Vec };
}

/** A rounded rectangle's boundary, counter-clockwise, as arc-length segments. */
function roundedRectPath(x0: number, x1: number, y0: number, y1: number, r: number): Segment[] {
  const line = (a: Vec, b: Vec, n: Vec): Segment => ({
    len: Math.hypot(b[0] - a[0], b[1] - a[1]),
    at: (u) => ({ p: [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], n }),
  });
  const arc = (c: Vec, from: number): Segment => ({
    len: (Math.PI / 2) * r,
    at: (u) => {
      const t = from + (Math.PI / 2) * u;
      const n: Vec = [Math.cos(t), Math.sin(t)];
      return { p: [c[0] + n[0] * r, c[1] + n[1] * r], n };
    },
  });
  return [
    line([x1, y0 + r], [x1, y1 - r], [1, 0]),
    arc([x1 - r, y1 - r], 0),
    line([x1 - r, y1], [x0 + r, y1], [0, 1]),
    arc([x0 + r, y1 - r], Math.PI / 2),
    line([x0, y1 - r], [x0, y0 + r], [-1, 0]),
    arc([x0 + r, y0 + r], Math.PI),
    line([x0 + r, y0], [x1 - r, y0], [0, -1]),
    arc([x1 - r, y0 + r], (3 * Math.PI) / 2),
  ].filter((s) => s.len > 1e-9);
}

function pointAt(path: readonly Segment[], s: number): { p: Vec; n: Vec } {
  let rest = s;
  for (const seg of path) {
    if (rest <= seg.len) return seg.at(rest / seg.len);
    rest -= seg.len;
  }
  const last = path[path.length - 1]!;
  return last.at(1);
}

/**
 * The tag body filling the box x0..x1, y0..y1.
 *
 * `corner` is the rounded rectangle's corner radius; a pill ignores it and
 * rounds its ends fully.
 */
export function tagOutline(
  m: ManifoldToplevel,
  shape: TagShape,
  box: { x0: number; x1: number; y0: number; y1: number },
  corner: number,
  wave: WaveSpec | null,
): CrossSection {
  const { x0, x1, y0, y1 } = box;
  const half = Math.min(x1 - x0, y1 - y0) / 2;
  if (shape === 'pill') {
    const r = half - 0.01;
    return m.CrossSection.square([x1 - x0, y1 - y0]).translate([x0, y0]).offset(-r, 'Round', 2, 64).offset(r, 'Round', 2, 64);
  }
  if (!wave || (shape !== 'scallop' && shape !== 'crinkle')) {
    const r = Math.min(corner, half - 0.01);
    const sq = m.CrossSection.square([x1 - x0, y1 - y0]).translate([x0, y0]);
    return r > 0 ? sq.offset(-r, 'Round', 2, 48).offset(r, 'Round', 2, 48) : sq;
  }

  // The corners have to be rounder than the wave is deep, or the pushed-in
  // points on either side of a corner would cross over each other.
  const r = Math.min(Math.max(corner, wave.depth * 1.6), half - 0.01);
  const path = roundedRectPath(x0, x1, y0, y1, r);
  const perimeter = path.reduce((a, s) => a + s.len, 0);
  const waves = Math.max(6, Math.round(perimeter / wave.size));
  const period = perimeter / waves;
  const perWave = shape === 'scallop' ? 24 : 12;
  const ring: [number, number][] = [];
  for (let i = 0; i < waves * perWave; i++) {
    const t = (i % perWave) / perWave;
    // Scallops: a row of round bumps, troughs in between. Crinkles: a sharp
    // zig-zag, rounded afterwards so the teeth print clean.
    const profile = shape === 'scallop' ? Math.sin(Math.PI * t) : 1 - Math.abs(2 * t - 1);
    const d = wave.depth * (profile - 1);
    const { p, n } = pointAt(path, i * (period / perWave));
    ring.push([p[0] + n[0] * d, p[1] + n[1] * d]);
  }
  let out = m.CrossSection.ofPolygons([ring], 'Positive');
  if (shape === 'scallop') {
    // Soften the cusps between the bumps into a wave.
    out = filletProfile(out, wave.size * 0.22, 24);
  } else {
    // Round the tips and the roots of the teeth alike.
    const rr = wave.size * 0.1;
    out = out.offset(-rr, 'Round', 2, 16).offset(rr, 'Round', 2, 16);
    out = filletProfile(out, rr, 16);
  }
  return out;
}

/**
 * A round tab with the keyring hole in it, standing out from the tag's edge.
 *
 * `edge` is the middle of the tag's edge the tab grows from and `dir` the
 * outward direction. The neck runs back into the body past any wave, and the
 * join is filleted so the tab reads as part of the tag, not a ring stuck on.
 */
export function withTab(
  m: ManifoldToplevel,
  body: CrossSection,
  edge: Vec,
  dir: Vec,
  holeD: number,
  wall: number,
  sink: number,
): { solid: CrossSection; hole: CrossSection; centre: Vec } {
  const R = holeD / 2 + wall;
  const centre: Vec = [edge[0] + dir[0] * (wall + holeD / 2), edge[1] + dir[1] * (wall + holeD / 2)];
  const back = R + sink;
  // The neck: from the hole's centre back into the body, as wide as the tab.
  const along = wall + holeD / 2 + back;
  const neck = (dir[0] !== 0
    ? m.CrossSection.square([along, 2 * R]).translate([dir[0] > 0 ? -back : -(wall + holeD / 2), -R])
    : m.CrossSection.square([2 * R, along]).translate([-R, dir[1] > 0 ? -back : -(wall + holeD / 2)])
  ).translate([edge[0], edge[1]]);
  const tab = m.CrossSection.circle(R, 64).translate([centre[0], centre[1]]).add(neck);
  let solid = body.add(tab);
  const blend = Math.max(2, R * 0.6);
  const near = m.CrossSection.circle(R + blend * 2.5, 64).translate([edge[0], edge[1]]);
  solid = solid.add(filletProfile(solid, blend, 32).intersect(near));
  const hole = m.CrossSection.circle(holeD / 2, 48).translate([centre[0], centre[1]]);
  return { solid, hole, centre };
}
