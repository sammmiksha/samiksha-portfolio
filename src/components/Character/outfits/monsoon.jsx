import { Joint, BRAID_END } from '../parts.jsx';

// Monsoon: butter-yellow raincoat, hood down, rain boots, lavender umbrella.
const BUTTER = '#ffe08c';
const BUTTER_SHADE = '#f5ca62';
const BUTTER_LINE = '#c39433';
const BUTTON = '#fff6dc';
const LAV = '#c7b3f0';
const LAV_LIGHT = '#e0d4fa';
const LAV_LINE = '#8f74c7';
const BOOT = '#a6b4ea';
const BOOT_LINE = '#6b7cc0';

// Far hand at the umbrella pose, in body space (see .girl__arm--far in Girl.css).
const HX = 155;
const HY = 168;
// Canopy in the umbrella's own frame (shaft along -y), centred just above her
// head with the rim clear of the face. Monsoon scales the figure to 0.9 so the
// ferrule stays inside the viewBox.
const TILT = -8;
const R = 84;
const RIM = -149;
const APEX = -195;
const TIPS = Array.from({ length: 7 }, (_, i) => -R + (i * 2 * R) / 6);
const rib = (x) => `Q ${x * 0.9} ${APEX + (RIM - APEX) * 0.12} ${x} ${RIM}`;
const ribBack = (x) => `Q ${x * 0.9} ${APEX + (RIM - APEX) * 0.12} 0 ${APEX}`;
const scallop = (a, b) => `Q ${(a + b) / 2} ${RIM + 11} ${b} ${RIM}`;
const CANOPY =
  `M${-R} ${RIM} C ${-R * 1.02} ${RIM - 40}, ${-R * 0.6} ${APEX}, 0 ${APEX} C ${R * 0.6} ${APEX}, ${R * 1.02} ${RIM - 40}, ${R} ${RIM} ` +
  TIPS.slice(0, -1)
    .map((_, i) => scallop(TIPS[6 - i], TIPS[5 - i]))
    .join(' ') +
  ' Z';
const PANELS = [1, 3, 5].map((i) => `M0 ${APEX} ${rib(TIPS[i])} ${scallop(TIPS[i], TIPS[i + 1])} ${ribBack(TIPS[i + 1])} Z`);
const RIBS = TIPS.slice(1, -1).map((x) => `M0 ${APEX} ${rib(x)}`).join(' ');

export const monsoon = {
  hood: (
    <g>
      <path d="M97 162 C 94 147, 108 138, 121 140 C 136 138, 150 146, 147 162 Z" fill={BUTTER} stroke={BUTTER_LINE} strokeWidth="1.6" />
      <path d="M103 158 C 104 150, 112 145, 121 146 C 131 145, 140 150, 141 158 Z" fill={BUTTER_SHADE} />
    </g>
  ),
  torso: (
    <g>
      <path
        d="M110 157 C 98 158, 88.5 163, 87.5 174 C 86.5 188, 91 202, 95 216 L 147 216 C 151 202, 155 188, 154 174 C 153 164, 144 158, 132 157 Z"
        fill={BUTTER}
        stroke={BUTTER_LINE}
        strokeWidth="1.6"
      />
      <path d="M96 166 C 91 178, 92 198, 98 215 L 105 215 C 100 198, 99 180, 102 166 Z" fill={BUTTER_SHADE} />
      <path d="M130 166 L 132 216" stroke={BUTTER_LINE} strokeWidth="1.2" opacity="0.7" />
      <circle cx="136" cy="182" r="2.8" fill={BUTTON} stroke={LAV_LINE} strokeWidth="1.1" />
      <circle cx="137" cy="200" r="2.8" fill={BUTTON} stroke={LAV_LINE} strokeWidth="1.1" />
      <path d="M121 160 C 110 158, 100 161, 101 170 C 108 174, 116 172, 121 166 Z" fill={BUTTER} stroke={BUTTER_LINE} strokeWidth="1.4" />
      <path d="M121 160 C 132 158, 142 161, 141.5 170 C 134 174, 126 172, 121 166 Z" fill={BUTTER} stroke={BUTTER_LINE} strokeWidth="1.4" />
    </g>
  ),
  skirt: (
    <g>
      <path
        d="M96.5 206 L 145.5 206 C 152 226, 160 252, 166 279 C 150 285, 92 285, 76 279 C 82 252, 90 226, 96.5 206 Z"
        fill={BUTTER}
        stroke={BUTTER_LINE}
        strokeWidth="1.6"
      />
      <path d="M97 210 C 91 230, 84 254, 79 278 L 87 281 C 91 256, 98 230, 103 210 Z" fill={BUTTER_SHADE} />
      <path d="M132 207 L 135 283" stroke={BUTTER_LINE} strokeWidth="1.2" opacity="0.7" />
      <path d="M77 277.5 C 92 283, 150 283, 165 277.5" fill="none" stroke="#fff1bd" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="138.5" cy="222" r="2.8" fill={BUTTON} stroke={LAV_LINE} strokeWidth="1.1" />
      <circle cx="139.5" cy="244" r="2.8" fill={BUTTON} stroke={LAV_LINE} strokeWidth="1.1" />
      <circle cx="140.5" cy="264" r="2.8" fill={BUTTON} stroke={LAV_LINE} strokeWidth="1.1" />
      <path d="M100 244 L 116 243 L 116.6 260 C 112 262, 104 262, 100.6 260 Z" fill={BUTTER} stroke={BUTTER_LINE} strokeWidth="1.2" />
      <path d="M99.6 243 L 116.4 242.4 L 116.4 248 C 110 249.6, 106 249.6, 99.8 248.4 Z" fill={BUTTER_SHADE} stroke={BUTTER_LINE} strokeWidth="1.1" />
    </g>
  ),
  upper: (
    <g>
      <path d="M86.4 171 C 86 160.6, 105 160.6, 104.6 171 L 103.4 203 A 7.9 7.9 0 0 1 87.6 203 Z" fill={BUTTER} stroke={BUTTER_LINE} strokeWidth="1.5" />
      <path d="M89 176 C 88.6 186, 89 196, 90.4 204" fill="none" stroke={BUTTER_SHADE} strokeWidth="2.4" strokeLinecap="round" />
    </g>
  ),
  fore: (
    <g>
      <path d="M88.2 203 A 7.3 7.3 0 0 1 102.8 203 L 102 225 L 89.2 225 Z" fill={BUTTER} stroke={BUTTER_LINE} strokeWidth="1.5" />
      <path d="M88.4 221.6 L 102.6 221.6 L 102.8 229.4 C 98 231.4, 93 231.4, 88.2 229.4 Z" fill={BUTTER_SHADE} stroke={BUTTER_LINE} strokeWidth="1.3" />
    </g>
  ),
  shin: (
    <g>
      <path d="M105.4 320 C 108 318, 117 318, 119.6 320 L 118.8 350 L 107.4 350 Z" fill={BOOT} stroke={BOOT_LINE} strokeWidth="1.4" />
      <path d="M105.2 319.6 C 108 316.6, 117 316.6, 119.8 319.6 L 119.6 324.4 C 116.6 322.6, 108.4 322.6, 105.4 324.4 Z" fill="#c7d0f4" stroke={BOOT_LINE} strokeWidth="1.2" />
      <path d="M115.4 327 L 115 346" stroke="#e6ebfc" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
    </g>
  ),
  foot: (
    <g>
      <path
        d="M106.6 344 C 104.6 356, 105.4 364.4, 111.4 364.4 L 126.4 364.4 C 131.8 364.4, 132.4 357.6, 127.2 354.8 C 122.8 352.4, 119.6 349, 118.8 344 Z"
        fill={BOOT}
        stroke={BOOT_LINE}
        strokeWidth="1.4"
      />
      <path d="M106 361.4 L 131 361.4" stroke={BOOT_LINE} strokeWidth="1.4" opacity="0.8" />
    </g>
  ),
  braid: (
    <ellipse cx={BRAID_END[0]} cy={BRAID_END[1] + 1} rx="6.4" ry="3.2" fill={BUTTER} stroke={BUTTER_LINE} strokeWidth="1.2" />
  ),
  // Shaft, hook handle and fingers: drawn behind the head, in front of the coat.
  umbrellaBack: (
    <Joint x={HX} y={HY} c="girl__umbrella">
      <g transform={`translate(${HX} ${HY}) rotate(${TILT})`}>
        <path d={`M0 ${RIM + 10} L 0 14`} stroke="#7a5d99" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M0 12 L 0 20 C 0 28, -10 28, -10 20" fill="none" stroke="#6d4f8f" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M-4.8 -5.2 C -6.8 -2, -6.8 3, -4.2 5.6 L 4.6 5.6 C 6.8 3, 6.8 -2, 4.8 -5.2 Z" fill="#ad7249" stroke="#85502f" strokeWidth="1.2" />
        <path d="M-5.2 -1.4 L 5.2 -1.4 M -5.2 2 L 5.2 2" stroke="#85502f" strokeWidth="0.8" opacity="0.6" />
      </g>
    </Joint>
  ),
  // Canopy: drawn over the head (the hair top tucks under it).
  umbrella: (
    <Joint x={HX} y={HY} c="girl__umbrella">
      <g transform={`translate(${HX} ${HY}) rotate(${TILT})`}>
        <path d={`M${-R} ${RIM} C ${-R * 0.5} ${RIM + 17}, ${R * 0.5} ${RIM + 17}, ${R} ${RIM} Z`} fill="#a58fda" stroke={LAV_LINE} strokeWidth="1.4" />
        <path
          d={TIPS.slice(1, -1)
            .map((x) => `M${x} ${RIM + 4} L 0 ${RIM + 11}`)
            .join(' ')}
          stroke="#8a72c4"
          strokeWidth="1"
        />
        <path d={CANOPY} fill={LAV} stroke={LAV_LINE} strokeWidth="1.8" strokeLinejoin="round" />
        {PANELS.map((d) => (
          <path key={d} d={d} fill={LAV_LIGHT} />
        ))}
        <path d={RIBS} fill="none" stroke={LAV_LINE} strokeWidth="1.2" opacity="0.75" />
        <path d={CANOPY} fill="none" stroke={LAV_LINE} strokeWidth="1.8" strokeLinejoin="round" />
        <path d={`M${-R * 0.7} ${RIM - 22} C ${-R * 0.55} ${APEX + 6}, ${-R * 0.3} ${APEX + 1}, ${-R * 0.12} ${APEX}`} fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" opacity="0.6" />
        <path d={`M0 ${APEX} L 0 ${APEX - 8}`} stroke="#7a5d99" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="0" cy={APEX - 9} r="2.2" fill="#7a5d99" />
        {TIPS.map((x) => (
          <circle key={x} cx={x} cy={RIM} r="1.7" fill="#7a5d99" />
        ))}
      </g>
    </Joint>
  ),
};
