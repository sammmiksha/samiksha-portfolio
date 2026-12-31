import { Flower, Leaf, BRAID_LOBES, BRAID_END } from '../parts.jsx';

// Spring: pink and lavender floral dress, flowers in the hair, mary-janes.
const PINK = '#f7c3d3';
const PINK_SHADE = '#eba8be';
const PINK_LINE = '#c47f97';
const LILAC = '#cbb4ec';
const LILAC_LINE = '#9a83c8';
const CREAM = '#fffaf3';

const dots = [
  [112, 186],
  [134, 180],
  [126, 200],
  [142, 196],
];
const skirtDots = [
  [104, 232],
  [126, 226],
  [144, 238],
  [92, 254],
  [116, 250],
  [138, 258],
  [158, 254],
];

export const spring = {
  torso: (
    <g>
      <path
        d="M110 157 C 98 158, 89 163, 88 174 C 87 188, 92 202, 96 216 L 146 216 C 150 202, 154 188, 153 174 C 152 164, 143 158, 132 157 Z"
        fill={PINK}
        stroke={PINK_LINE}
        strokeWidth="1.6"
      />
      <path d="M97 166 C 92 178, 93 198, 99 215 L 105 215 C 100 198, 99 180, 102 166 Z" fill={PINK_SHADE} opacity="0.8" />
      {dots.map(([x, y]) => (
        <Flower key={`${x}${y}`} x={x} y={y} r={2.6} fill={LILAC} edge={LILAC_LINE} center={CREAM} />
      ))}
      <path d="M121 160 C 112 159.5, 103 162, 103.5 168 C 106 174, 116 173, 121 165.5 Z" fill={CREAM} stroke={PINK_LINE} strokeWidth="1.3" />
      <path d="M121 160 C 130 159.5, 139.5 161, 140 167 C 137.5 173, 126.5 172.5, 121 165.5 Z" fill={CREAM} stroke={PINK_LINE} strokeWidth="1.3" />
      <circle cx="121" cy="167" r="2.4" fill={LILAC} stroke={LILAC_LINE} strokeWidth="1" />
    </g>
  ),
  skirt: (
    <g>
      <path
        d="M98 208 L 144 208 C 152 226, 162 246, 170 264 Q 166 270 160 268 Q 155 274 148 270 Q 142 275 135 271 Q 128 275 121 271 Q 114 275 107 271 Q 100 275 94 270 Q 87 273 82 268 Q 76 270 73 264 C 81 246, 90 226, 98 208 Z"
        fill={PINK}
        stroke={PINK_LINE}
        strokeWidth="1.6"
      />
      <path d="M99 212 C 92 230, 84 248, 76 263 Q 80 268 84 266 C 90 250, 98 230, 104 212 Z" fill={PINK_SHADE} opacity="0.8" />
      <path d="M112 214 C 108 232, 104 250, 102 268 M 132 214 C 136 232, 142 250, 146 268" fill="none" stroke={PINK_LINE} strokeWidth="1" opacity="0.45" />
      {skirtDots.map(([x, y], i) => (
        <Flower
          key={`${x}${y}`}
          x={x}
          y={y}
          r={i % 2 ? 3 : 2.6}
          rot={i * 17}
          fill={i % 3 ? LILAC : CREAM}
          edge={i % 3 ? LILAC_LINE : PINK_LINE}
          center={i % 3 ? CREAM : '#f6d77a'}
        />
      ))}
      <path
        d="M75 262 Q 80 267 84 264.5 Q 89 270 95 266.5 Q 101 271 107 267.5 Q 114 271 121 267.5 Q 128 271 135 267.5 Q 142 271 148 266.5 Q 155 270 160 264.5 Q 165 267 169 262"
        fill="none"
        stroke={CREAM}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M96 204 L 147 204 L 146.4 214 L 96.6 214 Z" fill={LILAC} stroke={LILAC_LINE} strokeWidth="1.3" />
      <path d="M97 209 C 90 202, 84 204, 86 210 C 84 216, 90 217, 97 209 Z" fill={LILAC} stroke={LILAC_LINE} strokeWidth="1.2" />
      <path d="M95 210 C 92 218, 90 224, 92 230 M 97 210 C 98 218, 98 224, 96 229" fill="none" stroke={LILAC_LINE} strokeWidth="2.2" strokeLinecap="round" />
    </g>
  ),
  upper: (
    <g>
      <path
        d="M86 171 C 85 162, 105.5 160, 105 170 C 106 180, 104 186, 101.5 189 Q 95.5 192.5 89.5 189 C 87 186, 86 179, 86 171 Z"
        fill={PINK}
        stroke={PINK_LINE}
        strokeWidth="1.5"
      />
      <path d="M89 177 C 92 175, 99 175, 103 177" fill="none" stroke={PINK_LINE} strokeWidth="0.9" opacity="0.5" />
      <path d="M89.2 186.4 Q 95.5 190.6 101.8 186.4 L 101.4 190 Q 95.5 194.2 89.6 190 Z" fill={CREAM} stroke={PINK_LINE} strokeWidth="1" />
    </g>
  ),
  shin: (
    <g>
      <path d="M107.4 338 Q 112.5 341 117.6 338 L 117.2 350 L 108.6 350 Z" fill={CREAM} stroke="#d7c3c8" strokeWidth="1" />
      <path d="M107 338.5 Q 109.5 336 112 338.5 Q 114.5 336 117.8 338.5" fill="none" stroke="#e7c9d2" strokeWidth="1.4" strokeLinecap="round" />
    </g>
  ),
  foot: (
    <g>
      <path
        d="M107.4 347 C 105.4 356, 106 364, 112 364 L 125 364 C 130.4 364, 131 358, 126 355.4 C 121.6 353, 118.6 350.6, 117.6 347 Z"
        fill="#8a4868"
        stroke="#5c2c45"
        strokeWidth="1.4"
      />
      <path d="M108 351.6 C 111 352.6, 116 352.6, 119.6 351" fill="none" stroke="#5c2c45" strokeWidth="2" strokeLinecap="round" />
      <circle cx="118.6" cy="351.2" r="1.1" fill="#f6d77a" />
      <path d="M121 357 C 123 356.4, 125 357, 126 358" fill="none" stroke="#fff" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
    </g>
  ),
  braid: (
    <g>
      {[1, 3, 5].map((i, k) => (
        <Flower
          key={i}
          x={BRAID_LOBES[i].x + (k % 2 ? 4 : -4)}
          y={BRAID_LOBES[i].y}
          r={k === 1 ? 4.2 : 3.6}
          fill={k === 1 ? LILAC : CREAM}
          edge={k === 1 ? LILAC_LINE : PINK_LINE}
          rot={k * 20}
        />
      ))}
      <path
        d={`M${BRAID_END[0] - 7} ${BRAID_END[1] - 1} C ${BRAID_END[0] - 12} ${BRAID_END[1] - 6}, ${BRAID_END[0] - 14} ${BRAID_END[1] + 4}, ${BRAID_END[0] - 6} ${BRAID_END[1] + 2} M ${BRAID_END[0] + 7} ${BRAID_END[1] - 1} C ${BRAID_END[0] + 12} ${BRAID_END[1] - 6}, ${BRAID_END[0] + 14} ${BRAID_END[1] + 4}, ${BRAID_END[0] + 6} ${BRAID_END[1] + 2}`}
        fill={PINK}
        stroke={PINK_LINE}
        strokeWidth="1.2"
      />
      <ellipse cx={BRAID_END[0]} cy={BRAID_END[1] + 1} rx="6.6" ry="3.4" fill={PINK} stroke={PINK_LINE} strokeWidth="1.2" />
    </g>
  ),
  hat: (
    <g>
      <Leaf x={156} y={36} rot={-30} s={1.1} />
      <Leaf x={140} y={30} rot={200} s={0.9} />
      <Flower x={150} y={33} r={5.4} fill={PINK} edge={PINK_LINE} />
      <Flower x={162} y={42} r={4.4} fill={CREAM} edge={PINK_LINE} rot={20} />
      <Flower x={140} y={36} r={3.4} fill={LILAC} edge={LILAC_LINE} center={CREAM} rot={10} />
    </g>
  ),
};
