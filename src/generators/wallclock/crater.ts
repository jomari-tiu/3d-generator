import type { Manifold, ManifoldToplevel } from 'manifold-3d';
import { serialize } from '../../core/kernel/serialize';
import type { BuildCtx, BuildResult, Generator, Issue, Params, Part } from '../../core/params/types';
import {
  bodyPart, deriveMovement, faceRules, fieldSolid, movementCuts, movementReadouts, previewParts, rng,
  smin, smoothstep, validateMovement, type Movement,
} from './movement';
import { craterGroups, craterParams } from './schema';

/*
 * Design 2: a round disc whose face is cut into shallow chiselled facets, like
 * a hammered or cast concrete moon.
 *
 * The facets are Voronoi cells. Each one is a shallow dish that is zero deep on
 * its border and deepens toward its middle, leaning its own way; neighbouring
 * dishes meet on a ridge at the face's height. Because a dish is zero on its
 * border from BOTH sides, the surface is continuous everywhere without any
 * stitching, and because every facet only ever cuts DOWN from the face, the
 * hands can never touch it.
 */

interface Seed {
  readonly x: number;
  readonly y: number;
  readonly depth: number;
  /** Lean of the facet, mm of extra depth per mm across. */
  readonly gx: number;
  readonly gy: number;
}

export interface Crater extends Movement {
  readonly R: number;
  readonly edgeRound: number;
  readonly cell: number;
  readonly soft: number;
  readonly seeds: readonly Seed[];
  /** Deepest any facet can cut, lean included. */
  readonly maxDepth: number;
}

export function deriveCrater(p: Params): Crater {
  const mv = deriveMovement(p);
  const R = Number(p.diameter) / 2;
  const cell = Number(p.cellSize);
  const depth = Number(p.facetDepth);
  const tilt = Number(p.facetTilt) / 100;
  const r = rng(1013 + Math.round(Number(p.variation)) * 7919);

  // A jittered grid, a ring of cells past the rim so the edge is cut into
  // facets too rather than showing where the grid stopped.
  const seeds: Seed[] = [];
  const n = Math.ceil(R / cell) + 1;
  for (let i = -n; i <= n; i++) {
    for (let j = -n; j <= n; j++) {
      const x = (i + (r() - 0.5) * 0.8 + (j % 2 === 0 ? 0 : 0.5)) * cell;
      const y = (j + (r() - 0.5) * 0.8) * cell * 0.9;
      const a = r() * 2 * Math.PI;
      const g = tilt * (0.02 + r() * 0.06);
      seeds.push({ x, y, depth: depth * (0.55 + 0.45 * r()), gx: g * Math.cos(a), gy: g * Math.sin(a) });
    }
  }
  return {
    ...mv,
    R,
    edgeRound: Math.min(Number(p.edgeRound), mv.z0 - 2),
    cell,
    soft: Number(p.ridgeSoftness),
    seeds,
    maxDepth: Math.max(0.5, depth + 0.08 * tilt * cell * 0.7),
  };
}

/** How deep the facets may cut at radius r and still leave the pocket a roof. */
function allowance(c: Crater, r: number): number {
  const corner = c.pocketW / Math.SQRT2 + 2.5;
  const floor = (c.pocketDepth + 2) * (1 - smoothstep(corner, corner + 40, r));
  return Math.max(0, c.z0 - floor - 0.4);
}

/** Front height (from the back) at (x, y). */
export function craterHeight(c: Crater, x: number, y: number): number {
  // Nearest seed, then the distance to that cell's border: for each other
  // seed, how far along the line between the two the bisector still is.
  let best = 0;
  let bd = Infinity;
  for (let i = 0; i < c.seeds.length; i++) {
    const s = c.seeds[i]!;
    const dd = (x - s.x) ** 2 + (y - s.y) ** 2;
    if (dd < bd) { bd = dd; best = i; }
  }
  const s0 = c.seeds[best]!;
  let e = Infinity;
  for (let i = 0; i < c.seeds.length; i++) {
    if (i === best) continue;
    const s = c.seeds[i]!;
    const L = Math.hypot(s.x - s0.x, s.y - s0.y);
    if (L > 3 * c.cell) continue;
    const dd = (x - s.x) ** 2 + (y - s.y) ** 2;
    e = Math.min(e, (dd - bd) / (2 * L));
  }
  if (!Number.isFinite(e)) e = c.cell;

  // Ridge rounded over by `soft`, then a short steep chiselled wall down to a
  // flat floor that leans its own way -- flat floors are what make it read as
  // cut facets rather than a field of little cones.
  const ridge = Math.sqrt(e * e + c.soft * c.soft) - c.soft;
  const w = Math.max(1.5 * c.soft, 0.14 * c.cell);
  const f = smin(ridge / w, 1, 0.3);
  const lean = s0.gx * (x - s0.x) + s0.gy * (y - s0.y);
  const r = Math.hypot(x, y);
  const depth = Math.max(0.3 * s0.depth, s0.depth + lean);
  // Shallower over the pocket, scaled smoothly so no ring shows where it eases.
  const scale = smin(allowance(c, r) / c.maxDepth, 1, 0.3);
  const dent = depth * Math.max(0, scale) * Math.max(0, f);
  let z = c.z0 - dent;

  // A quarter-round off the front edge.
  if (c.edgeRound > 0) {
    const u = Math.min(1, Math.max(0, (r - (c.R - c.edgeRound)) / c.edgeRound));
    z -= c.edgeRound * (1 - Math.sqrt(1 - u * u));
  }
  return faceRules(c, x, y, z, false);
}

export function buildCraterBody(m: ManifoldToplevel, c: Crater): Manifold {
  return fieldSolid(m, () => c.R, (_t, _rho, x, y) => craterHeight(c, x, y), 640, 150).subtract(movementCuts(m, c));
}

function validate(p: Params): Issue[] {
  const c = deriveCrater(p);
  const issues = validateMovement(c);
  if (c.R < c.reach + 4) {
    issues.push({
      level: 'error',
      message: `A ${(2 * c.R).toFixed(0)} mm disc is smaller than the hands' sweep (${c.reach.toFixed(0)} mm to the longest tip). Make it bigger or use the short hands.`,
      paramIds: ['diameter', 'hands'],
    });
  }
  return issues;
}

function build(p: Params, ctx: BuildCtx): BuildResult {
  const { m } = ctx;
  const c = deriveCrater(p);
  const issues = validate(p);
  if (issues.some((i) => i.level === 'error')) return { parts: [], issues, readouts: movementReadouts(c) };

  const bodyMesh = serialize(buildCraterBody(m, c));
  const b = bodyMesh.bbox;
  const size = [b.max[0] - b.min[0], b.max[1] - b.min[1], b.max[2] - b.min[2]] as const;
  const parts: Part[] = [bodyPart(bodyMesh, String(p.bodyColor), c.pocketW)];
  if (p.showMovement === true) parts.push(...previewParts(m, c, String(p.handColor), 'baton'));
  return { parts, issues, readouts: movementReadouts(c, size) };
}

export const craterClockGenerator: Generator = {
  id: 'wall-clock-crater',
  name: 'Wall clock - crater',
  description:
    'A round wall clock with a face cut into shallow chiselled facets, built round the universal 55 x 55 mm silent quartz movement. The movement drops into a pocket in the back and the shaft comes through a flat face.',
  tagline: 'A faceted moon-crater clock',
  highlights: [
    'Chiselled Voronoi facets, any size, depth and lean',
    'Pocket and shaft hole sized from your movement',
    'Facets only cut down, so the hands always clear',
    'Keyhole hanger in the back',
    'Prints on its flat back with no supports on the front',
  ],
  family: { id: 'wall-clock', label: 'Design 2' },
  art: `<svg viewBox="0 0 120 96" role="img" aria-hidden="true">
    <circle cx="60" cy="48" r="40" fill="#2f3538"/>
    <g fill="none" stroke="#4a5257" stroke-width="1.2" stroke-linejoin="round">
      <path d="M30 22 L44 28 L58 18 L74 22 L88 30 M44 28 L42 44 L28 50 M42 44 L58 50 L74 40 L74 22 M74 40 L94 46 M58 50 L56 66 L40 74 M56 66 L74 64 L86 74 M74 64 L74 40 M28 50 L22 62 M42 44 L58 18"/>
    </g>
    <g stroke="#6b4430" stroke-width="2.6" stroke-linecap="butt"><line x1="60" y1="48" x2="54" y2="33"/><line x1="60" y1="48" x2="80" y2="48"/><line x1="60" y1="48" x2="70" y2="72"/></g>
    <circle cx="60" cy="48" r="2" fill="#c9a548"/>
  </svg>`,
  params: craterParams,
  groups: craterGroups,
  plateGap: 8,
  validate,
  build,
  presets: [
    { label: 'Design 2, as pictured', values: { diameter: 240, cellSize: 38, facetDepth: 3.5, variation: 0 } },
    { label: 'Fine hammered', values: { cellSize: 20, facetDepth: 2, ridgeSoftness: 4 } },
    { label: 'Big crisp facets', values: { cellSize: 60, facetDepth: 5, ridgeSoftness: 1, facetTilt: 150 } },
    { label: 'Concrete grey', values: { bodyColor: '#a7a39c', handColor: '#1c1c1e' } },
  ],
};
