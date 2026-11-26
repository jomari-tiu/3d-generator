import type { ManifoldToplevel, Manifold } from 'manifold-3d';
import { serialize } from '../../core/kernel/serialize';
import type { BuildCtx, BuildResult, Generator, Issue, Params, Part } from '../../core/params/types';
import { derive, heightAt, radiusAt, type Drape } from './drape';
import {
  bodyPart, fieldSolid, movementCuts, movementReadouts, previewParts, validateMovement,
} from './movement';
import { clockGroups, clockParams } from './schema';

const fmt = (n: number) => n.toFixed(1);

/** Design 1: the cloth, with the movement pocket, shaft hole and keyhole cut from it. */
export function buildBody(m: ManifoldToplevel, d: Drape): Manifold {
  return fieldSolid(m, (t) => radiusAt(d, t), (t, rho) => heightAt(d, t, rho)).subtract(movementCuts(m, d));
}

function validate(p: Params): Issue[] {
  return validateMovement(derive(p));
}

/** How far the outline had to be pushed out to keep the hands over the cloth, at worst. */
function widened(d: Drape): number {
  let worst = 0;
  for (let j = 0; j < 360; j++) {
    const t = (j / 360) * 2 * Math.PI;
    const raw = radiusAt({ ...d, minR: 0 }, t);
    worst = Math.max(worst, d.minR - raw);
  }
  return worst;
}

function build(p: Params, ctx: BuildCtx): BuildResult {
  const { m } = ctx;
  const d = derive(p);
  const issues = validate(p);
  if (issues.some((i) => i.level === 'error')) return { parts: [], issues, readouts: movementReadouts(d) };

  const bodyMesh = serialize(buildBody(m, d));
  const b = bodyMesh.bbox;
  const size = [b.max[0] - b.min[0], b.max[1] - b.min[1], b.max[2] - b.min[2]] as const;

  const out: Issue[] = [...issues];
  const grow = widened(d);
  if (grow > 6) {
    out.push({
      level: 'warn',
      message: `At ${fmt(d.width)} mm wide the drawn outline comes inside the hands' sweep, so the cloth was let out by up to ${fmt(grow)} mm there. Make the clock wider, or use the short hands, to keep the shape as drawn.`,
      paramIds: ['width', 'hands'],
    });
  }

  const parts: Part[] = [bodyPart(bodyMesh, String(p.bodyColor), d.pocketW)];
  if (p.showMovement === true) parts.push(...previewParts(m, d, String(p.handColor), 'spade'));
  return { parts, issues: out, readouts: movementReadouts(d, size) };
}

export const wallClockGenerator: Generator = {
  id: 'wall-clock',
  name: 'Wall clock',
  description:
    'A sculpted wall clock built round the universal 55 x 55 mm silent quartz movement: the movement drops into a pocket in the back, the shaft comes through a flat face, and the folds keep clear of the hands.',
  tagline: 'A sculpted clock for a standard quartz movement',
  highlights: [
    'Pocket and shaft hole sized from your movement',
    'Folds stay below the hands wherever they sweep',
    'Choose the long or short hand set',
    'Keyhole hanger in the back',
    'Prints on its flat back with no supports on the front',
  ],
  family: { id: 'wall-clock', label: 'Design 1' },
  art: `<svg viewBox="0 0 120 96" role="img" aria-hidden="true">
    <path d="M30 22 C36 10 44 8 50 18 C54 24 58 20 64 14 C72 8 86 12 96 22 C108 34 106 58 100 70 C94 82 80 88 66 86 C56 85 48 84 40 78 C30 72 18 66 14 56 C10 46 16 40 22 36 C26 32 26 28 30 22 Z" fill="#efece6" stroke="#c9c4ba" stroke-width="1.2"/>
    <path d="M36 30 C44 42 46 56 40 72 M70 22 C74 40 84 52 98 60 M52 70 C58 76 62 82 66 86 M22 44 C30 46 34 52 30 62" fill="none" stroke="#d6d1c7" stroke-width="2"/>
    <g stroke="#1c1c1e" stroke-linecap="round"><line x1="60" y1="52" x2="72" y2="34" stroke-width="2"/><line x1="60" y1="52" x2="66" y2="72" stroke-width="2.4"/><line x1="48" y1="54" x2="86" y2="50" stroke-width="0.8"/></g>
    <circle cx="60" cy="52" r="2" fill="#c9a548"/>
  </svg>`,
  params: clockParams,
  groups: clockGroups,
  plateGap: 8,
  validate,
  build,
  presets: [
    { label: 'Design 1, as pictured', values: { width: 235, hands: 'b', secondHand: true, variation: 0 } },
    { label: 'Big, long hands (300 mm bed)', values: { width: 300, hands: 'a', bedX: 300, bedY: 300 } },
    { label: 'Gentle folds', values: { foldDepth: 55, rimCurl: 60 } },
    { label: 'Deep folds, no second hand', values: { foldDepth: 160, rimCurl: 150, secondHand: false } },
  ],
};
