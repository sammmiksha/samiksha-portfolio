import { useEffect, useId, useRef, useState } from 'react';
import { useSeason } from '../../hooks/useSeason.js';
import { useInView } from '../../hooks/useInView.js';
import { useReducedMotion } from '../../hooks/useMediaQuery.js';
import { Joint, BRAID_BACK, BRAID_LOBES, HIP, KNEE, THIGH, SHIN, SHIN_SIDES } from './parts.jsx';
import { OUTFITS } from './outfits/index.js';
import './Girl.css';

const SKIN = '#c68b5f';
const SKIN_FAR = '#ad7249';
const SKIN_LINE = '#85502f';
const HAIR = '#3b2219';
const HAIR_DARK = '#25140e';
const HAIR_LIGHT = '#6f4330';
const FRAME = '#86bde6';
// Everything above the hips is drawn in "body" space and lowered onto the
// legs by BODY_DROP. The head art is scaled up round the neck pivot (121,150)
// and sits a little below it, for a big head on a short chibi neck.
const BODY_DROP = 'translate(0 14)';
const HEAD_FIT = 'translate(121 150) scale(1.12) translate(-121 -145)';

// Season mood: eye look direction, relaxed lids, default mouth.
const MOOD = {
  spring: { look: [0.4, -1.8], lid: 0.55, mouth: 'soft', brow: -1 },
  summer: { look: [1.3, -0.2], lid: 0, mouth: 'open', brow: -1.6 },
  monsoon: { look: [1.6, 0.8], lid: 0.85, mouth: 'calm', brow: 0 },
  winter: { look: [1, 0.3], lid: 0.25, mouth: 'cozy', brow: -0.4 },
};

// Arms and legs are drawn once (near side); the far side reuses them shifted.
const FAR_ARM_DX = 51;
const FAR_LEG_DX = 18;

function Fit({ slot, fits, current, fading, uid }) {
  return fits.map((s) => {
    const part = OUTFITS[s][slot];
    if (!part) return null;
    const cls = !fading ? 'girl__fit' : s === current ? 'girl__fit girl__fit--in' : 'girl__fit girl__fit--out';
    return (
      <g key={s} className={cls}>
        {typeof part === 'function' ? part(uid) : part}
      </g>
    );
  });
}

// `outer` is the side of the outer corner (-1 = left), where the lash flick goes.
function Eye({ x, y, sx, outer, look, lid, closed, faceFill, uid }) {
  return (
    <Joint x={x} y={y + 5} c="girl__eye">
      <g transform={`translate(${x} ${y}) scale(${sx} 1)`}>
        {closed ? (
          <path
            d="M-10.5 3 C -7 -6, 7 -6, 10.5 3"
            fill="none"
            stroke="#2a1610"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        ) : (
          <>
            <path
              d="M-11 -1 C -11 -9, -5 -12, 1 -11.5 C 7 -11, 11.5 -6.5, 11.5 0 C 11.5 7.5, 6 11.5, 0 11.5 C -6.5 11.5, -11 6.5, -11 -1 Z"
              fill="#fffaf4"
            />
            <g transform={`translate(${look[0]} ${look[1]})`}>
              <ellipse cx="0.5" cy="1" rx="8.4" ry="10.2" fill={`url(#${uid}-iris)`} />
              <ellipse cx="0.8" cy="1.8" rx="4.3" ry="5.4" fill="#1d0e08" />
              <circle cx="4.2" cy="-3.6" r="3.3" fill="#fff" />
              <circle cx="-3" cy="5.6" r="1.5" fill="#fff" opacity="0.85" />
            </g>
            {lid > 0 && (
              <path
                transform={`scale(${outer} 1)`}
                d={`M-14 -16 L 14 -16 L 14 ${-3 + lid * 5} C 6 ${-12 + lid * 6}, -6 ${-12 + lid * 6}, -14 ${-6 + lid * 4} Z`}
                fill={faceFill}
              />
            )}
            <g transform={`translate(0 ${lid * 3.4}) scale(${outer} 1)`}>
              <path
                d="M-12.5 0 C -12 -9.5, -4.5 -13.2, 2 -12.6 C 8 -12, 12 -8.5, 13.6 -4.6 L 16.5 -7.8 C 16 -4, 14.5 -1.5, 13 -0.2 C 11 -7, 6 -10, 1 -10 C -5 -10, -9.5 -6.5, -12.5 0 Z"
                fill="#24130d"
              />
              <path d="M13.2 -3 L 16.8 -3.4" stroke="#24130d" strokeWidth="1.4" strokeLinecap="round" />
            </g>
            <path d="M-7.5 9.6 C -3 12.6, 4 12.6, 8 9.4" fill="none" stroke="#7a4632" strokeWidth="1" opacity="0.55" />
          </>
        )}
      </g>
    </Joint>
  );
}

function Mouth({ kind }) {
  if (kind === 'open' || kind === 'cheer') {
    const s = kind === 'cheer' ? 1.22 : 1;
    return (
      <g transform={`translate(134 131) scale(${s}) translate(-134 -131)`}>
        <path d="M125.5 127.6 C 131 129.2, 137 128.6, 142.6 126.6 C 142 135, 139 139, 133.8 139.2 C 128.6 139, 126 134.6, 125.5 127.6 Z" fill="#7a2c36" />
        <path d="M128.6 135.6 C 131.5 132.6, 136.8 132.4, 139.6 134.8 C 138 137.8, 136 138.8, 133.8 138.9 C 131.6 138.8, 129.8 137.8, 128.6 135.6 Z" fill="#e3828a" />
        <path d="M126.6 128 C 131.6 129.6, 137 129.2, 141.8 127.3 L 141.2 129.8 C 136.6 131.3, 131.6 131.6, 127.2 130.4 Z" fill="#fff8f2" />
      </g>
    );
  }
  const d = {
    soft: 'M127.4 129.6 C 130.5 133.6, 137 134, 140.8 128.8',
    calm: 'M128.6 130.6 C 131.5 133, 136.5 133.2, 139.6 130.2',
    cozy: 'M129.6 130 C 131 134.6, 137 134.8, 138.8 129.8',
  }[kind];
  return (
    <g>
      <path d="M130.2 134 C 133 136.4, 136.4 136.2, 138.4 133.6" fill="none" stroke="#c4646f" strokeWidth="2.2" strokeLinecap="round" opacity="0.5" />
      <path d={d} fill="none" stroke="#7a2f38" strokeWidth="2.1" strokeLinecap="round" />
    </g>
  );
}

function Arm({ far, fit }) {
  const dx = far ? FAR_ARM_DX : 0;
  const skin = far ? SKIN_FAR : SKIN;
  const side = far ? 'far' : 'near';
  return (
    <Joint x={95 + dx} y={171} c={`girl__arm girl__arm--${side}`}>
      <g transform={dx ? `translate(${dx} 0)` : undefined}>
        <path
          d="M88.2 171 A 7 7 0 0 1 102.2 171 C 102.6 181, 101.8 193, 100.8 203 L 90.2 203 C 88.8 194, 87.6 182, 88.2 171 Z"
          fill={skin}
          stroke={SKIN_LINE}
          strokeWidth="1.5"
        />
      </g>
      <Joint x={95.5 + dx} y={203} c={`girl__fore girl__fore--${side}`}>
        <g transform={dx ? `translate(${dx} 0)` : undefined}>
          {/* fill and side outlines are separate so the elbow and wrist show no seam */}
          <path
            d="M90.2 203 A 5.3 5.3 0 0 1 100.8 203 C 101.6 210, 100.6 221, 99.4 230 L 91.6 230 C 90 222, 89.2 210, 90.2 203 Z"
            fill={skin}
          />
          <path d="M90.2 203 C 89.2 210, 90 222, 91.6 230 M 100.8 203 C 101.6 210, 100.6 221, 99.4 230" fill="none" stroke={SKIN_LINE} strokeWidth="1.5" />
          <ellipse cx="101.4" cy="233.6" rx="3" ry="4.6" transform="rotate(-18 101.4 233.6)" fill={skin} stroke={SKIN_LINE} strokeWidth="1.2" />
          <path d="M90.6 225.6 C 87 232, 87.6 243.6, 95.2 244.2 C 102.4 244.6, 104.2 237.8, 100.4 225.6 Z" fill={skin} />
          <path d="M90.6 228 C 87 233.4, 87.6 243.6, 95.2 244.2 C 102.4 244.6, 104.2 237.8, 101 231" fill="none" stroke={SKIN_LINE} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M92.6 238.6 C 94.6 240.4, 97 240.4, 98.6 239" fill="none" stroke={SKIN_LINE} strokeWidth="0.9" opacity="0.55" />
          {fit('fore')}
        </g>
      </Joint>
      <g transform={dx ? `translate(${dx} 0)` : undefined}>{fit('upper')}</g>
    </Joint>
  );
}

function Leg({ far, fit }) {
  const dx = far ? FAR_LEG_DX : 0;
  const skin = far ? SKIN_FAR : SKIN;
  const side = far ? 'far' : 'near';
  const shift = dx ? `translate(${dx} 0)` : undefined;
  return (
    <Joint x={HIP[0] + dx} y={HIP[1]} c={`girl__thigh girl__thigh--${side}`}>
      <g transform={shift}>
        <path
          d={THIGH}
          fill={skin}
          stroke={SKIN_LINE}
          strokeWidth="1.5"
        />
        {fit('thigh')}
      </g>
      <Joint x={KNEE[0] + dx} y={KNEE[1]} c={`girl__shin girl__shin--${side}`}>
        <g transform={shift}>
          <path d={SHIN} fill={skin} />
          <path d={SHIN_SIDES} fill="none" stroke={SKIN_LINE} strokeWidth="1.5" />
          <path
            d="M108.2 345 C 106.4 354, 107 362.6, 112 362.6 L 124.4 362.6 C 128.8 362.6, 129.4 358, 125.4 355.4 C 121.4 352.8, 118.4 350, 116.8 345 Z"
            fill={skin}
          />
          <path
            d="M108.2 347 C 106.4 354, 107 362.6, 112 362.6 L 124.4 362.6 C 128.8 362.6, 129.4 358, 125.4 355.4 C 121.4 352.8, 118.6 350.6, 117.2 348"
            fill="none"
            stroke={SKIN_LINE}
            strokeWidth="1.5"
          />
          {fit('shin')}
          {fit('foot')}
        </g>
      </Joint>
    </Joint>
  );
}

export default function Girl({ state = 'idle', facing = 'right', season: override, className = '' }) {
  const ctx = useSeason();
  const season = override ?? ctx?.season ?? 'spring';
  const ref = useRef(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const uid = 'g' + useId().replace(/[^a-zA-Z0-9]/g, '');

  // Keep the previous outfit for a moment so the change cross-fades.
  const [shown, setShown] = useState(season);
  const [leaving, setLeaving] = useState(null);
  if (season !== shown) {
    setShown(season);
    setLeaving(shown);
  }
  useEffect(() => {
    if (!leaving) return undefined;
    const t = setTimeout(() => setLeaving(null), 800);
    return () => clearTimeout(t);
  }, [leaving]);

  // Idle: now and then she waves on her own.
  const [autoWave, setAutoWave] = useState(false);
  const idle = state === 'idle';
  useEffect(() => {
    if (!idle || !inView || reduced) return undefined;
    let t;
    const schedule = (first) => {
      t = setTimeout(
        () => {
          setAutoWave(true);
          t = setTimeout(() => {
            setAutoWave(false);
            schedule(false);
          }, 2400);
        },
        (first ? 4000 : 7000) + Math.random() * 7000,
      );
    };
    schedule(true);
    return () => {
      clearTimeout(t);
      setAutoWave(false);
    };
  }, [idle, inView, reduced]);

  const fits = leaving && leaving !== season ? [leaving, season] : [season];
  const fading = fits.length > 1;
  const fit = (slot) => <Fit slot={slot} fits={fits} current={season} fading={fading} uid={uid} />;

  const mood = MOOD[season];
  const closed = state === 'cheer';
  const happy = state === 'wave' || state === 'cheer' || (idle && autoWave);
  const mouth = state === 'cheer' ? 'cheer' : happy ? 'open' : mood.mouth;
  const lid = happy ? 0 : mood.lid;
  const browY = happy ? -2.2 : mood.brow;
  const faceFill = `url(#${uid}-face)`;

  const cls = ['girl', idle && autoWave && inView ? 'is-autowave' : '', inView ? '' : 'is-paused', className]
    .filter(Boolean)
    .join(' ');

  return (
    <svg
      ref={ref}
      className={cls}
      viewBox="0 0 240 370"
      data-state={state}
      data-season={season}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={`${uid}-iris`} cx="0.5" cy="0.8" r="0.72">
          <stop offset="0" stopColor="#d9903f" />
          <stop offset="0.38" stopColor="#97552a" />
          <stop offset="0.72" stopColor="#5a2e17" />
          <stop offset="1" stopColor="#2f160a" />
        </radialGradient>
        <radialGradient id={`${uid}-face`} gradientUnits="userSpaceOnUse" cx="134" cy="96" r="80">
          <stop offset="0" stopColor="#d6a176" />
          <stop offset="0.6" stopColor="#c88d61" />
          <stop offset="1" stopColor="#b07450" />
        </radialGradient>
        <linearGradient id={`${uid}-hair`} gradientUnits="userSpaceOnUse" x1="0" y1="20" x2="0" y2="150">
          <stop offset="0" stopColor="#53301f" />
          <stop offset="0.55" stopColor="#40241a" />
          <stop offset="1" stopColor="#311b13" />
        </linearGradient>
      </defs>
      <g transform={facing === 'left' ? 'matrix(-1 0 0 1 242 0)' : undefined}>
        <g className="girl__scale">
          <ellipse className="girl__shadow" cx="121" cy="364" rx="48" ry="5" />
          <g className="girl__fig">
            <g className="girl__breathe">
              <g transform={BODY_DROP}>
                <Joint x={121} y={150} c="girl__head">
                  <g transform={HEAD_FIT}>
                    {/* back hair: falls loose behind the far shoulder */}
                    <path
                      d="M126 20 C 86 20, 60 50, 63 98 C 64 120, 72 134, 86 142 L 140 150 C 149 158, 153 170, 151 182 C 156 190, 164 190, 168 184 C 172 192, 182 192, 186 184 C 194 180, 197 170, 194 160 C 199 146, 194 128, 193 112 C 196 98, 193 86, 191 76 C 186 40, 160 20, 126 20 Z"
                      fill={`url(#${uid}-hair)`}
                      stroke={HAIR_DARK}
                      strokeWidth="1.6"
                    />
                    <path d="M178 104 C 184 122, 178 140, 186 160 C 188 170, 186 178, 182 184" fill="none" stroke={HAIR_LIGHT} strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
                    <path d="M168 128 C 174 146, 166 164, 168 184" fill="none" stroke={HAIR_DARK} strokeWidth="1.3" strokeLinecap="round" />
                    <path d="M184 120 C 192 136, 186 150, 192 164" fill="none" stroke={HAIR_DARK} strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />
                    <path d="M66 100 C 66 116, 72 128, 80 136" fill="none" stroke={HAIR_LIGHT} strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
                    <path d="M188 92 C 192 104, 190 114, 192 124" fill="none" stroke={HAIR_LIGHT} strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
                  </g>
                </Joint>
                {fit('hood')}
                <Arm far fit={fit} />
              </g>
            </g>
            <Leg far fit={fit} />
            <Leg fit={fit} />
            <g className="girl__breathe">
              <g transform={BODY_DROP}>
                {/* neck and shoulders */}
                <path d="M108 158 C 98 158, 89 163, 88 174 L 90 192 L 152 192 L 153 174 C 152 164, 143 158, 134 158 Z" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
                <path d="M113 132 L 113 160 C 113 166, 129 166, 129 160 L 129 130 Z" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
                <path d="M113 134 C 117 147, 125 148, 129 139 L 129 132 L 113 132 Z" fill="#9c6340" opacity="0.7" />
                {fit('torso')}
                <Joint x={121} y={210} c="girl__skirt">
                  {fit('skirt')}
                </Joint>
                {fit('scarf')}
                {/* umbrella shaft and hand pass behind the head, canopy goes over it */}
                {fit('umbrellaBack')}
                <Joint x={121} y={150} c="girl__head">
                  <g transform={HEAD_FIT}>
                    <path
                      d="M75 84 C 74 110, 92 134, 120 140.5 C 128 142.4, 136 141.6, 144 137.6 C 157 131, 166 118, 168.4 100 C 171 70, 158 34, 124 34 C 96 36, 76 60, 75 84 Z"
                      fill={faceFill}
                      stroke={SKIN_LINE}
                      strokeWidth="1.6"
                    />
                    {/* hair shadow along the fringe */}
                    <path d="M81 96 C 84 80, 96 68, 104 66 C 122 60, 138 48, 148 38 C 158 48, 165 62, 167 84 C 162 68, 156 56, 148 47 C 136 60, 118 68, 104 71 C 94 74, 86 84, 84 102 Z" fill="#a0653f" opacity="0.42" />
                    <ellipse cx="96" cy="118" rx="9.5" ry="5.4" fill="#ec8580" opacity="0.45" />
                    <ellipse cx="153" cy="116" rx="7" ry="4.8" fill="#ec8580" opacity="0.45" />
                    <path d="M91 118 L 94 115 M 96 119 L 99 116" stroke="#fff" strokeWidth="1" strokeLinecap="round" opacity="0.45" />
                    {/* nose */}
                    <path d="M137 108 C 139.6 112, 140 115, 136.8 116.8" fill="none" stroke="#9a5b38" strokeWidth="1.6" strokeLinecap="round" opacity="0.75" />
                    <circle cx="138.6" cy="112" r="1.1" fill="#fff" opacity="0.35" />
                    <g transform="translate(0 -5)">
                      <Mouth kind={mouth} />
                    </g>
                    <g transform={`translate(0 ${browY})`}>
                      <path d="M89.5 83 C 95 77, 104 74.6, 115 77 C 114.2 79, 112 79.6, 110 79.4 C 103 78.6, 97 79.8, 91.4 84 Z" fill={HAIR} />
                      <path d="M135 78 C 142 75.4, 151 75.8, 157.4 80 C 155.4 80.4, 153.4 80.2, 151.4 79.6 C 146 78.2, 140 78.6, 135.6 80.2 Z" fill={HAIR} />
                    </g>
                    <Eye x={104} y={101} sx={1} outer={-1} look={mood.look} lid={lid} closed={closed} faceFill={faceFill} uid={uid} />
                    <Eye x={147} y={100} sx={0.8} outer={1} look={mood.look} lid={lid} closed={closed} faceFill={faceFill} uid={uid} />
                    {/* glasses temples, under the hair */}
                    <path d="M87.5 92 L 72 97" stroke={FRAME} strokeWidth="2.4" strokeLinecap="round" />
                    <path d="M160 91 L 170 89" stroke={FRAME} strokeWidth="2.4" strokeLinecap="round" />
                    <Joint x={84} y={134} c="girl__braid">
                      <path d={BRAID_BACK} fill={HAIR_DARK} />
                      {BRAID_LOBES.map((l, i) => (
                        <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.rot})`}>
                          <ellipse rx={l.rx} ry={l.ry} fill={`url(#${uid}-hair)`} stroke={HAIR_DARK} strokeWidth="1.4" />
                          <path
                            d={`M${-l.rx * 0.35} ${-l.ry * 0.62} C ${l.rx * 0.3} ${-l.ry * 0.5}, ${l.rx * 0.5} ${l.ry * 0.1}, ${l.rx * 0.2} ${l.ry * 0.5}`}
                            fill="none"
                            stroke={HAIR_LIGHT}
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            opacity="0.8"
                          />
                        </g>
                      ))}
                      <path
                        d="M108.6 238 C 103.6 247, 105 256, 109.6 263 C 111 257, 113 258, 116.6 264 C 120.6 256, 121.4 247, 118.6 238 Z"
                        fill={HAIR}
                        stroke={HAIR_DARK}
                        strokeWidth="1.4"
                      />
                      <path d="M112 242 C 111 249, 111.6 255, 113 259" fill="none" stroke={HAIR_LIGHT} strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
                      {fit('braid')}
                    </Joint>
                    {/* a loose wavy lock over the far shoulder */}
                    <path
                      d="M170 108 C 180 128, 168 144, 174 162 C 178 174, 172 186, 162 191 C 166 181, 163 172, 160 162 C 155 146, 166 128, 162 110 Z"
                      fill={`url(#${uid}-hair)`}
                      stroke={HAIR_DARK}
                      strokeWidth="1.4"
                    />
                    <path d="M168 124 C 172 138, 164 150, 168 166" fill="none" stroke={HAIR_LIGHT} strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
                    {/* front hair: side part, sweep over the forehead, side lock over the braid root */}
                    <path
                      d="M148 34 C 138 48, 124 58, 104 63 C 106 59.5, 105.6 57.6, 103.6 56.4 C 96 62, 88 70, 84 80 C 80 92, 79 108, 85 127 C 76 123, 69 111, 67 96 C 63 56, 92 22, 126 22 C 162 22, 189 46, 188 86 C 188 106, 186 126, 180 142 C 173 133, 167 125, 164.5 114 C 162.6 102, 164 88, 162.5 74 C 159 58, 155 46, 148 34 Z"
                      fill={`url(#${uid}-hair)`}
                      stroke={HAIR_DARK}
                      strokeWidth="1.6"
                    />
                    {/* sheen ring and strand lines */}
                    <g fill="none" stroke={HAIR_LIGHT} strokeLinecap="round">
                      <path d="M80 66 C 86 52, 96 42, 108 36" strokeWidth="3.2" opacity="0.85" />
                      <path d="M115 32.6 C 121 31, 127 30.6, 133 31" strokeWidth="2.6" opacity="0.8" />
                      <path d="M158 34 C 168 40, 175 49, 179 60" strokeWidth="3" opacity="0.75" />
                      <path d="M72 94 C 72 106, 75 115, 80 122" strokeWidth="1.6" opacity="0.6" />
                    </g>
                    <g fill="none" stroke={HAIR_DARK} strokeLinecap="round">
                      <path d="M146 38 C 134 50, 120 57, 108 60" strokeWidth="1.2" opacity="0.8" />
                      <path d="M140 40 C 124 58, 104 62, 92 76 C 88 82, 86 88, 85 96" strokeWidth="1" opacity="0.55" />
                      <path d="M152 42 C 160 54, 165 66, 168 80" strokeWidth="1" opacity="0.6" />
                      <path d="M148 34 C 150 30, 152 27, 156 25" strokeWidth="1.2" opacity="0.8" />
                    </g>
                    {/* loose strands */}
                    <path d="M103.6 57 C 96 70, 90 84, 92.5 104 C 94 110, 96 113, 95 116 C 92 110, 89 106, 89 98 C 88 84, 94 68, 101 58 Z" fill={HAIR} stroke={HAIR_DARK} strokeWidth="0.8" />
                    <path d="M164 92 C 167 104, 166 118, 160 130 C 159.5 131, 158.8 130.6, 159.4 129.6 C 163.6 118, 164.4 106, 162.4 94 Z" fill={HAIR} stroke={HAIR_DARK} strokeWidth="0.8" />
                    <path d="M112 23 C 108 18, 102 18, 99 21" fill="none" stroke={HAIR} strokeWidth="1.4" strokeLinecap="round" />
                    {/* glasses */}
                    <g fill="#e4f3ff" fillOpacity="0.05" stroke={FRAME} strokeWidth="2.6">
                      <path d="M87 94 C 87 86, 94 83.5, 104 83.5 C 114 83.5, 120.5 86.5, 120.5 95 C 120.5 107, 115 116, 104 116 C 93 116, 87 107, 87 94 Z" />
                      <path d="M134 93 C 134 86, 139 83.5, 147 83.5 C 155 83.5, 160.5 86.5, 160.5 94 C 160.5 105, 155.5 114, 147 114 C 139 114, 134 105, 134 93 Z" />
                    </g>
                    <path d="M120.5 95 C 124 91.5, 130.5 91.5, 134 94" fill="none" stroke={FRAME} strokeWidth="2.4" strokeLinecap="round" />
                    <g fill="none" stroke="#d8eefc" strokeWidth="1" strokeLinecap="round">
                      <path d="M90.5 92 C 91 88.5, 94 86.8, 98 86.6" />
                      <path d="M137.4 91.5 C 137.8 88.4, 140 86.8, 143 86.6" />
                    </g>
                    <path d="M116.4 102.5 L 113.6 109 M 157.2 100.5 L 155.4 105" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" opacity="0.45" />
                    {fit('hat')}
                    {fit('face')}
                  </g>
                </Joint>
                {fit('umbrella')}
                <Arm fit={fit} />
              </g>
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
