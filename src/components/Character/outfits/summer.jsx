import { BRAID_END } from '../parts.jsx';

// Summer: light mint sundress with lemon dots and a coral sash, straw hat, sandals.
const MINT = '#bfeadc';
const MINT_SHADE = '#a5dcc9';
const MINT_LINE = '#6fae98';
const LEMON = '#fff0a0';
const CORAL = '#ff9f8c';
const CORAL_LINE = '#d9705f';
const STRAW = '#f3d48c';
const STRAW_SHADE = '#e2b865';
const STRAW_LINE = '#b88a3e';

const dots = [
  [102, 230], [122, 224], [140, 232], [90, 252], [112, 246], [132, 252], [154, 248], [104, 262], [146, 262],
];

export const summer = {
  torso: (
    <g>
      <path d="M103 176 L 106.5 159 M 139 176 L 135.5 159" stroke={CORAL} strokeWidth="3" strokeLinecap="round" />
      <path
        d="M92 178 C 104 173, 138 172, 151 177 C 152 190, 150 204, 146 216 L 96 216 C 92 204, 90 190, 92 178 Z"
        fill={MINT}
        stroke={MINT_LINE}
        strokeWidth="1.6"
      />
      <path d="M94 180 C 92 192, 94 204, 99 215 L 104 215 C 100 204, 98 192, 99 179 Z" fill={MINT_SHADE} />
      <path d="M93 180 C 104 175.5, 138 174.5, 150.4 179.4" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      <circle cx="114" cy="190" r="1.8" fill={LEMON} stroke="#e7cf62" strokeWidth="0.6" />
      <circle cx="132" cy="186" r="1.8" fill={LEMON} stroke="#e7cf62" strokeWidth="0.6" />
      <circle cx="140" cy="202" r="1.8" fill={LEMON} stroke="#e7cf62" strokeWidth="0.6" />
      <circle cx="120" cy="204" r="1.8" fill={LEMON} stroke="#e7cf62" strokeWidth="0.6" />
    </g>
  ),
  skirt: (
    <g>
      <path
        d="M98 208 L 144 208 C 154 226, 164 244, 172 264 C 160 272, 140 274, 121 273.5 C 102 274, 82 272, 71 264 C 79 244, 88 226, 98 208 Z"
        fill={MINT}
        stroke={MINT_LINE}
        strokeWidth="1.6"
      />
      <path d="M99 212 C 91 230, 83 248, 75 262 L 82 266 C 89 250, 97 230, 104 212 Z" fill={MINT_SHADE} />
      <path d="M114 214 C 110 234, 108 252, 108 272 M 130 214 C 134 234, 138 252, 140 272" fill="none" stroke={MINT_LINE} strokeWidth="1" opacity="0.45" />
      {dots.map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="2.2" fill={LEMON} stroke="#e7cf62" strokeWidth="0.6" />
      ))}
      <path d="M72 263 C 84 270, 104 272.5, 121 272.4 C 140 272.5, 160 270, 171.4 263" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="0.1 5" />
      <path d="M96 204 L 147 204 L 146.4 214 L 96.6 214 Z" fill={CORAL} stroke={CORAL_LINE} strokeWidth="1.3" />
      <path d="M97 209 C 89 201, 82 204, 85 210 C 82 217, 89 218, 97 209 Z" fill={CORAL} stroke={CORAL_LINE} strokeWidth="1.2" />
      <path d="M95 210 C 91 218, 88 225, 89 232 M 97 211 C 97 219, 96 226, 93 231" fill="none" stroke={CORAL_LINE} strokeWidth="2.4" strokeLinecap="round" />
    </g>
  ),
  foot: (
    <g>
      <path d="M106.6 361.6 L 128.4 361.6 C 130 361.6, 130.4 364.6, 128.4 364.6 L 107.4 364.6 C 105.4 364.6, 105.4 361.6, 106.6 361.6 Z" fill="#c98f58" stroke="#8f5e33" strokeWidth="1" />
      <path d="M109 349.6 C 112 351.4, 116 351.4, 118.4 349.4" fill="none" stroke={CORAL} strokeWidth="2" strokeLinecap="round" />
      <path d="M113 354.6 C 117 355.6, 122 356.6, 125.6 358.2" fill="none" stroke={CORAL} strokeWidth="2.4" strokeLinecap="round" />
    </g>
  ),
  braid: (
    <g>
      <ellipse cx={BRAID_END[0]} cy={BRAID_END[1] + 1} rx="6.4" ry="3.2" fill={CORAL} stroke={CORAL_LINE} strokeWidth="1.2" />
      <circle cx={BRAID_END[0] + 5} cy={BRAID_END[1]} r="2.6" fill={LEMON} stroke="#d9bd4c" strokeWidth="0.8" />
    </g>
  ),
  hat: (
    <g transform="rotate(-7 124 50)">
      <ellipse cx="124" cy="52" rx="79" ry="19" fill={STRAW} stroke={STRAW_LINE} strokeWidth="1.8" />
      <ellipse cx="124" cy="52" rx="70" ry="14" fill="none" stroke={STRAW_SHADE} strokeWidth="1.2" strokeDasharray="3 3" />
      <path d="M58 60 C 80 70, 168 70, 192 58" fill="none" stroke={STRAW_SHADE} strokeWidth="1.2" opacity="0.8" />
      <path
        d="M88 50 C 86 24, 102 12, 124 12 C 146 12, 162 24, 160 50 C 140 57, 108 57, 88 50 Z"
        fill={STRAW}
        stroke={STRAW_LINE}
        strokeWidth="1.8"
      />
      <path d="M96 30 C 112 24, 138 24, 154 30 M 92 40 C 110 34, 140 34, 157 40" fill="none" stroke={STRAW_SHADE} strokeWidth="1.1" strokeDasharray="3 2.5" />
      <path d="M140 16 C 150 20, 156 30, 157 40 C 152 30, 146 22, 140 16 Z" fill="#fff4cf" opacity="0.7" />
      <path d="M88.4 43 C 108 50, 140 50, 159.6 43 L 160 51 C 140 58, 108 58, 88 51 Z" fill={CORAL} stroke={CORAL_LINE} strokeWidth="1.3" />
      <path d="M92 48 C 84 40, 76 42, 78 49 C 75 55, 83 58, 92 48 Z" fill={CORAL} stroke={CORAL_LINE} strokeWidth="1.2" />
      <path d="M90 50 C 84 56, 80 62, 76 70 L 81 70 C 84 63, 88 57, 92 51 Z" fill={CORAL} stroke={CORAL_LINE} strokeWidth="1" />
      <circle cx="91" cy="48.6" r="2.6" fill={CORAL_LINE} />
    </g>
  ),
};
