// Shared drawing helpers for the character rig. All art is drawn in the
// absolute 240 x 370 rest-pose space; a Joint re-centres its children on the
// joint so a CSS rotation on the class pivots exactly there.
export function Joint({ x, y, c, children }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={c}>
        <g transform={`translate(${-x} ${-y})`}>{children}</g>
      </g>
    </g>
  );
}

export function Flower({ x, y, r = 4, fill = '#f8c9d8', edge = '#d98fa8', center = '#f6d77a', rot = 0 }) {
  const petals = [0, 72, 144, 216, 288];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {petals.map((a) => (
        <ellipse
          key={a}
          cx="0"
          cy={-r * 0.78}
          rx={r * 0.58}
          ry={r * 0.72}
          transform={`rotate(${a})`}
          fill={fill}
          stroke={edge}
          strokeWidth={r * 0.16}
        />
      ))}
      <circle r={r * 0.42} fill={center} stroke="#d9a94a" strokeWidth={r * 0.1} />
    </g>
  );
}

export function Leaf({ x, y, s = 1, rot = 0, fill = '#9cc79a' }) {
  return (
    <path
      transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}
      d="M0 0 C 3 -3, 8 -3, 10 0 C 8 3, 3 3, 0 0 Z"
      fill={fill}
      stroke="#6f9d6d"
      strokeWidth="0.7"
    />
  );
}

// Near-leg outlines (hip 112.5,252; knee 112.5,305), shared by bare legs and
// leggings. The shin fill has no stroke across the knee so the joint never
// shows a seam; the calf swells softly on the back side.
export const HIP = [112.5, 252];
export const KNEE = [112.5, 305];
export const THIGH =
  'M103.4 252 A 9.1 9.1 0 0 1 121.6 252 C 121.8 270, 120.6 290, 119.2 305 L 105.8 305 C 104.2 290, 103.2 270, 103.4 252 Z';
export const SHIN =
  'M105.8 305 A 6.7 6.7 0 0 1 119.2 305 C 120 318, 118.8 334, 117.4 349 L 108.6 349 C 104.6 334, 103.4 316, 105.8 305 Z';
export const SHIN_SIDES = 'M105.8 305 C 103.4 316, 104.6 334, 108.6 349 M 119.2 305 C 120 318, 118.8 334, 117.4 349';

// Braid: lobes alternating along a cubic from behind the near ear over the
// front of the shoulder.
const B = [
  [84, 134],
  [97, 166],
  [113, 198],
  [113, 236],
];
const lerp = (a, b, t) => a + (b - a) * t;
function bez(t) {
  const u = 1 - t;
  const w = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
  return [0, 1].map((k) => w.reduce((s, wi, i) => s + wi * B[i][k], 0));
}
function tan(t) {
  const u = 1 - t;
  return [0, 1].map(
    (k) => 3 * u * u * (B[1][k] - B[0][k]) + 6 * u * t * (B[2][k] - B[1][k]) + 3 * t * t * (B[3][k] - B[2][k]),
  );
}
const f = (n) => Math.round(n * 10) / 10;

export const BRAID_END = bez(1);
export const BRAID_LOBES = Array.from({ length: 8 }, (_, i) => {
  const t = (i + 0.55) / 8;
  const [x, y] = bez(t);
  const [dx, dy] = tan(t);
  const len = Math.hypot(dx, dy);
  const nx = -dy / len;
  const ny = dx / len;
  const w = lerp(20, 13, t);
  const side = i % 2 ? 1 : -1;
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI - 90;
  return {
    x: f(x + nx * side * w * 0.2),
    y: f(y + ny * side * w * 0.2),
    rot: f(ang - side * 30),
    rx: f(w * 0.36),
    ry: f(w * 0.56),
  };
});
export const BRAID_BACK = (() => {
  const left = [];
  const right = [];
  for (let i = 0; i <= 12; i++) {
    const t = lerp(0.07, 1, i / 12);
    const [x, y] = bez(t);
    const [dx, dy] = tan(t);
    const len = Math.hypot(dx, dy);
    const w = (lerp(17, 11, t) * Math.min(1, 0.55 + t * 4)) / 2;
    left.push(`${f(x - (dy / len) * w)} ${f(y + (dx / len) * w)}`);
    right.push(`${f(x + (dy / len) * w)} ${f(y - (dx / len) * w)}`);
  }
  return `M${left.join(' L')} L${right.reverse().join(' L')} Z`;
})();
export const BRAID_TANGENT_END = (() => {
  const [dx, dy] = tan(1);
  return f((Math.atan2(dy, dx) * 180) / Math.PI - 90);
})();
