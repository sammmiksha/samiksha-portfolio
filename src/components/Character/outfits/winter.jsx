import { Joint, BRAID_END, THIGH, SHIN, SHIN_SIDES } from '../parts.jsx';

// Winter: dusty-rose knitted sweater, skirt with leggings, chunky scarf, beanie, boots.
const ROSE = '#dc9eab';
const ROSE_SHADE = '#c98794';
const ROSE_LINE = '#a7616f';
const SKIRT = '#646a92';
const SKIRT_SHADE = '#555a80';
const SKIRT_LINE = '#3f4366';
const TIGHTS = '#4f4061';
const TIGHTS_LINE = '#33283f';
const CREAM = '#f6ecdd';
const CREAM_LINE = '#c9b59b';
const LAV = '#b8b0e0';
const LAV_SHADE = '#a39ad2';
const LAV_LINE = '#7d73b4';
const BOOT = '#93644a';
const BOOT_LINE = '#5f3d2b';

const rib = (x0, x1, y0, y1, step = 3.2) => {
  const d = [];
  for (let x = x0; x <= x1; x += step) d.push(`M${x.toFixed(1)} ${y0} L ${x.toFixed(1)} ${y1}`);
  return d.join(' ');
};

export const winter = {
  torso: (
    <g>
      <path
        d="M109 157 C 97 158, 87.5 163, 86.5 174 C 85.5 188, 90 202, 94 216 L 148 216 C 152 202, 156 188, 155 174 C 154 164, 145 158, 133 157 Z"
        fill={ROSE}
        stroke={ROSE_LINE}
        strokeWidth="1.6"
      />
      <path d="M95 166 C 90 178, 91 198, 97 215 L 104 215 C 99 198, 98 180, 101 166 Z" fill={ROSE_SHADE} />
      {/* cable knit */}
      <g fill="none" stroke={ROSE_LINE} strokeWidth="1.1" opacity="0.55">
        <path d="M116 172 C 112 176, 112 180, 116 184 C 120 188, 120 192, 116 196 C 112 200, 112 204, 116 208" />
        <path d="M116 172 C 120 176, 120 180, 116 184 C 112 188, 112 192, 116 196 C 120 200, 120 204, 116 208" />
        <path d="M136 172 C 132 176, 132 180, 136 184 C 140 188, 140 192, 136 196 C 132 200, 132 204, 136 208" />
        <path d="M136 172 C 140 176, 140 180, 136 184 C 132 188, 132 192, 136 196 C 140 200, 140 204, 136 208" />
        <path d="M126 170 L 126 210 M 106 172 L 105 210 M 146 172 L 146.6 210" strokeDasharray="1.4 2.4" />
      </g>
    </g>
  ),
  skirt: (
    <g>
      <path
        d="M98 210 L 144 210 C 152 228, 160 246, 166 264 C 150 270, 92 270, 76 264 C 82 246, 90 228, 98 210 Z"
        fill={SKIRT}
        stroke={SKIRT_LINE}
        strokeWidth="1.6"
      />
      <path d="M99 214 C 92 232, 85 248, 80 263 L 88 266 C 92 250, 98 232, 104 214 Z" fill={SKIRT_SHADE} />
      <path d="M110 222 L 102 267 M 122 222 L 121 268 M 134 222 L 140 267 M 146 222 L 156 265" stroke={SKIRT_LINE} strokeWidth="1.1" opacity="0.6" />
      <path d="M78 262 C 94 267.6, 148 267.6, 164 262" fill="none" stroke="#8d92b8" strokeWidth="1.3" strokeDasharray="3 2.4" />
      {/* sweater hem sits over the skirt */}
      <path d="M93.4 208 L 148.6 208 L 149 224 C 132 227, 110 227, 93 224 Z" fill={ROSE} stroke={ROSE_LINE} strokeWidth="1.5" />
      <path d={rib(96, 147, 210, 224)} stroke={ROSE_LINE} strokeWidth="0.9" opacity="0.5" />
    </g>
  ),
  upper: (
    <g>
      <path d="M86 171 C 85.6 160.4, 105.4 160.4, 105 171 L 103.6 203 A 8.1 8.1 0 0 1 87.4 203 Z" fill={ROSE} stroke={ROSE_LINE} strokeWidth="1.5" />
      <path d="M88.6 176 C 88.2 186, 88.6 196, 90 204" fill="none" stroke={ROSE_SHADE} strokeWidth="2.4" strokeLinecap="round" />
    </g>
  ),
  fore: (
    <g>
      <path d="M88 203 A 7.5 7.5 0 0 1 103 203 L 102 224 L 89 224 Z" fill={ROSE} stroke={ROSE_LINE} strokeWidth="1.5" />
      <path d="M88.6 221 L 102.4 221 L 102 230 C 98 231.6, 93 231.6, 89 230 Z" fill={ROSE_SHADE} stroke={ROSE_LINE} strokeWidth="1.3" />
      <path d={rib(91, 101, 222, 230, 2.6)} stroke={ROSE_LINE} strokeWidth="0.8" opacity="0.6" />
    </g>
  ),
  thigh: <path d={THIGH} fill={TIGHTS} stroke={TIGHTS_LINE} strokeWidth="1.5" />,
  shin: (
    <g>
      <path d={SHIN} fill={TIGHTS} />
      <path d={SHIN_SIDES} fill="none" stroke={TIGHTS_LINE} strokeWidth="1.5" />
      <path d="M106 326 C 108 324, 117 324, 119 326 L 118.8 350 L 107.4 350 Z" fill={BOOT} stroke={BOOT_LINE} strokeWidth="1.4" />
      <path
        d="M104.4 326 C 104 320, 108 319, 110 321 C 112 318.6, 115 318.6, 116 321 C 118 319, 121.6 320.4, 120.6 326 C 121 330, 117 331, 115 329.6 C 113 331.4, 110 331.4, 109 329.6 C 107 331, 104 330, 104.4 326 Z"
        fill={CREAM}
        stroke={CREAM_LINE}
        strokeWidth="1.1"
      />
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
      <path d="M106 361.4 L 131 361.4" stroke={BOOT_LINE} strokeWidth="1.6" />
      <path d="M121 356.4 C 123.4 356, 125.6 357, 126.6 358.4" fill="none" stroke="#fff" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
    </g>
  ),
  scarf: (
    <g>
      <Joint x={136} y={170} c="girl__scarf-end">
        <path
          d="M130 166 C 136 178, 138 194, 136.6 208 L 151.4 207 C 152 192, 148 176, 142 164 Z"
          fill={CREAM}
          stroke={CREAM_LINE}
          strokeWidth="1.5"
        />
        <path d="M134.6 186 L 148.4 185 M 136.2 196 L 150.6 195" stroke={LAV} strokeWidth="3.2" />
        <path d="M137 208 L 136.4 214 M 140.6 208 L 140.4 215 M 144.4 207.8 L 144.6 214.6 M 148.2 207.6 L 148.8 214" stroke={CREAM_LINE} strokeWidth="2" strokeLinecap="round" />
      </Joint>
      <path
        d="M98 162 C 98 150, 112 146, 122 147 C 134 146, 148 150, 148 162 C 148 172, 136 178, 122 178 C 108 178, 98 172, 98 162 Z"
        fill={CREAM}
        stroke={CREAM_LINE}
        strokeWidth="1.6"
      />
      <path d="M100 166 C 110 172, 134 173, 146 165" fill="none" stroke={LAV} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M104 156 C 106 162, 106 168, 104 173 M 114 152 C 116 160, 116 168, 114 176 M 128 152 C 130 160, 130 168, 128 177 M 140 154 C 142 160, 142 166, 140 173" fill="none" stroke={CREAM_LINE} strokeWidth="1" opacity="0.7" />
    </g>
  ),
  braid: (
    <ellipse cx={BRAID_END[0]} cy={BRAID_END[1] + 1} rx="6.4" ry="3.2" fill={LAV} stroke={LAV_LINE} strokeWidth="1.2" />
  ),
  hat: (
    <g transform="rotate(-6 124 50)">
      <path d="M68 66 C 62 32, 92 12, 125 12 C 158 12, 188 32, 182 64 C 160 56, 92 56, 68 66 Z" fill={LAV} stroke={LAV_LINE} strokeWidth="1.7" />
      <path d="M72 58 C 70 36, 92 20, 112 17 C 96 26, 86 40, 84 58 Z" fill={LAV_SHADE} />
      <path d="M106 18 C 102 30, 101 44, 102 58 M 125 13 L 125 56 M 145 17 C 150 30, 151 44, 150 57 M 164 25 C 170 36, 172 48, 170 59" fill="none" stroke={LAV_LINE} strokeWidth="1" opacity="0.45" />
      <path d="M66 64 C 92 52, 160 52, 184 62 L 186 76 C 160 66, 92 66, 64 79 Z" fill={LAV} stroke={LAV_LINE} strokeWidth="1.6" />
      <path
        d={Array.from({ length: 30 }, (_, i) => {
          const x = 68 + i * 4;
          const t = i / 29;
          const top = 58 - 6 * Math.sin(Math.PI * t) + 2 * t;
          const bot = 77 - 11 * Math.sin(Math.PI * t) - 2 * t;
          return `M${x} ${(top + 2).toFixed(1)} L ${x} ${(bot - 1).toFixed(1)}`;
        }).join(' ')}
        stroke={LAV_LINE}
        strokeWidth="0.9"
        opacity="0.5"
      />
      <circle cx="125" cy="13" r="11" fill={CREAM} stroke={CREAM_LINE} strokeWidth="1.4" strokeDasharray="2.2 1.2" />
      <circle cx="122" cy="10" r="4" fill="#fff" opacity="0.7" />
    </g>
  ),
  face: (
    <g>
      {[0, 1, 2].map((i) => (
        <Joint key={i} x={160 + i * 2} y={126 - i} c={`girl__puff girl__puff--${i}`}>
          <g fill="#ffffff" fillOpacity="0.92" stroke="#d3dcef" strokeWidth="0.7">
            <circle cx={163 + i * 2} cy={125 - i} r={2.6 + i * 0.6} />
            <circle cx={167 + i * 2} cy={123 - i} r={2.2 + i * 0.6} />
            <circle cx={166 + i * 2} cy={127 - i} r={2 + i * 0.5} />
          </g>
        </Joint>
      ))}
    </g>
  ),
};
