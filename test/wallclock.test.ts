import { describe, expect, it } from 'vitest';
import type { ManifoldToplevel } from 'manifold-3d';
import { cleanup, kernel } from './kernel';
import { wallClockGenerator } from '../src/generators/wallclock/build';
import { craterClockGenerator } from '../src/generators/wallclock/crater';
import type { Generator } from '../src/core/params/types';
import { deriveMovement as derive } from '../src/generators/wallclock/movement';
import { coerceAll, defaultsOf } from '../src/core/params/validate';
import type { BuildCtx, Params } from '../src/core/params/types';
import type { RawMesh } from '../src/core/kernel/types';

function ctxFor(m: ManifoldToplevel): BuildCtx {
  return { m, font: () => { throw new Error('no fonts'); }, image: () => undefined, tolerance: 0.02, issue: () => {} };
}

const solidOf = (m: ManifoldToplevel, mesh: RawMesh) =>
  m.Manifold.ofMesh({ numProp: mesh.numProp, vertProperties: mesh.position, triVerts: mesh.index });

const DESIGNS: { name: string; gen: Generator; variants: Params[] }[] = [
  {
    name: 'design 1 (drape)', gen: wallClockGenerator,
    variants: [{}, { hands: 'a', width: 320, bedX: 350, bedY: 350 }, { foldDepth: 200, rimCurl: 200 }, { variation: 7 }, { variation: 42, secondHand: false }],
  },
  {
    name: 'design 2 (crater)', gen: craterClockGenerator,
    variants: [{}, { hands: 'a', secondHand: true, diameter: 300, bedX: 350, bedY: 350 }, { facetDepth: 8, cellSize: 15, facetTilt: 200 }, { variation: 13, ridgeSoftness: 0.5 }],
  },
];

for (const { name, gen, variants } of DESIGNS) {
const paramsWith = (patch: Params = {}): Params => coerceAll(gen, { ...defaultsOf(gen), ...patch });

describe(`wall clock, ${name}`, () => {
  it('builds one solid that fits a 256 mm bed, plate margins and all, with the shape as drawn', async () => {
    const m = await kernel();
    try {
      const r = gen.build(paramsWith(), ctxFor(m));
      expect(r.issues.filter((i) => i.level === 'error')).toEqual([]);
      expect(r.issues.map((i) => i.message).join('\n')).not.toMatch(/let out/);
      const body = r.parts.find((x) => x.id === 'body')!;
      expect(solidOf(m, body.mesh).decompose().length).toBe(1);
      const b = body.mesh.bbox;
      expect(b.min[2]).toBeCloseTo(0, 3);
      expect(b.max[0] - b.min[0]).toBeLessThanOrEqual(246);
      expect(b.max[1] - b.min[1]).toBeLessThanOrEqual(246);
    } finally {
      cleanup();
    }
  });

  it('takes the 55 x 55 x 16 mm movement: pushed in from the back it meets nothing until it seats', async () => {
    const m = await kernel();
    try {
      const p = paramsWith();
      const d = derive(p);
      const body = solidOf(m, gen.build(p, ctxFor(m)).parts.find((x) => x.id === 'body')!.mesh);
      // The movement's whole path in, from behind the wall to its seat.
      const path = m.Manifold.cube([55, 55, d.pocketDepth + 30], true).translate([0, 0, (d.pocketDepth - 30) / 2]);
      expect(body.intersect(path).volume()).toBeLessThan(1e-3);
      // Seated, its front meets the roof: one step further is solid.
      const beyond = m.Manifold.cube([40, 40, 0.5], true).translate([0, 0, d.pocketDepth + 0.25]);
      expect(body.intersect(beyond).volume()).toBeGreaterThan(40 * 40 * 0.5 * 0.9);
      // The roof is at least 1.5 mm thick right out to the pocket's corners.
      const roof = m.Manifold.cube([d.pocketW, d.pocketW, 1.5], true).translate([0, 0, d.pocketDepth + 0.75])
        .subtract(m.Manifold.cylinder(10, d.shaftHole / 2 + 0.01, d.shaftHole / 2 + 0.01, 48).translate([0, 0, d.pocketDepth - 1]));
      expect(body.intersect(roof).volume()).toBeCloseTo(roof.volume(), 0);
      // Its back sits inside the pocket, so the clock hangs flat on the wall.
      expect(d.pocketDepth).toBeGreaterThanOrEqual(16);
    } finally {
      cleanup();
    }
  });

  it('lets the 7.6 mm shaft through a flat face thin enough for the nut', async () => {
    const m = await kernel();
    try {
      const p = paramsWith();
      const d = derive(p);
      const body = solidOf(m, gen.build(p, ctxFor(m)).parts.find((x) => x.id === 'body')!.mesh);
      const shaft = m.Manifold.cylinder(40, 3.8, 3.8, 48).translate([0, 0, -5]);
      expect(body.intersect(shaft).volume()).toBeLessThan(1e-3);
      // The face round the shaft is flat and exactly the set thickness.
      const above = m.Manifold.cylinder(10, 12, 12, 64).translate([0, 0, d.z0 + 0.05]);
      expect(body.intersect(above).volume()).toBeLessThan(1e-2);
      const ring = m.Manifold.cylinder(0.3, 12, 12, 64).subtract(m.Manifold.cylinder(0.3, 5, 5, 48)).translate([0, 0, d.z0 - 0.35]);
      expect(body.intersect(ring).volume()).toBeCloseTo(ring.volume(), 0);
      expect(d.z0 - d.pocketDepth).toBeLessThanOrEqual(d.maxDial);
    } finally {
      cleanup();
    }
  });

  for (const patch of variants) {
    it(`keeps every fold below the hands' sweep (${JSON.stringify(patch)})`, async () => {
      const m = await kernel();
      try {
        const p = paramsWith(patch as Params);
        const d = derive(p);
        const r = gen.build(p, ctxFor(m));
        expect(r.issues.filter((i) => i.level === 'error')).toEqual([]);
        const body = solidOf(m, r.parts.find((x) => x.id === 'body')!.mesh);
        // Everything the hands sweep, from just above the face up.
        const sweep = m.Manifold.cylinder(15, d.reach + 1, d.reach + 1, 256).translate([0, 0, d.z0 + 0.3]);
        expect(body.intersect(sweep).volume()).toBeLessThan(1e-2);
        // And the hands, as drawn in the preview, touch nothing.
        const hands = solidOf(m, r.parts.find((x) => x.id === 'hands')!.mesh);
        expect(body.intersect(hands).volume()).toBeLessThan(1e-3);
        // The cloth is still under every hand tip, not the wall behind it.
        for (let a = 0; a < 360; a += 5) {
          const t = (a * Math.PI) / 180;
          const probe = m.Manifold.cube([1, 1, 200], true).translate([d.reach * Math.cos(t), d.reach * Math.sin(t), 0]);
          expect(body.intersect(probe).volume(), `cloth at ${a} deg`).toBeGreaterThan(0.5);
        }
      } finally {
        cleanup();
      }
    });
  }

  it('cuts a keyhole a nail head drops into and slides up behind', async () => {
    const m = await kernel();
    try {
      const p = paramsWith();
      const d = derive(p);
      const body = solidOf(m, gen.build(p, ctxFor(m)).parts.find((x) => x.id === 'body')!.mesh);
      // A 9 mm nail head goes in at the entrance...
      const head = (y: number) => m.Manifold.cylinder(4, 4.4, 4.4, 48).translate([0, y, 3.5]);
      const shank = (y: number) => m.Manifold.cylinder(10, 2, 2, 32).translate([0, y, -6]);
      for (let y = d.keyY0; y <= d.keyY1 + 1e-6; y += 1) {
        expect(body.intersect(head(y)).volume(), `head at ${y}`).toBeLessThan(1e-3);
        expect(body.intersect(shank(y)).volume(), `shank at ${y}`).toBeLessThan(1e-3);
      }
      // ...and at the top of the slot the lip is in front of it, so it cannot pull out.
      const pullOut = m.Manifold.cylinder(3.2, 4.4, 4.4, 48).translate([0, d.keyY1, 0]);
      expect(body.intersect(pullOut).volume()).toBeGreaterThan(10);
      // The roof over the head chamber is still there.
      const roof = m.Manifold.cylinder(1.5, 3, 3, 32).translate([0, d.keyY1, 8.2]);
      expect(body.intersect(roof).volume()).toBeCloseTo(roof.volume(), 1);
    } finally {
      cleanup();
    }
  });

  it('refuses a face thicker than the movement can clamp', () => {
    const issues = gen.validate!(paramsWith({ faceThickness: 6, maxDial: 4 }));
    expect(issues.some((i) => i.level === 'error')).toBe(true);
  });
});
}
