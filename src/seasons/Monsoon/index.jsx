// Monsoon, the world of rain: heavy layered clouds that slowly dim and lift, a wet
// road with puddles and paper boats, a warm street lamp and lush, dripping leaves.
import { useId } from 'react';
import { onRidge } from '../../components/SeasonalBackground/geometry.js';
import {
  CloudBank,
  DriftCloud,
  GrassFringe,
  HillShade,
  LeafyPlant,
  Prop,
  Puddle,
  Speckles,
  Tree,
  TinyHouse,
  TinyTree,
  onGround,
} from '../../components/SeasonalBackground/props.jsx';

const DARK = { body: '#97a3c0', shade: '#7f8bab', light: '#9ca8c4' };
const SOFT = { body: '#b8c1d7', shade: '#9ca7c2', light: '#bdc6db' };
const LUSH = { shape: 'round', shade: '#2f6a4c', mid: '#468a62', light: '#6fb486', line: '#22503a', trunk: '#5e4a44', trunkLight: '#7a645c', dot: '#e6f1ff', dotSize: 0.55 };
const BUSHY = { shape: 'round', shade: '#3d7a5a', mid: '#5a9a72', light: '#86c397', line: '#2b5e45' };

const FAN = [[-64, 46, 0], [-36, 60, 1], [-8, 68, 0], [22, 62, 1], [52, 48, 0]];
const TALL = [[-40, 52, 0], [-14, 70, 1], [12, 74, 0], [38, 58, 1]];

function Road() {
  const id = useId().replace(/[^\w-]/g, '');
  return (
    <div className="sp-band sp-road" aria-hidden="true">
      <svg viewBox="0 0 1000 60" preserveAspectRatio="none">
        <linearGradient id={`rd${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7d86a2" />
          <stop offset="1" stopColor="#959eb7" />
        </linearGradient>
        <path d="M-10 9Q250 3 500 8T1010 7V58H-10Z" fill={`url(#rd${id})`} />
        <path d="M-10 9Q250 3 500 8T1010 7" stroke="#b7c0d6" strokeWidth="3" fill="none" vectorEffect="non-scaling-stroke" />
        <path d="M-10 56Q250 52 500 55T1010 54" stroke="#6b7491" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke" opacity="0.6" />
        <g fill="#c9d1e4" opacity="0.55">
          <ellipse cx="120" cy="24" rx="70" ry="1.6" />
          <ellipse cx="330" cy="40" rx="90" ry="1.8" />
          <ellipse cx="560" cy="22" rx="60" ry="1.4" />
          <ellipse cx="760" cy="38" rx="100" ry="1.8" />
          <ellipse cx="930" cy="26" rx="50" ry="1.4" />
        </g>
      </svg>
    </div>
  );
}

function Lamp() {
  return (
    <div className="sp-lamp">
      <span className="sp-lamp__glow" />
      <svg viewBox="0 0 60 300" aria-hidden="true">
        <ellipse className="sp-shadow" cx="30" cy="297" rx="18" ry="3.5" />
        <path d="M24 296L26 70H34L36 296Z" fill="#4c5570" />
        <path d="M30 296L30 70H34L36 296Z" fill="#3a4259" />
        <path d="M20 296Q30 284 40 296Z" fill="#3a4259" />
        <path d="M18 66H42L38 58H22Z" fill="#3a4259" />
        <path d="M20 58L16 30H44L40 58Z" fill="#ffe2a0" />
        <path d="M24 56L22 32H38L36 56Z" fill="#fff4d0" />
        <path d="M30 30V58M18 44H42" stroke="#4c5570" strokeWidth="1.6" />
        <path d="M12 30Q30 14 48 30Z" fill="#4c5570" />
        <circle cx="30" cy="16" r="3" fill="#4c5570" />
      </svg>
    </div>
  );
}

/** Warm light from the lamp, reflected in the wet road. */
function LampReflection() {
  return (
    <svg viewBox="0 0 40 30" aria-hidden="true">
      <ellipse cx="20" cy="8" rx="16" ry="4" fill="#ffd98a" opacity="0.35" />
      <path d="M16 4H24L22 28H18Z" fill="#ffe2a0" opacity="0.45" />
    </svg>
  );
}

function PaperBoat() {
  return (
    <svg viewBox="0 0 60 36" aria-hidden="true">
      <path d="M4 22H56L48 32H12Z" fill="#f7f8fc" />
      <path d="M30 22H56L48 32H30Z" fill="#dfe3ee" />
      <path d="M18 22L30 2L42 22Z" fill="#ffffff" />
      <path d="M30 2L42 22H30Z" fill="#e7eaf3" />
      <path d="M4 22H56" stroke="#c8cede" strokeWidth="1" />
    </svg>
  );
}

function Frog() {
  return (
    <svg viewBox="0 0 50 38" aria-hidden="true">
      <ellipse className="sp-shadow" cx="25" cy="36" rx="18" ry="2.4" />
      <path d="M8 34Q4 20 14 14Q25 8 36 14Q46 20 42 34Z" fill="#6fae6b" />
      <path d="M8 34Q6 26 12 22Q18 30 25 30Q32 30 38 22Q44 26 42 34Z" fill="#8cc788" />
      <circle cx="15" cy="12" r="7" fill="#6fae6b" />
      <circle cx="35" cy="12" r="7" fill="#6fae6b" />
      <circle cx="15" cy="11" r="4.4" fill="#fff" />
      <circle cx="35" cy="11" r="4.4" fill="#fff" />
      <circle cx="16" cy="11.6" r="2.4" fill="#2f3a3a" />
      <circle cx="36" cy="11.6" r="2.4" fill="#2f3a3a" />
      <circle cx="16.8" cy="10.6" r="0.8" fill="#fff" />
      <circle cx="36.8" cy="10.6" r="0.8" fill="#fff" />
      <path d="M19 21Q25 25 31 21" stroke="#2f5a34" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <ellipse cx="13" cy="21" rx="3" ry="1.6" fill="#f2a3a8" opacity="0.7" />
      <ellipse cx="37" cy="21" rx="3" ry="1.6" fill="#f2a3a8" opacity="0.7" />
      <path d="M6 34Q2 34 3 31M44 34Q48 34 47 31" stroke="#5a9757" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function Plant({ leaves = FAN, ...prop }) {
  return (
    <Prop anim="sway-soft" d={7} {...prop}>
      <LeafyPlant leaves={leaves} />
    </Prop>
  );
}

function Sky() {
  return (
    <>
      <CloudBank />
      <DriftCloud y="1%" w={340} wm={220} d={300} at={0.24} shape={1} {...DARK} />
      <DriftCloud y="17%" w={260} wm={170} d={260} at={0.64} shape={2} opacity={0.55} {...SOFT} />
      <DriftCloud y="30%" w={180} wm={120} d={220} at={0.9} shape={2} opacity={0.5} {...SOFT} />
      <div className="sp-dim" />
    </>
  );
}

function Distant() {
  const tree = { crown: '#8ea7a6', shade: '#7a9494', trunk: '#7d8a92', tall: true };
  return (
    <>
      {[[12, 16], [14, 22], [16.5, 14], [44, 18], [46.5, 24], [49, 15], [74, 20], [76.5, 14], [90, 18], [92.5, 22]].map(([x, w]) => (
        <Prop key={x} x={x} bottom={onRidge('haze', x, 0.6)} w={w * 0.8} wm={w * 0.65}>
          <TinyTree {...tree} />
        </Prop>
      ))}
      <Prop x={62} bottom={onRidge('haze', 62, 0.4)} w={24} wm={20}>
        <TinyHouse wall="#dfe2ea" roof="#8a7c96" window="#f6dc9a" />
      </Prop>
      <div className="sp-mist" />
    </>
  );
}

function Hills({ variant }) {
  const big = variant === 'hero';
  return (
    <>
      <HillShade ridge="back" color="#5b6b88" opacity={0.12} />
      <HillShade ridge="front" color="#2f5a48" opacity={0.2} />
      {[[12, 26], [14.5, 34], [51, 30], [53.5, 40], [56, 26], [87, 30], [89.5, 24]].map(([x, w]) => (
        <Prop key={x} x={x} bottom={onRidge('back', x)} w={w * (big ? 1 : 0.8)} wm={w * 0.75}>
          <TinyTree crown="#86aa98" shade="#6e9483" trunk="#6f6a6a" tall />
        </Prop>
      ))}
      <Prop x={28} bottom={onRidge('front', 28)} w={big ? 70 : 56} wm={50} anim="sway-soft" d={9}>
        <Tree {...BUSHY} />
      </Prop>
      <Prop x={31} bottom={onRidge('front', 31)} w={big ? 44 : 36} wm={32}>
        <Tree {...BUSHY} />
      </Prop>
      <Prop x={79} bottom={onRidge('front', 79)} w={big ? 62 : 50} only="desktop" anim="sway-soft" d={10} delay={3}>
        <Tree {...BUSHY} />
      </Prop>
    </>
  );
}

const specks = <Speckles colors={['#d9e6f7', '#b8cbe6', null, '#f2f6ff']} mark="#4f7a64" opacity={0.85} />;

function Ground({ variant }) {
  if (variant === 'hero') {
    return (
      <>
        {specks}
        <Road />
        <Prop x={91} xm={82} bottom={onGround(40)} w="clamp(190px, 20vw, 300px)" wm={140} anim="sway-soft" d={10}>
          <Tree {...LUSH} />
        </Prop>
        <Plant x={7} xm={10} bottom={onGround(36)} w={195} wm={100} />
        <Plant x={24} bottom={onGround(42)} w={125} only="desktop" leaves={TALL} delay={2} />
        <Plant x={47} bottom={onGround(40)} w={143} only="desktop" delay={4} />
        <Prop x={56} xm={20} bottom={onGround(26)} w={54} wm={40}>
          <Lamp />
        </Prop>
        <Prop x={56} xm={20} bottom={onGround(-20)} w={44} wm={34}>
          <LampReflection />
        </Prop>
        <Prop x={35} xm={28} bottom={onGround(-14)} w={170} wm={110}>
          <Puddle ripples={3} />
        </Prop>
        <Prop x={33} xm={24} bottom={onGround(-12)} w={56} wm={38} anim="bob" d={3.5}>
          <PaperBoat />
        </Prop>
        <Prop x={86} bottom={onGround(-18)} w={150} only="desktop">
          <Puddle />
        </Prop>
        <Prop x={44} bottom={onGround(12)} w={56} only="desktop">
          <Frog />
        </Prop>
      </>
    );
  }
  if (variant === 'finale') {
    return (
      <>
        {specks}
        <Road />
        <Prop x={11} xm={20} bottom={onGround(40)} w="clamp(170px, 17vw, 250px)" wm={140} anim="sway-soft" d={10}>
          <Tree {...LUSH} />
        </Prop>
        <Plant x={30} bottom={onGround(36)} w={156} only="desktop" />
        <Prop x={84} xm={86} bottom={onGround(24)} w={50} wm={38}>
          <Lamp />
        </Prop>
        <Prop x={84} xm={86} bottom={onGround(-20)} w={40} wm={32}>
          <LampReflection />
        </Prop>
        <Plant x={93} bottom={onGround(30)} w={143} only="desktop" leaves={TALL} delay={3} />
        <Prop x={40} xm={38} bottom={onGround(-16)} w={160} wm={110}>
          <Puddle ripples={3} />
        </Prop>
        <Prop x={38} xm={34} bottom={onGround(-13)} w={52} wm={36} anim="bob" d={3.5}>
          <PaperBoat />
        </Prop>
        <Prop x={48} bottom={onGround(10)} w={52} only="desktop">
          <Frog />
        </Prop>
      </>
    );
  }
  return (
    <>
      {specks}
      <Road />
      <Prop x={6} xm={14} bottom={onGround(34)} w="clamp(130px, 12vw, 180px)" wm={110} anim="sway-soft" d={10}>
        <Tree {...LUSH} />
      </Prop>
      <Plant x={22} bottom={onGround(34)} w={143} only="desktop" />
      <Prop x={52} xm={60} bottom={onGround(24)} w={44} wm={36}>
        <Lamp />
      </Prop>
      <Prop x={52} xm={60} bottom={onGround(-18)} w={36} wm={30}>
        <LampReflection />
      </Prop>
      <Plant x={74} bottom={onGround(36)} w={130} only="desktop" leaves={TALL} delay={3} />
      <Plant x={93} xm={88} bottom={onGround(34)} w={169} wm={90} delay={5} />
      <Prop x={34} xm={36} bottom={onGround(-14)} w={150} wm={100}>
        <Puddle ripples={3} />
      </Prop>
      <Prop x={33} xm={34} bottom={onGround(-12)} w={50} wm={34} anim="bob" d={3.5}>
        <PaperBoat />
      </Prop>
      <Prop x={78} bottom={onGround(-16)} w={130} only="desktop">
        <Puddle />
      </Prop>
    </>
  );
}

function Front({ variant }) {
  const corners = variant !== 'lane';
  return (
    <>
      <div className="sp-front-fringe">
        <GrassFringe back="#355f4c" front="#5c8f70" base="transparent" />
      </div>
      {corners && (
        <>
          <Plant x={3} xm={6} bottom="0px" w={195} wm={96} leaves={FAN} delay={1} />
          <Plant x={97} bottom="0px" w={182} only="desktop" leaves={TALL} delay={2} />
        </>
      )}
    </>
  );
}

export default { Sky, Distant, Hills, Ground, Front };
