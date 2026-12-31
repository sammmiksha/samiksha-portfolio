// Winter, the world of snow: snowy hills shaded in lavender and blue, pines under snow,
// cozy cottages with warm windows and chimney smoke, a snowman and a gentle wind.
import { onRidge, puffs } from '../../components/SeasonalBackground/geometry.js';
import {
  Cottage,
  DriftCloud,
  HillShade,
  Pine,
  Prop,
  SkyAt,
  Smoke,
  Speckles,
  Sun,
  TinyHouse,
  TinyPine,
  onGround,
} from '../../components/SeasonalBackground/props.jsx';

const SNOW_SHADE = '#c9cfee';
const SNOW_DEEP = '#aeb7e2';
const CLOUD = { body: '#fbfbff', shade: '#dde1f3', light: '#ffffff' };

const BANKS = {
  back: puffs(-20, 1620, 64, 34, 9, 61),
  front: puffs(-20, 1620, 64, 24, 13, 62),
};
const DRIFTS = [puffs(-20, 1020, 60, 34, 6, 71), puffs(-20, 1020, 60, 22, 8, 72)];

function Snowman() {
  return (
    <svg viewBox="0 0 80 112" aria-hidden="true">
      <ellipse className="sp-shadow" cx="42" cy="108" rx="30" ry="4" />
      {[[40, 84, 26], [40, 52, 19], [40, 26, 14]].map(([cx, cy, r]) => (
        <g key={cy}>
          <circle cx={cx} cy={cy} r={r} fill={SNOW_SHADE} />
          <circle cx={cx - r * 0.16} cy={cy - r * 0.18} r={r * 0.86} fill="#fff" />
        </g>
      ))}
      <path d="M22 50L4 38M5 41L2 35M58 50L76 40M74 43L78 37" stroke="#7a5a48" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path d="M27 37Q40 44 53 37L54 42Q40 49 26 42Z" fill="#e3a9bd" />
      <path d="M46 42L50 60L43 59L42 43Z" fill="#d17e9b" />
      <path d="M26 18Q28 4 40 4Q52 4 54 18Z" fill="#8f7cc0" />
      <path d="M25 18H55V22H25Z" fill="#7563ab" />
      <circle cx="40" cy="3" r="4" fill="#fff" />
      <circle cx="35" cy="25" r="1.8" fill="#3d3b4f" />
      <circle cx="45" cy="25" r="1.8" fill="#3d3b4f" />
      <path d="M40 28L52 31L40 31.5Z" fill="#f39a4a" />
      <ellipse cx="32" cy="31" rx="2.6" ry="1.4" fill="#f2b3c6" />
      <ellipse cx="48" cy="31" rx="2.6" ry="1.4" fill="#f2b3c6" />
      <circle cx="40" cy="62" r="2" fill="#3d3b4f" />
      <circle cx="40" cy="74" r="2" fill="#3d3b4f" />
    </svg>
  );
}

function Holly() {
  return (
    <svg viewBox="0 0 90 60" aria-hidden="true">
      <path d={puffs(0, 90, 60, 26, 4, 81)} fill={SNOW_SHADE} />
      <path d="M44 40C34 30 22 32 14 26C18 36 24 44 44 40ZM46 40C56 28 70 30 78 22C76 34 66 44 46 40Z" fill="#3f6b5e" />
      <path d="M44 40C36 34 26 33 18 29M46 40C56 33 66 31 74 26" stroke="#2f5548" strokeWidth="1.2" fill="none" />
      <circle cx="42" cy="38" r="4" fill="#d9536a" />
      <circle cx="49" cy="37" r="4" fill="#c9455d" />
      <circle cx="45" cy="32" r="4" fill="#e0627a" />
      <circle cx="44" cy="31" r="1.2" fill="#fff" opacity="0.7" />
      <path d={puffs(0, 90, 60, 14, 5, 82)} fill="#fff" />
    </svg>
  );
}

function Wind({ rows }) {
  return rows.map(([bottom, delay], i) => <i key={i} className="sp-wisp" style={{ bottom, '--dl': `${-delay}s` }} />);
}

function Pines({ list }) {
  return list.map(([x, w, depth, only, xm]) => (
    <Prop key={x} x={x} xm={xm} bottom={onGround(depth)} w={w} wm={w * 0.7} only={only} anim="sway-soft" d={8 + (x % 3)} delay={x % 5}>
      <Pine snowShade={SNOW_SHADE} />
    </Prop>
  ));
}

function House({ x, xm, w, wm, depth }) {
  return (
    <Prop x={x} xm={xm} bottom={onGround(depth)} w={w} wm={wm}>
      <Cottage roofShade={SNOW_SHADE} />
      <Smoke x={82.8} top={10} />
    </Prop>
  );
}

function Sky() {
  return (
    <>
      <SkyAt x="80%" y="17%" w="clamp(74px, 7.5vw, 116px)" wm="62px" xm="78%" ym="36%">
        <Sun core="#fffaf4" rim="#fde6ee" halo="rgba(255, 230, 240, 0.85)" />
      </SkyAt>
      <DriftCloud y="3%" w={210} wm={140} d={200} at={0.18} shape={0} {...CLOUD} />
      <DriftCloud y="25%" w={140} wm={96} d={170} at={0.6} shape={2} opacity={0.7} {...CLOUD} />
      <DriftCloud y="4%" w={170} wm={110} d={230} at={0.84} shape={1} {...CLOUD} />
    </>
  );
}

function Distant() {
  const pine = { body: '#8e9cbc', shade: '#7a88aa', snow: '#f4f6ff' };
  return (
    <>
      <HillShade ridge="far" color="#a9b2dc" opacity={0.3} dx={24} dy={8} />
      <HillShade ridge="haze" color="#a7b1de" opacity={0.35} />
      {[[10, 16], [12, 22], [14, 14], [30, 15], [46, 18], [48, 13], [80, 20], [82, 15], [94, 17]].map(([x, w]) => (
        <Prop key={x} x={x} bottom={onRidge('haze', x, 0.6)} w={w * 0.7} wm={w * 0.6}>
          <TinyPine {...pine} />
        </Prop>
      ))}
      {[[60, 24], [63.5, 20], [67, 22]].map(([x, w]) => (
        <Prop key={x} x={x} bottom={onRidge('haze', x, 0.4)} w={w} wm={w * 0.8}>
          <TinyHouse wall="#efe3e6" roof="#9d8fb8" window="#ffd98a" snow="#fbfcff" />
        </Prop>
      ))}
    </>
  );
}

function Hills({ variant }) {
  const big = variant === 'hero';
  const pine = { body: '#6f8a8f', shade: '#5b767c', snow: '#ffffff' };
  return (
    <>
      <HillShade ridge="back" color={SNOW_DEEP} opacity={0.4} dx={22} dy={8} />
      <HillShade ridge="front" color={SNOW_DEEP} opacity={0.42} />
      {[[11, 20], [13, 28], [15, 18], [50, 22], [52.5, 30], [55, 20], [86, 26], [88.5, 18]].map(([x, w]) => (
        <Prop key={x} x={x} bottom={onRidge('back', x)} w={w * (big ? 0.9 : 0.75)} wm={w * 0.7}>
          <TinyPine {...pine} />
        </Prop>
      ))}
      {[[26, 34], [28.5, 46], [31, 30], [78, 40], [80.5, 30]].map(([x, w]) => (
        <Prop key={x} x={x} bottom={onRidge('front', x)} w={w * (big ? 1 : 0.8)} wm={w * 0.75} only={x < 28 || x > 75 ? 'desktop' : undefined}>
          <Pine snowShade={SNOW_SHADE} />
        </Prop>
      ))}
      <Prop x={42} bottom={onRidge('front', 42, 0.6)} w={big ? 40 : 32} wm={30} only="desktop">
        <TinyHouse wall="#f1e2dc" roof="#9d8fb8" window="#ffd98a" snow="#ffffff" />
      </Prop>
    </>
  );
}

function Ground({ variant }) {
  return (
    <>
      <div className="sp-band sp-drifts" aria-hidden="true">
        <svg viewBox="0 0 1000 60" preserveAspectRatio="none">
          <path d={DRIFTS[0]} fill={SNOW_SHADE} opacity="0.4" />
          <path d={DRIFTS[1]} fill="#ffffff" opacity="0.85" />
        </svg>
      </div>
      <Speckles colors={['#ffffff', '#dfe5fb', null, SNOW_SHADE]} opacity={0.75} />
      {variant === 'hero' && (
        <>
          <Pines list={[[4, 120, 44, null, 8], [11, 90, 30, 'desktop'], [56, 70, 52, 'desktop']]} />
          <House x={88} xm={80} w="clamp(200px, 19vw, 290px)" wm={150} depth={30} />
          <Prop x={38} xm={20} bottom={onGround(18)} w={92} wm={66}>
            <Snowman />
          </Prop>
          <Wind rows={[['calc(var(--stand) + 110px)', 0], ['calc(var(--stand) + 160px)', 6], ['calc(var(--stand) + 70px)', 10]]} />
        </>
      )}
      {variant === 'finale' && (
        <>
          <House x={16} xm={22} w="clamp(190px, 18vw, 260px)" wm={150} depth={30} />
          <Pines list={[[34, 80, 40, 'desktop'], [92, 110, 36, null, 88], [97, 80, 26, 'desktop']]} />
          <Prop x={82} bottom={onGround(16)} w={84} only="desktop">
            <Snowman />
          </Prop>
          <Wind rows={[['calc(var(--stand) + 120px)', 2], ['calc(var(--stand) + 70px)', 8]]} />
        </>
      )}
      {variant === 'lane' && (
        <>
          <Pines list={[[5, 100, 34, null, 12], [12, 74, 24, 'desktop'], [94, 96, 30, null, 88]]} />
          <House x={66} w={180} depth={36} wm={120} xm={62} />
          <Prop x={30} bottom={onGround(20)} w={76} only="desktop">
            <Snowman />
          </Prop>
          <Wind rows={[['calc(var(--stand) + 90px)', 1], ['calc(var(--stand) + 140px)', 7]]} />
        </>
      )}
    </>
  );
}

function Front({ variant }) {
  const corners = variant !== 'lane';
  return (
    <>
      <div className="sp-front-fringe">
        <svg className="sp-fringe" viewBox="0 0 1600 64" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <path d={BANKS.back} fill={SNOW_SHADE} />
          <path d={BANKS.front} fill="#ffffff" />
        </svg>
      </div>
      {corners && (
        <>
          <Prop x={5} xm={10} bottom="calc(var(--stand) * 0.3)" w={120} wm={80}>
            <Holly />
          </Prop>
          <Prop x={95} bottom="calc(var(--stand) * 0.34)" w={108} only="desktop" flip>
            <Holly />
          </Prop>
        </>
      )}
    </>
  );
}

export default { Sky, Distant, Hills, Ground, Front };
