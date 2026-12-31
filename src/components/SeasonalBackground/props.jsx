// Reusable storybook scenery. Each piece is a small inline SVG whose feet sit on
// the bottom edge of its viewBox, wrapped in <Prop> for placement.
import { useId } from 'react';
import { RIDGES, blob, puffs, seeded, smoothOpen } from './geometry.js';
import './props.css';

const useSvgId = () => useId().replace(/[^\w-]/g, '');

const px = (v) => (typeof v === 'number' ? `${v}px` : v);

/** `bottom` for a prop standing `depth` px behind the actors' standing line. */
export const onGround = (depth = 0) => `calc(var(--stand) + ${depth}px)`;

/**
 * Absolutely placed scenery: `x`/`xm` is the centre in percent and `w`/`wm` the
 * width (px number or CSS length) on desktop/mobile; `only` hides it below ('desktop', 'wide') or above ('mobile')
 * the breakpoints. `anim` names a gentle loop on the body (sway, bob, drift).
 */
export function Prop({ x, xm = x, bottom = '0px', w, wm = w, only, flip, anim, d, delay = 0, z, className, children }) {
  const cls = `sp${only ? ` sp--${only}` : ''}${className ? ` ${className}` : ''}`;
  const style = { '--x': `${x}%`, '--xm': `${xm}%`, '--b': bottom, '--w': px(w), '--wm': px(wm), zIndex: z };
  if (flip) style['--flip'] = -1;
  return (
    <div className={cls} style={style}>
      <div
        className={anim ? `sp__body is-${anim}` : 'sp__body'}
        style={anim ? { '--d': `${d ?? 7}s`, '--dl': `${-delay}s` } : undefined}
      >
        {children}
      </div>
    </div>
  );
}

/** Paints its children inside the named ridge, in that ridge's 1000x100 box. */
export function RidgeArt({ ridge, children }) {
  const id = useSvgId();
  return (
    <svg className="sp-ridge-art" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
      <clipPath id={`rc${id}`}>
        <path d={RIDGES[ridge].face} clipRule="evenodd" />
      </clipPath>
      <g clipPath={`url(#rc${id})`}>{children}</g>
    </svg>
  );
}

/**
 * Shades a ridge as if lit from the upper left: a shifted copy of the ridge,
 * clipped to the ridge, leaves a lit rim along its crest.
 */
export function HillShade({ ridge, color, opacity = 0.2, dx = 18, dy = 7, children }) {
  return (
    <RidgeArt ridge={ridge}>
      <path d={RIDGES[ridge].fill} transform={`translate(${dx} ${dy})`} fill={color} opacity={opacity} />
      {children}
    </RidgeArt>
  );
}

/** Bands that follow a ridge's contour, like rows of crops on a hillside. */
export function Contours({ ridge, colors, step = 7, opacity = 0.5 }) {
  return (
    <RidgeArt ridge={ridge}>
      {colors.map((c, i) => (
        <path key={i} d={RIDGES[ridge].fill} transform={`translate(0 ${(i + 1) * step})`} fill={c} opacity={opacity} />
      ))}
    </RidgeArt>
  );
}

/* ---------- sky ---------- */

// Clouds are a union of puffs on a rounded base; shade and light are clipped to it.
const CLOUDS = [
  { base: [18, 54, 184, 28], puffs: [[50, 56, 26], [88, 42, 32], [130, 40, 30], [166, 54, 24], [110, 58, 22]] },
  { base: [26, 52, 150, 26], puffs: [[56, 52, 22], [92, 40, 28], [128, 46, 24], [152, 56, 17]] },
  { base: [16, 48, 120, 22], puffs: [[40, 48, 18], [68, 37, 22], [98, 44, 18], [120, 53, 13]] },
];

function CloudShape({ c }) {
  const [x, y, w, h] = c.base;
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx={h / 2} />
      {c.puffs.map(([cx, cy, r]) => (
        <circle key={cx} cx={cx} cy={cy} r={r} />
      ))}
    </>
  );
}

export function Cloud({ shape = 0, body = '#fdf9ff', shade = '#e3d8f0', light = '#ffffff' }) {
  const id = useSvgId();
  const c = CLOUDS[shape];
  return (
    <svg viewBox="0 0 220 90" aria-hidden="true">
      <clipPath id={`cl${id}`}>
        <CloudShape c={c} />
      </clipPath>
      <g clipPath={`url(#cl${id})`}>
        <rect width="220" height="90" fill={shade} />
        <g fill={body} transform="translate(-4 -8)">
          <CloudShape c={c} />
        </g>
        {c.puffs.map(([cx, cy, r]) => (
          <ellipse key={cx} cx={cx - r * 0.34} cy={cy - r * 0.46} rx={r * 0.36} ry={r * 0.26} fill={light} />
        ))}
      </g>
    </svg>
  );
}

/**
 * A cloud crossing the sky. `at` (0..1) is how far along its journey it starts,
 * which is also where it rests when motion is reduced. Clouds that cross the
 * band where page copy sits should stay pale (`opacity`).
 */
export function DriftCloud({ y, w, wm = w, d = 160, at = 0, opacity, ...cloud }) {
  const style = {
    opacity,
    '--y': y,
    '--w': `${w}px`,
    '--wm': `${wm}px`,
    '--d': `${d}s`,
    '--dl': `${-at * d}s`,
    '--rest': `calc(${at * 100}vw - ${(1 - at) * 110}%)`,
  };
  return (
    <div className="sp-cloud" style={style}>
      <div>
        <Cloud {...cloud} />
      </div>
    </div>
  );
}

// A heavy bank of cloud hanging from the top of the sky, in three layers.
function hanging(depth, count, seed) {
  const rnd = seeded(seed);
  let x = -40;
  let d = `M-40 -10L-40 ${(depth * 0.7).toFixed(1)}`;
  while (x < 1640) {
    const nx = Math.min(1640, x + (1680 / count) * (0.7 + rnd() * 0.6));
    const ny = depth * (0.58 + rnd() * 0.24);
    const r = (nx - x) * (0.55 + rnd() * 0.1);
    d += `A${r.toFixed(1)} ${(r * 0.78).toFixed(1)} 0 0 0 ${nx.toFixed(1)} ${ny.toFixed(1)}`;
    x = nx;
  }
  return `${d}L1640 -10Z`;
}
const BANK = [hanging(178, 9, 21), hanging(132, 12, 22), hanging(84, 15, 23)];

export function CloudBank({ tones = ['#7f8bab', '#97a2bf', '#b1bbd2'], rim = '#c9d0e1' }) {
  return (
    <div className="sp-bank">
      <svg viewBox="0 0 1600 200" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
        {BANK.map((d, i) => (
          <path key={i} d={d} fill={tones[i]} />
        ))}
        <path d={BANK[2]} fill="none" stroke={rim} strokeWidth="2" opacity="0.6" />
      </svg>
    </div>
  );
}

/** Positions sky things (sun, birds) by their centre; `xm`/`ym` apply on mobile. */
export function SkyAt({ x, y, xm = x, ym = y, w, wm = w, children }) {
  return (
    <div className="sp-sky" style={{ '--x': x, '--y': y, '--xm': xm, '--ym': ym, '--w': w, '--wm': wm }}>
      {children}
    </div>
  );
}

/** A glowing disc with a soft halo; `rays` adds slowly turning summer rays. */
export function Sun({ core = '#fff6d8', rim = '#ffe3a6', halo = 'rgba(255, 236, 190, 0.75)', rays }) {
  const id = useSvgId();
  return (
    <div className="sp-sun" style={{ '--halo': halo }}>
      {rays && (
        <svg className="sp-sun__rays" viewBox="-100 -100 200 200" aria-hidden="true">
          {Array.from({ length: 14 }, (_, i) => (
            <path
              key={i}
              d="M-5 -42L0 -92L5 -42Z"
              fill={rays}
              opacity={i % 2 ? 0.5 : 0.85}
              transform={`rotate(${(i * 360) / 14})`}
            />
          ))}
        </svg>
      )}
      <svg className="sp-sun__disc" viewBox="-50 -50 100 100" aria-hidden="true">
        <defs>
          <radialGradient id={`sg${id}`} cx="0.4" cy="0.38" r="0.7">
            <stop offset="0" stopColor={core} />
            <stop offset="1" stopColor={rim} />
          </radialGradient>
        </defs>
        <circle r="46" fill={`url(#sg${id})`} />
        <path d="M-30 -14C-26 -28 -12 -36 2 -36" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/* ---------- trees ---------- */

/* Distant, tiny versions: few shapes, two tones, readable at 12-30px. */
const TINY = {
  round: [blob(10.6, 13, 9.4, 8.2, 3, 0.1, 8), blob(9.2, 11.6, 7.6, 6.8, 4, 0.1, 8)],
  tall: [blob(10, 12, 6.5, 11, 5, 0.05, 7), blob(8.8, 10.6, 5, 9, 6, 0.05, 7)],
};

export function TinyTree({ crown = '#9cc98a', shade = '#7fb06e', trunk = '#8d7267', tall }) {
  const [back, front] = TINY[tall ? 'tall' : 'round'];
  return (
    <svg viewBox="0 0 20 30" aria-hidden="true">
      <path d="M9.2 30V18h1.6v12Z" fill={trunk} />
      <path d={back} fill={shade} />
      <path d={front} fill={crown} />
    </svg>
  );
}

export function TinyPine({ body = '#6f8f93', shade = '#58777c', snow }) {
  return (
    <svg viewBox="0 0 16 30" aria-hidden="true">
      <path d="M8 1L14 13H11L15.5 24H9V30H7V24H0.5L5 13H2Z" fill={body} />
      <path d="M8 1L14 13H11L15.5 24H8Z" fill={shade} />
      {snow && <path d="M8 1L10.6 6.4Q8 7.6 5.4 6.4ZM4.2 14Q8 15.4 11.8 14L12.8 16Q8 17.6 3.2 16ZM2.4 24.6Q8 26.4 13.6 24.6L14.6 26Q8 28 1.4 26Z" fill={snow} />}
    </svg>
  );
}

export function TinyHouse({ wall = '#f3e1cf', roof = '#c97a6c', window = '#f6d68a', snow }) {
  return (
    <svg viewBox="0 0 30 24" aria-hidden="true">
      <path d="M4 11H26V24H4Z" fill={wall} />
      <path d="M17 11H26V24H17Z" fill="#000" opacity="0.08" />
      <path d="M1.5 12L15 2L28.5 12Z" fill={snow ?? roof} />
      {snow && <path d="M1.5 12L15 2L28.5 12L27 13.5Q15 10 3 13.5Z" fill={roof} opacity="0.5" />}
      <path d="M20 3H23V8L20 6Z" fill={roof} />
      <rect x="8" y="15" width="4" height="4" rx="0.6" fill={window} />
      <rect x="19" y="15" width="4" height="4" rx="0.6" fill={window} />
    </svg>
  );
}

function canopy(spec, seed) {
  let shade = '';
  let mid = '';
  let light = '';
  spec.forEach(([cx, cy, r], i) => {
    shade += blob(cx + 5, cy + 8, r * 1.03, r * 0.95, seed + i * 7);
    mid += blob(cx, cy, r, r * 0.93, seed + i * 7 + 1);
    if (cy < 100) light += blob(cx - r * 0.36, cy - r * 0.42, r * 0.32, r * 0.22, seed + i * 7 + 2, 0.18);
  });
  return { shade, mid, light };
}

function scatter(spec, count, seed) {
  const rnd = seeded(seed);
  const out = [];
  while (out.length < count) {
    const [cx, cy, r] = spec[Math.floor(rnd() * spec.length)];
    const a = rnd() * Math.PI * 2;
    const k = Math.sqrt(rnd()) * r * 0.82;
    out.push([Math.round(cx + Math.cos(a) * k), Math.round(cy + Math.sin(a) * k * 0.9), 1.6 + rnd() * 1.8]);
  }
  return out;
}

const ROUND = [[100, 64, 46], [58, 96, 38], [142, 94, 40], [80, 126, 34], [122, 128, 34], [100, 100, 42], [66, 64, 28], [136, 60, 30]];
const BLOSSOM = [[100, 58, 42], [58, 76, 34], [144, 74, 36], [28, 104, 24], [172, 100, 26], [74, 108, 34], [126, 108, 36], [100, 90, 40], [50, 50, 22], [150, 46, 24]];

const TREE_SHAPES = {
  round: {
    ...canopy(ROUND, 11),
    trunk: 'M88 238C94 220 95 196 93 172C91 158 82 148 70 140L75 134C87 141 95 149 99 158C100 142 99 128 96 114L105 112C108 128 108 144 106 158C112 148 122 140 134 135L138 141C126 148 116 160 113 176C111 200 113 222 118 238Z',
    trunkLight: 'M93 232C97 214 98 192 96 172C95 164 92 158 88 153C95 158 99 166 100 176C101 196 99 216 96 232Z',
    branches: '',
    dots: scatter(ROUND, 26, 3),
  },
  blossom: {
    ...canopy(BLOSSOM, 41),
    trunk: 'M86 238C93 218 95 196 92 176C88 158 72 140 52 128L56 121C76 130 90 143 98 158C99 140 96 120 88 102L97 98C106 116 109 138 107 156C116 138 132 124 152 116L156 123C136 133 120 148 113 170C109 196 112 220 120 238Z',
    trunkLight: 'M92 232C96 212 98 192 95 174C93 164 88 156 80 148C92 154 99 164 100 176C102 196 99 216 95 232Z',
    branches: 'M60 126C48 120 40 110 36 100M150 118C162 112 170 104 172 96M92 100C86 88 84 78 86 66M108 112C116 98 126 90 136 84',
    dots: scatter(BLOSSOM, 34, 9),
  },
};

const MANGOES = [[66, 124, -12], [118, 140, 8], [142, 112, -6], [90, 104, 14], [54, 92, 6], [130, 80, -10], [100, 132, 0]];

/**
 * A layered canopy tree. `shape` is 'round' or 'blossom'; `fruit="mango"` hangs
 * mangoes; `dot` sprinkles little blossoms (or raindrop glints) over the crown.
 */
export function Tree({
  shape = 'round',
  shade = '#5d9150',
  mid = '#7fb069',
  light = '#a6cf86',
  line = '#40703a',
  trunk = '#7b5646',
  trunkLight = '#9c7262',
  dot,
  dotCore,
  dotSize = 1,
  fruit,
}) {
  const s = TREE_SHAPES[shape];
  return (
    <svg viewBox="0 0 200 240" aria-hidden="true">
      <ellipse className="sp-shadow" cx="102" cy="237" rx="62" ry="6" />
      <path d={s.trunk} fill={trunk} />
      <path d={s.trunkLight} fill={trunkLight} />
      <path d={s.shade} fill={shade} stroke={line} strokeWidth="1.6" strokeOpacity="0.45" />
      <path d={s.mid} fill={mid} />
      {s.branches && <path d={s.branches} fill="none" stroke={trunk} strokeWidth="3" strokeLinecap="round" />}
      <path d={s.light} fill={light} />
      {dot && s.dots.map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r * dotSize} fill={dot} />
          {dotCore && <circle cx={x} cy={y} r={r * 0.38} fill={dotCore} />}
        </g>
      ))}
      {fruit === 'mango' && MANGOES.map(([x, y, rot], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
          <path d="M0 -10C0 -14 2 -16 4 -17" stroke="#4d7a31" strokeWidth="1.6" fill="none" />
          <path d="M1 -14C6 -18 12 -16 14 -13C9 -11 5 -11 1 -14Z" fill="#5f9a3c" />
          <ellipse rx="7" ry="9.5" fill="#f7b538" />
          <path d="M3 -8C8 -5 8 4 3 9C6 2 6 -3 3 -8Z" fill="#ef8a3e" />
          <ellipse cx="-2.6" cy="-3.5" rx="1.8" ry="3" fill="#ffe08a" />
        </g>
      ))}
    </svg>
  );
}

/* Snowy or plain pine: stacked scalloped tiers, light left and shaded right. */
const PINE_TIERS = [[96, 198, 56], [64, 152, 46], [34, 110, 36], [8, 68, 26]];

function scallops(xFrom, xTo, y, n, depth) {
  let d = '';
  for (let k = 0; k < n; k++) {
    const x0 = xFrom + ((xTo - xFrom) * k) / n;
    const x1 = xFrom + ((xTo - xFrom) * (k + 1)) / n;
    d += `Q${(x0 + x1) / 2} ${y + depth} ${x1} ${y}`;
  }
  return d;
}

const PINE = PINE_TIERS.map(([yt, yb, hw], i) => {
  const h = yb - yt;
  const side = (dir) => `C${60 + dir * hw * 0.25} ${yt + h * 0.32} ${60 + dir * hw * 0.68} ${yb - h * 0.3} ${60 + dir * hw} ${yb}`;
  const tier = `M60 ${yt}${side(1)}${scallops(60 + hw, 60 - hw, yb, 4, 8)}C${60 - hw * 0.68} ${yb - h * 0.3} ${60 - hw * 0.25} ${yt + h * 0.32} 60 ${yt}Z`;
  const dark = `M60 ${yt}${side(1)}${scallops(60 + hw, 60, yb, 2, 8)}C${64} ${yb - h * 0.4} ${63} ${yt + h * 0.4} 60 ${yt}Z`;
  const rnd = seeded(i * 13 + 5);
  const top = [];
  for (let k = 0; k <= 6; k++) top.push([60 + hw * 0.96 - (hw * 1.92 * k) / 6, yb - 9 - rnd() * 5]);
  const snow = `M${60 - hw * 0.98} ${yb + 1}${scallops(60 - hw * 0.98, 60 + hw * 0.98, yb + 1, 4, 7)}L${top[0][0]} ${top[0][1]}${smoothOpen(top).replace(/^M[^C]+/, '')}Z`;
  return { tier, dark, snow };
});
const PINE_CAP = 'M60 5C64 8 71 16 75 24Q70 27 65 24Q60 29 54 25Q48 27 45 24C49 16 56 8 60 5Z';

export function Pine({ snow = true, dark = '#2f5548', mid = '#46776a', trunk = '#6b4b3e', snowShade = '#c5cbe8' }) {
  return (
    <svg viewBox="0 0 120 232" aria-hidden="true">
      <ellipse className="sp-shadow" cx="62" cy="229" rx="44" ry="5" />
      <path d="M53 196L55 230L66 230L68 196Z" fill={trunk} />
      {PINE.map((t, i) => (
        <g key={i}>
          <path d={t.tier} fill={mid} />
          <path d={t.dark} fill={dark} />
          {snow && (
            <>
              <path d={t.snow} fill={snowShade} transform="translate(0 3)" />
              <path d={t.snow} fill="#fff" />
            </>
          )}
        </g>
      ))}
      {snow && <path d={PINE_CAP} fill="#fff" />}
    </svg>
  );
}

/* ---------- small growing things ---------- */

const BLADES = (() => {
  const rnd = seeded(77);
  const make = (count, minH, maxH) => {
    let d = '';
    for (let i = 0; i < count; i++) {
      const x = rnd() * 1640 - 20;
      const h = minH + rnd() * (maxH - minH);
      const w = 4 + rnd() * 5;
      const lean = (rnd() - 0.4) * h * 0.55;
      d += `M${(x - w).toFixed(1)} 62Q${(x + lean * 0.3).toFixed(1)} ${(62 - h * 0.6).toFixed(1)} ${(x + lean).toFixed(1)} ${(62 - h).toFixed(1)}Q${(x + lean * 0.4 + w * 0.3).toFixed(1)} ${(62 - h * 0.45).toFixed(1)} ${(x + w).toFixed(1)} 62Z`;
    }
    return d;
  };
  return { back: make(230, 16, 40), front: make(170, 8, 26) };
})();

/** Full-width grass fringe; keeps its proportions and crops at the sides. */
export function GrassFringe({ back = 'var(--ground-deep)', front = 'var(--ground)', base = front }) {
  return (
    <svg className="sp-fringe" viewBox="0 0 1600 60" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d={BLADES.back} fill={back} />
      <path d={BLADES.front} fill={front} />
      <path d="M-20 60Q400 52 800 58T1620 56V62H-20Z" fill={base} />
    </svg>
  );
}

// Ground texture: dots grow and thin out toward the front, like a field in perspective.
const SPECKS = (() => {
  const rnd = seeded(101);
  const dots = ['', '', '', ''];
  let marks = '';
  for (let i = 0; i < 360; i++) {
    const x = rnd() * 1600;
    const y = 6 + Math.pow(rnd(), 0.8) * 90;
    const r = 0.7 + (y / 100) * 2.1;
    dots[i % 4] += `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(2 * r).toFixed(1)} 0a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(-2 * r).toFixed(1)} 0`;
  }
  for (let i = 0; i < 220; i++) {
    const x = rnd() * 1600;
    const y = 8 + rnd() * 88;
    const h = 2 + (y / 100) * 7;
    marks += `M${x.toFixed(1)} ${y.toFixed(1)}l${(-h * 0.35).toFixed(1)} ${(-h).toFixed(1)}M${(x + 3).toFixed(1)} ${y.toFixed(1)}l${(h * 0.2).toFixed(1)} ${(-h * 1.1).toFixed(1)}`;
  }
  return { dots, marks };
})();

/** Sprinkles of colour and little grass marks across the ground band. */
export function Speckles({ colors = [], mark, opacity = 1 }) {
  return (
    <svg className="sp-speckles" viewBox="0 0 1600 100" preserveAspectRatio="xMidYMax slice" opacity={opacity} aria-hidden="true">
      {mark && <path d={SPECKS.marks} stroke={mark} strokeWidth="1.4" strokeLinecap="round" fill="none" />}
      {colors.map((c, i) => c && <path key={i} d={SPECKS.dots[i]} fill={c} />)}
    </svg>
  );
}

const TUFT = 'M4 24Q6 12 2 4Q10 12 12 24ZM10 24Q12 8 18 0Q16 12 18 24ZM16 24Q22 10 30 6Q24 14 24 24ZM22 24Q28 16 36 14Q30 18 30 24Z';
export function Tuft({ fill = 'var(--ground-deep)' }) {
  return (
    <svg viewBox="0 0 38 25" aria-hidden="true">
      <path d={TUFT} fill={fill} />
    </svg>
  );
}

function Bloom({ kind, color, shade, light, center }) {
  if (kind === 'tulip') {
    return (
      <g>
        <path d="M-9 -8C-10 4 -5 10 0 10C5 10 10 4 9 -8L4 -3L0 -11L-4 -3Z" fill={shade} />
        <path d="M-8 -8C-8 3 -4 9 0 9C2 6 3 0 0 -11L-4 -3Z" fill={color} />
        <path d="M-5 -3C-5 2 -3 5 -1 6" stroke={light} strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </g>
    );
  }
  if (kind === 'puff') {
    return (
      <g>
        <circle cx="3" cy="2" r="9" fill={shade} />
        <circle cx="-3" cy="-2" r="5.5" fill={color} />
        <circle cx="4" cy="-3" r="5" fill={color} />
        <circle cx="0" cy="3" r="5" fill={color} />
        <circle cx="-4" cy="-4" r="2" fill={light} />
        <circle cx="3" cy="-5" r="1.6" fill={light} />
      </g>
    );
  }
  // daisy-like: petals around a centre
  return (
    <g>
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse key={i} cx="0" cy="-6" rx="3" ry="6" fill={i % 2 ? shade : color} transform={`rotate(${i * 45})`} />
      ))}
      <circle r="3.6" fill={center} />
      <circle cx="-1" cy="-1" r="1.2" fill={light} />
    </g>
  );
}

/**
 * A little patch of flowers, each stem swaying on its own.
 * `flowers` = [[x, height, kind, color, shade], ...] in a 0..`width` x 80 box.
 */
export function FlowerPatch({ width = 80, flowers, stem = '#5f9a4c', leaf = '#79b464', light = '#fff6fa', center = '#f6c445' }) {
  return (
    <svg viewBox={`0 0 ${width} 80`} aria-hidden="true">
      <ellipse className="sp-shadow" cx={width / 2} cy="78" rx={width * 0.42} ry="3" />
      {flowers.map(([x, h, kind, color, shade], i) => (
        <g key={i} className="sp-stem" style={{ '--d': `${4 + (i % 3) * 1.3}s`, '--dl': `${-i * 0.9}s` }}>
          <path d={`M${x} 79Q${x + (i % 2 ? 3 : -3)} ${79 - h * 0.5} ${x} ${79 - h}`} stroke={stem} strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d={`M${x} ${79 - h * 0.35}q${i % 2 ? 9 : -9} -4 ${i % 2 ? 11 : -11} -13q${i % 2 ? -7 : 7} 3 ${i % 2 ? -11 : 11} 9Z`} fill={leaf} />
          <g transform={`translate(${x} ${79 - h})`}>
            <Bloom kind={kind} color={color} shade={shade} light={light} center={center} />
          </g>
        </g>
      ))}
    </svg>
  );
}

export function Butterfly({ wing = '#f6a6c1', wingShade = '#e17ea1', spot = '#fff3c8', body = '#5b4152' }) {
  return (
    <svg viewBox="-20 -16 40 32" aria-hidden="true">
      <g className="sp-wing sp-wing--l">
        <path d="M-1 -1C-8 -14 -19 -14 -18 -5C-17 2 -8 2 -1 0Z" fill={wing} />
        <path d="M-1 1C-8 2 -15 6 -12 12C-9 15 -3 9 -1 2Z" fill={wingShade} />
        <circle cx="-11" cy="-6" r="2.4" fill={spot} />
      </g>
      <g className="sp-wing sp-wing--r">
        <path d="M1 -1C8 -14 19 -14 18 -5C17 2 8 2 1 0Z" fill={wing} />
        <path d="M1 1C8 2 15 6 12 12C9 15 3 9 1 2Z" fill={wingShade} />
        <circle cx="11" cy="-6" r="2.4" fill={spot} />
      </g>
      <ellipse rx="1.6" ry="7" fill={body} />
      <path d="M-1 -6Q-4 -12 -6 -13M1 -6Q4 -12 6 -13" stroke={body} strokeWidth="0.8" fill="none" />
    </svg>
  );
}

/** A butterfly wandering a looping path around its spot. */
export function Flutter({ x, xm = x, bottom, size = 30, sizeM = 24, delay = 0, d = 16, only, ...colors }) {
  return (
    <div
      className={`sp-flutter${only ? ` sp--${only}` : ''}`}
      style={{ '--x': `${x}%`, '--xm': `${xm}%`, '--b': bottom, '--w': `${size}px`, '--wm': `${sizeM}px`, '--d': `${d}s`, '--dl': `${-delay}s` }}
    >
      <Butterfly {...colors} />
    </div>
  );
}

export function Sunflower() {
  return (
    <svg viewBox="0 0 64 170" aria-hidden="true">
      <path d="M32 168C30 130 34 96 32 50" stroke="#4f8a37" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M32 120C22 108 8 108 2 114C10 124 24 126 32 120Z" fill="#5d9a40" />
      <path d="M32 98C42 86 56 86 62 92C54 102 40 104 32 98Z" fill="#6fae4b" />
      <path d="M32 98C42 92 52 91 60 92" stroke="#4f8a37" strokeWidth="1" fill="none" />
      <g transform="translate(32 36)">
        {Array.from({ length: 16 }, (_, i) => (
          <ellipse key={i} cy="-17" rx="5.2" ry="11" fill={i % 2 ? '#f0a51c' : '#f8c537'} transform={`rotate(${i * 22.5 + (i % 2 ? 11 : 0)})`} />
        ))}
        <circle r="11.5" fill="#7a4a24" />
        <circle r="8" fill="#5c3518" />
        <path d="M-6 -3l2 2m3-4l2 2m-8 6l2 2m6 -1l2 2m-1-8l2 2" stroke="#8a5a2e" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M-7 -6C-4 -9 0 -10 3 -9" stroke="#a87440" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/* ---------- houses and things people made ---------- */

export function Cottage({
  wall = '#ecb893',
  wallShade = '#d0906f',
  timber = '#8b5a44',
  door = '#8f5c46',
  roofShade = '#c7cce8',
  glow = '#ffd479',
}) {
  const id = useSvgId();
  return (
    <svg viewBox="0 0 180 172" aria-hidden="true">
      <defs>
        <radialGradient id={`ch${id}`}>
          <stop offset="0" stopColor="#ffc56b" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffc56b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`cr${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.45" stopColor="#ffffff" />
          <stop offset="1" stopColor={roofShade} />
        </linearGradient>
      </defs>
      <ellipse className="sp-shadow" cx="96" cy="168" rx="86" ry="6" />
      {/* side wall and front gable wall */}
      <path d="M118 84L168 80L170 164L118 166Z" fill={wallShade} />
      <path d="M30 88L75 34L122 88L122 166L30 166Z" fill={wall} />
      <path d="M30 88L75 34L84 44L40 92L40 166L30 166Z" fill="#f6cfaf" opacity="0.6" />
      <path d="M118 128L170 126" stroke={timber} strokeWidth="2" opacity="0.4" />
      {/* chimney */}
      <path d="M140 20L156 19L157 56L140 58Z" fill="#b86b5a" />
      <path d="M150 20L156 19L157 56L150 57Z" fill="#9c5647" />
      <path d="M137 21Q138 13 148 13Q158 12 160 20Q156 24 148 22Q141 25 137 21Z" fill="#fff" />
      {/* side roof covered in snow */}
      <path d="M75 30L140 26L178 88Q170 96 160 90Q150 98 140 91Q130 98 122 92Z" fill={`url(#cr${id})`} />
      <path d="M140 26L178 88Q170 96 160 90L130 34Z" fill={roofShade} opacity="0.35" />
      <path d="M130 93q2 8 0 12M150 94q2 6 0 9M168 92q2 7 0 10" stroke="#e6ecfb" strokeWidth="3" strokeLinecap="round" />
      {/* snow trim along the gable */}
      <path d="M20 94Q16 86 24 82L75 24L82 30L30 90Q28 98 20 94Z" fill={roofShade} />
      <path d="M18 90Q14 82 22 79L73 22Q77 18 81 22L126 82Q130 90 122 92L76 32L28 88Q26 95 18 90Z" fill="#fff" />
      {/* windows */}
      <g className="sp-glow">
        <circle cx="47" cy="117" r="22" fill={`url(#ch${id})`} />
        <circle cx="104" cy="117" r="22" fill={`url(#ch${id})`} />
        <circle cx="144" cy="110" r="22" fill={`url(#ch${id})`} />
        <circle cx="75" cy="66" r="14" fill={`url(#ch${id})`} />
      </g>
      {[[38, 106], [95, 106]].map(([x, y]) => (
        <g key={x}>
          <rect x={x - 2} y={y - 2} width="22" height="26" rx="3" fill={timber} />
          <rect x={x} y={y} width="18" height="22" rx="2" fill={glow} />
          <path d={`M${x + 9} ${y}v22M${x} ${y + 11}h18`} stroke={timber} strokeWidth="2" />
          <path d={`M${x - 3} ${y + 25}q12 -4 24 0q-2 4 -12 3q-10 1 -12 -3z`} fill="#fff" />
        </g>
      ))}
      <path d="M134 99L155 98L155 122L134 123Z" fill={timber} />
      <path d="M136 101L153 100L153 120L136 121Z" fill={glow} />
      <path d="M144.5 100.5v20M136 111h17" stroke={timber} strokeWidth="1.8" />
      <circle cx="75" cy="66" r="9" fill={timber} />
      <circle cx="75" cy="66" r="7" fill={glow} />
      <path d="M68 66h14M75 59v14" stroke={timber} strokeWidth="1.6" />
      {/* door with a wreath */}
      <path d="M64 166V136Q64 124 76 124Q88 124 88 136V166Z" fill={door} />
      <path d="M67 166V137Q67 128 76 127" stroke="#a8705a" strokeWidth="2" fill="none" />
      <circle cx="84" cy="148" r="1.6" fill="#f3c96b" />
      <circle cx="76" cy="138" r="6" fill="none" stroke="#4f7a5a" strokeWidth="3" />
      <circle cx="76" cy="143.5" r="1.8" fill="#d9536a" />
      {/* snow drifts against the walls */}
      <path d={puffs(18, 176, 168, 12, 9, 4)} fill={roofShade} />
      <path d={puffs(16, 174, 167, 9, 9, 8)} fill="#fff" />
    </svg>
  );
}

/** Smoke curling from a chimney at `x`/`top` percent of its prop. */
export function Smoke({ x, top }) {
  return (
    <span className="sp-smoke" style={{ left: `${x}%`, top: `${top}%` }} aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}

export function Puddle({ water = '#b9c5de', deep = '#8f9bbb', rim = '#5f6b88', glint = '#eef2fb', ripples = 2 }) {
  const id = useSvgId();
  return (
    <div className="sp-puddle">
      <svg viewBox="0 0 200 40" aria-hidden="true">
        <defs>
          <linearGradient id={`pw${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={deep} />
            <stop offset="0.7" stopColor={water} />
          </linearGradient>
        </defs>
        <path d={blob(100, 21, 96, 17, 31, 0.07)} fill={rim} opacity="0.45" />
        <path d={blob(100, 20, 92, 15, 32, 0.06)} fill={`url(#pw${id})`} />
        <path d="M40 16Q80 12 118 15M70 25Q110 22 150 25" stroke={glint} strokeWidth="2.2" strokeLinecap="round" opacity="0.8" fill="none" />
      </svg>
      {Array.from({ length: ripples }, (_, i) => (
        <i key={i} className="sp-ripple" style={{ left: `${30 + i * 37}%`, '--dl': `${-i * 1.3}s` }} />
      ))}
    </div>
  );
}

/** Broad, glossy leaves fanning from one root: the lush monsoon plant. */
const LEAF = 'M0 0C-17 -14 -21 -46 0 -66C21 -46 17 -14 0 0Z';
export function LeafyPlant({ leaves, dark = '#2f6a4c', mid = '#4f9466', light = '#8fcf9c', vein = '#bfe6c4', drop = '#e8f4ff' }) {
  return (
    <svg viewBox="-80 -100 160 102" aria-hidden="true">
      <ellipse className="sp-shadow" cx="0" cy="-1" rx="54" ry="4" />
      {leaves.map(([rot, len, tone], i) => (
        <g key={i} transform={`rotate(${rot}) scale(${len / 66} ${len / 66})`}>
          <path d={LEAF} fill={tone === 0 ? dark : mid} />
          <path d="M0 0C12 -14 15 -46 0 -66C6 -44 5 -16 0 0Z" fill={tone === 0 ? mid : light} opacity="0.7" />
          <path d="M0 -2V-62M0 -20L-9 -30M0 -34L-10 -45M0 -20L9 -30M0 -34L10 -45" stroke={vein} strokeWidth="1.3" strokeOpacity="0.6" fill="none" />
          {i % 2 === 0 && <ellipse cx="-3" cy={-30 - (i % 3) * 8} rx="1.6" ry="2.4" fill={drop} />}
        </g>
      ))}
    </svg>
  );
}
