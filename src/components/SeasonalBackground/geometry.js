// Shape helpers for the hand-drawn scenery. Everything here runs once at module
// load, so the scenery components only ever render precomputed path strings.

/** Deterministic pseudo random numbers, so every visit draws the same world. */
export function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n) => Math.round(n * 10) / 10;

/** Catmull-Rom spline through open points, as cubic Bezier segments. */
function segments(pts) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    out.push([
      p1,
      [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6],
      [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6],
      p2,
    ]);
  }
  return out;
}

export function smoothOpen(pts) {
  const segs = segments(pts);
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
  for (const [, c1, c2, p] of segs) d += `C${r1(c1[0])} ${r1(c1[1])} ${r1(c2[0])} ${r1(c2[1])} ${r1(p[0])} ${r1(p[1])}`;
  return d;
}

export function smoothClosed(pts) {
  const n = pts.length;
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${r1(c1[0])} ${r1(c1[1])} ${r1(c2[0])} ${r1(c2[1])} ${r1(p2[0])} ${r1(p2[1])}`;
  }
  return `${d}Z`;
}

/** A wobbly, slightly irregular ellipse: the basic brush stroke of the scenery. */
export function blob(cx, cy, rx, ry, seed, wobble = 0.12, n = 9) {
  const rnd = seeded(seed);
  const turn = rnd() * Math.PI * 2;
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = turn + (i / n) * Math.PI * 2;
    const k = 1 + (rnd() * 2 - 1) * wobble;
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  return smoothClosed(pts);
}

/** Round mounds along `base` (snow banks, bushes), closed along the base line. */
export function puffs(x0, x1, base, height, count, seed) {
  const rnd = seeded(seed);
  const step = (x1 - x0) / count;
  let x = x0;
  let d = `M${x0} ${base}L${x0} ${r1(base - height * 0.4)}`;
  while (x < x1 - 1) {
    const nx = Math.min(x1, x + step * (0.75 + rnd() * 0.5));
    const ny = nx >= x1 ? base - height * 0.4 : base - height * (0.3 + rnd() * 0.3);
    d += `A${r1((nx - x) * 0.52)} ${r1(height * (0.55 + rnd() * 0.45))} 0 0 1 ${r1(nx)} ${r1(ny)}`;
    x = nx;
  }
  return `${d}L${x1} ${base}Z`;
}

/*
 * Ridges are drawn in a 1000 x 100 box stretched (preserveAspectRatio none) over
 * their layer, so y in that box is a percentage of the layer height. `onRidge`
 * returns the CSS `bottom` that plants a prop exactly on the ridge line.
 */
function ridge(pts) {
  const segs = segments(pts);
  const xs = [];
  const ys = [];
  for (const [p1, c1, c2, p2] of segs) {
    for (let s = 0; s < 24; s++) {
      const t = s / 24;
      const u = 1 - t;
      xs.push(u * u * u * p1[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * p2[0]);
      ys.push(u * u * u * p1[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * p2[1]);
    }
  }
  xs.push(pts.at(-1)[0]);
  ys.push(pts.at(-1)[1]);
  const at = (x) => {
    let i = 1;
    while (i < xs.length - 1 && xs[i] < x) i++;
    const t = (x - xs[i - 1]) / (xs[i] - xs[i - 1] || 1);
    return ys[i - 1] + (ys[i] - ys[i - 1]) * Math.min(1, Math.max(0, t));
  };
  const line = smoothOpen(pts);
  return { line, fill: `${line}L1020 102L-20 102Z`, at };
}

export const RIDGES = {
  // distant hills on the fixed backdrop
  far: ridge([[-20, 46], [90, 30], [230, 40], [380, 18], [540, 36], [700, 24], [860, 38], [1020, 26]]),
  haze: ridge([[-20, 58], [140, 50], [300, 60], [470, 46], [640, 58], [800, 48], [960, 56], [1020, 52]]),
  // rolling hills inside a Scene
  back: ridge([[-20, 36], [130, 20], [320, 34], [520, 13], [720, 31], [880, 18], [1020, 30]]),
  front: ridge([[-20, 52], [110, 46], [280, 38], [460, 54], [640, 45], [790, 37], [940, 50], [1020, 46]]),
  // the top edge of the ground band
  ground: ridge([[-20, 8], [180, 3], [420, 9], [660, 4], [880, 9], [1020, 5]]),
};

// The part of a ridge left visible by the ridge in front of it (clip with evenodd).
RIDGES.far.face = RIDGES.far.fill + RIDGES.haze.fill;
RIDGES.back.face = RIDGES.back.fill + RIDGES.front.fill;
for (const r of Object.values(RIDGES)) r.face ??= r.fill;

/** CSS `bottom` (percent of the ridge layer) for a prop centred at `x` percent. */
export const onRidge = (name, x, sink = 1.2) => `${r1(100 - RIDGES[name].at(x * 10) - sink)}%`;
