import type { CrossSection, Manifold, ManifoldToplevel } from 'manifold-3d';

/**
 * Rounded rectangle, centred. The corner radius is an exact Clipper2 round
 * offset rather than hand-rolled arcs.
 */
export function roundedRect(
  m: ManifoldToplevel,
  w: number,
  h: number,
  r: number,
  segments = 32,
): CrossSection {
  const radius = Math.max(0, Math.min(r, Math.min(w, h) / 2 - 1e-6));
  if (radius <= 1e-6) return m.CrossSection.square([w, h], true);
  return m.CrossSection.square([w - 2 * radius, h - 2 * radius], true).offset(
    radius,
    'Round',
    2,
    segments,
  );
}

/** Stadium / pill: a rectangle with fully rounded ends. */
export function pill(m: ManifoldToplevel, w: number, h: number, segments = 48): CrossSection {
  return roundedRect(m, w, h, Math.min(w, h) / 2, segments);
}

/** Ellipse, centred, via a scaled circle. */
export function ellipse(
  m: ManifoldToplevel,
  w: number,
  h: number,
  segments = 64,
): CrossSection {
  return m.CrossSection.circle(0.5, segments).scale([w, h]);
}

/** Regular polygon with `sides` vertices on radius `r`. */
export function ngon(m: ManifoldToplevel, r: number, sides: number): CrossSection {
  return m.CrossSection.circle(r, Math.max(3, Math.round(sides)));
}

/**
 * Round the CONCAVE corners of a 2D profile by radius r, and close gaps
 * narrower than 2r. A dilate followed by an erode -- a morphological closing.
 *
 * This offset pair is the project's entire fillet story: Manifold has no 3D
 * fillet, so prismatic parts get their fillets in 2D before extruding.
 *
 * Note the direction. Reversing it (erode then dilate) is an OPENING, which
 * rounds convex corners and eats thin features instead, and the two are easy
 * to confuse: reaching for the wrong one is what silently shrank the cloud and
 * bubble tag outlines out from under their lettering.
 */
export function filletProfile(
  section: CrossSection,
  r: number,
  segments = 24,
): CrossSection {
  if (r <= 1e-6) return section;
  return section.offset(r, 'Round', 2, segments).offset(-r, 'Round', 2, segments);
}

/**
 * A prism with EVERY outside edge rounded by `r`: the 3D opening of
 * `extrude(section, len)` by a ball, built as a sweep.
 *
 * `filletProfile` is the project's whole fillet story and it only reaches the
 * edges that run ALONG the extrusion. The rim where the two end caps meet the
 * sides stays square, and on a part whose entire point is that it looks soft
 * from every angle that rim is most of what you see.
 *
 * Same erode-dilate pair, one dimension up. Erode the section once by `r`;
 * then for each slice a distance x in from an end, dilate that core by
 * sqrt(r^2 - x^2) -- the radius of the ball where it crosses that slice -- and
 * extrude the slice's own thickness. The union is the ball rolled over the
 * whole surface. Stepped by ANGLE rather than by x, so the slices stay even
 * where the sphere turns hardest, and each takes the SMALLER of its two radii
 * so the result is inscribed in the true surface rather than proud of it.
 *
 * `r` has to be under half the section's thinnest limb or the erosion deletes
 * that limb and the dilation never brings it back. Callers clamp; this does not.
 */
export function softPrism(
  m: ManifoldToplevel,
  section: CrossSection,
  len: number,
  r: number,
  steps = 10,
): Manifold {
  if (r <= 1e-6 || len <= 2 * r) return m.Manifold.extrude(section, len);
  const core = section.offset(-r, 'Round', 2, 32);
  const parts: Manifold[] = [
    m.Manifold.extrude(core.offset(r, 'Round', 2, 32), len - 2 * r).translate([0, 0, r]),
  ];
  // Every slice is grown INWARD by a lap before it is unioned. Butted exactly,
  // slice meets slice on a shared plane with no volume either side of it, and
  // the union comes back as one manifold made of several shells -- which slices
  // as a stack of loose discs. Inward is the safe direction to grow: the
  // neighbour there is always the fatter one, so the union is unchanged and
  // only the contact becomes real.
  const lap = Math.min(0.1, r / 20);
  for (let i = 0; i < steps; i++) {
    const x0 = r * Math.sin(((i / steps) * Math.PI) / 2);
    const x1 = r * Math.sin((((i + 1) / steps) * Math.PI) / 2);
    const t = x1 - x0;
    if (t <= 1e-6) continue;
    const g = r * Math.cos((((i + 1) / steps) * Math.PI) / 2);
    const sec = g > 1e-6 ? core.offset(g, 'Round', 2, 32) : core;
    parts.push(m.Manifold.extrude(sec, t + lap).translate([0, 0, r - x1]));
    parts.push(m.Manifold.extrude(sec, t + lap).translate([0, 0, len - r + x0 - lap]));
  }
  return m.Manifold.union(parts);
}

/**
 * Slot: a capsule of overall length `len` and width `w`, centred.
 *
 * The seed rectangle is flat, not `w` tall: a round offset grows BOTH ways, so
 * seeding with a w-tall rectangle produces a capsule 2w wide, and a "4 mm slot"
 * quietly comes out 8 mm across.
 */
export function slot(m: ManifoldToplevel, len: number, w: number, segments = 32): CrossSection {
  const eps = 1e-3;
  const straight = Math.max(eps, len - w);
  return m.CrossSection.square([straight, eps], true).offset(
    Math.max(eps, w / 2 - eps / 2),
    'Round',
    2,
    segments,
  );
}

/**
 * Extrude with a tapered top, e.g. a keycap skirt or a chamfered lip.
 *
 * Exists to keep `scaleTop` away from callers. Its type says `Vec2 | number`,
 * but the JS binding reads a scalar as if it were a Vec2 and gets garbage out
 * of it -- the solid collapses to a near-point instead of tapering, with no
 * error and a perfectly valid-looking manifold at the end of it. Always the
 * pair, never the number.
 */
export function taperedExtrude(
  m: ManifoldToplevel,
  section: CrossSection,
  height: number,
  topScaleX: number,
  topScaleY: number = topScaleX,
): Manifold {
  return m.Manifold.extrude(section, height, 0, 0, [topScaleX, topScaleY]);
}

/**
 * Drop disconnected fragments smaller than `minVolumeMm3`.
 *
 * Trimming a raised feature against the surface it sits on leaves shells of
 * numerically-zero volume wherever the two very nearly coincide. They are the
 * hardest kind of debris to notice: the solid is manifold, its status is clean
 * and its volume is positive -- a billionth of a cubic millimetre of it -- so
 * every check the exporter makes passes and the junk lands in the STL anyway.
 */
export function dropSlivers(
  m: ManifoldToplevel,
  solid: Manifold,
  minVolumeMm3: number,
): Manifold {
  const pieces = solid.decompose();
  if (pieces.length <= 1) return solid;
  const keep = pieces.filter((piece) => piece.volume() >= minVolumeMm3);
  if (keep.length === pieces.length) return solid;
  return keep.length === 0 ? m.Manifold.union([]) : m.Manifold.union(keep);
}

/** Circular-segment count for a radius, from a chord-error budget. */
export function segmentsForRadius(radius: number, chordMm = 0.15): number {
  const n = Math.ceil((2 * Math.PI * Math.max(radius, 0.01)) / chordMm);
  return Math.min(256, Math.max(24, n));
}

/**
 * A prism whose TOP rim is rounded by `r` -- the edge where the top face
 * meets the sides -- and nothing else: the bottom stays flat to stand on, and
 * the corners seen from above keep the outline's own shape.
 *
 * Built in two passes. First a stack: below `len - r` the plain extrusion,
 * above it thin slices, each the section inset by how far a quarter-round of
 * radius r has pulled in at that height. Unlike an erode-dilate, an inset
 * never deletes a limb outright: a stroke narrower than 2r just runs out of
 * width part way up, and its top comes out as a full half-round.
 *
 * A stack alone is a staircase -- a flat ledge and a little wall per slice,
 * and under flat shading every ledge reads as a line. So the second pass
 * puts every vertex in the band back ON the round: its height is set from
 * how far it stands in from the original outline, d, as the quarter-circle
 * z = (len - r) + sqrt(r^2 - (r - d)^2). The walls collapse to nothing, each
 * ledge tilts into a facet of the curve, and a simplify then sweeps out the
 * zero-height triangles the collapsed walls leave (warp does no cleanup) and
 * the extra vertices a refine put on the flat faces.
 */
export function roundedTopPrism(
  m: ManifoldToplevel,
  section: CrossSection,
  len: number,
  r: number,
  opts: { steps?: number; refine?: number } = {},
): Manifold {
  const rr = Math.min(r, len);
  if (rr <= 1e-6) return m.Manifold.extrude(section, len);
  // The slices only have to put rings of vertices at the right insets --
  // stepped by angle, so they bunch up where the round is steep. The warp puts
  // every vertex on the true curve, so a handful is plenty.
  const n = opts.steps ?? Math.max(4, Math.min(8, Math.ceil(rr / 0.15)));
  const z0 = len - rr;
  const parts: Manifold[] = [];
  if (z0 > 1e-6) parts.push(m.Manifold.extrude(section, z0));
  // Slices lap down into the one below so the stack is one solid, not shells
  // touching on shared planes (see softPrism).
  const lap = Math.min(0.05, rr / 20);
  for (let i = 0; i < n; i++) {
    const zA = z0 + rr * Math.sin(((i / n) * Math.PI) / 2);
    const zB = z0 + rr * Math.sin((((i + 1) / n) * Math.PI) / 2);
    const inset = rr - rr * Math.cos((((i + 1) / n) * Math.PI) / 2);
    const sec = section.offset(-inset, 'Round', 2, 32);
    if (sec.isEmpty()) break;
    const base = i > 0 || z0 > 1e-6 ? zA - lap : zA;
    parts.push(m.Manifold.extrude(sec, zB - base).translate([0, 0, base]));
  }

  // The original outline in a uniform grid of cells about r/2 across, for the
  // distance in from it. Numeric keys: this runs once per vertex.
  const segs: number[] = [];
  for (const ring of section.toPolygons()) {
    for (let k = 0; k < ring.length; k++) {
      const a = ring[k]!, b = ring[(k + 1) % ring.length]!;
      segs.push(a[0], a[1], b[0], b[1]);
    }
  }
  const bb = section.bounds();
  const cell = Math.max(0.25, rr / 2);
  const gx0 = bb.min[0] - cell, gy0 = bb.min[1] - cell;
  const nx = Math.ceil((bb.max[0] - gx0) / cell) + 2;
  const ny = Math.ceil((bb.max[1] - gy0) / cell) + 2;
  const buckets: number[][] = Array.from({ length: nx * ny }, () => []);
  for (let s = 0; s < segs.length; s += 4) {
    const cx0 = Math.floor((Math.min(segs[s]!, segs[s + 2]!) - gx0) / cell);
    const cx1 = Math.floor((Math.max(segs[s]!, segs[s + 2]!) - gx0) / cell);
    const cy0 = Math.floor((Math.min(segs[s + 1]!, segs[s + 3]!) - gy0) / cell);
    const cy1 = Math.floor((Math.max(segs[s + 1]!, segs[s + 3]!) - gy0) / cell);
    for (let cx = cx0; cx <= cx1; cx++) for (let cy = cy0; cy <= cy1; cy++) buckets[cy * nx + cx]!.push(s);
  }
  // Nothing in the band stands further in than r, so the search stops there.
  const reach = Math.ceil(rr / cell);
  const inFrom = (x: number, y: number) => {
    const cx = Math.floor((x - gx0) / cell), cy = Math.floor((y - gy0) / cell);
    let best = rr * rr;
    for (let j = Math.max(0, cy - reach); j <= Math.min(ny - 1, cy + reach); j++) {
      for (let i = Math.max(0, cx - reach); i <= Math.min(nx - 1, cx + reach); i++) {
        for (const s of buckets[j * nx + i]!) {
          const ax = segs[s]!, ay = segs[s + 1]!;
          const dx = segs[s + 2]! - ax, dy = segs[s + 3]! - ay;
          const l2 = dx * dx + dy * dy;
          let u = l2 > 0 ? ((x - ax) * dx + (y - ay) * dy) / l2 : 0;
          u = u < 0 ? 0 : u > 1 ? 1 : u;
          const ex = ax + dx * u - x, ey = ay + dy * u - y;
          const d2 = ex * ex + ey * ey;
          if (d2 < best) best = d2;
        }
      }
    }
    return Math.sqrt(best);
  };
  // The stack's ledges are triangulated with long slivers whose corners all
  // sit on one ring -- no vertex inside them to bend onto the round. The
  // rings already sample the curve across the rim, so the refine only has to
  // break those slivers up along it; the simplify merges the flat faces back.
  const refined = m.Manifold.union(parts).refineToLength(opts.refine ?? Math.max(0.4, rr / 2));
  const lifted = refined.warp((v) => {
    if (v[2] <= z0 + 1e-9 || v[2] >= len - 1e-9) return;
    const d = inFrom(v[0], v[1]);
    v[2] = z0 + Math.sqrt(Math.max(0, rr * rr - (rr - d) * (rr - d)));
  });
  return lifted.simplify(0.005);
}
