// Summer, the world of sunshine: a warm sun, sunflowers, a mango tree and a picnic of
// watermelon and mangoes, a kite and balloons floating in the bright air.
import { useId } from 'react';
import { onRidge } from '../../components/SeasonalBackground/geometry.js';
import {
  Contours,
  DriftCloud,
  FlowerPatch,
  Flutter,
  GrassFringe,
  HillShade,
  Prop,
  SkyAt,
  Speckles,
  Sun,
  Sunflower,
  Tree,
  TinyHouse,
  TinyTree,
  Tuft,
  onGround,
} from '../../components/SeasonalBackground/props.jsx';

const MANGO_TREE = { shape: 'round', shade: '#4c8a3a', mid: '#66a64a', light: '#93c96a', line: '#376b2b', trunk: '#7b5646', trunkLight: '#9f7462', fruit: 'mango' };
const MEADOW_TREE = { shape: 'round', shade: '#6aa24a', mid: '#88bd5f', light: '#b4da82', line: '#4d8a3a' };
const CLOUD = { body: '#ffffff', shade: '#d3ebf7', light: '#ffffff' };

const DAISIES = [[10, 30, 'daisy', '#ffffff', '#fff1c9'], [22, 42, 'daisy', '#ffe27a', '#f6c445'], [34, 26, 'daisy', '#ffffff', '#fde7d0'], [46, 36, 'puff', '#ffb27a', '#f28c55']];

function Slice({ x, y, rot = 0, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M-17 4Q0 14 17 4L17.5 7Q0 17.5 -17.5 7Z" fill="#3f8a45" />
      <path d="M-16 4Q0 12 16 4" stroke="#8fd17a" strokeWidth="1.6" fill="none" />
      <path d="M-15.5 2Q0 10 15.5 2L16 4Q0 12.5 -16 4Z" fill="#effadf" />
      <path d="M0 -21L15.5 2Q0 10 -15.5 2Z" fill="#f2606f" />
      <path d="M0 -21L-9 -3Q-5 0 -2 0Z" fill="#ff8f9b" />
      {[[-5, -3], [4, -6], [0, 1], [7, 0], [-8, 1]].map(([sx, sy]) => (
        <ellipse key={sx} cx={sx} cy={sy} rx="0.9" ry="1.6" fill="#3a2626" />
      ))}
    </g>
  );
}

function Mango({ x, y, rot = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <ellipse cx="1" cy="7" rx="12" ry="3" fill="#000" opacity="0.1" />
      <path d="M-12 0C-12 -9 -3 -12 4 -10C12 -8 14 0 10 5C6 9 -10 8 -12 0Z" fill="#f7b538" />
      <path d="M2 -10C10 -8 14 0 10 5C7 8 1 8 -2 7C5 4 8 -3 2 -10Z" fill="#ef8a3e" />
      <ellipse cx="-5" cy="-4" rx="3.5" ry="2" fill="#ffe08a" />
      <path d="M-10 -5Q-14 -12 -6 -12Q-6 -7 -10 -5Z" fill="#5f9a3c" />
    </g>
  );
}

function Picnic() {
  const id = useId().replace(/[^\w-]/g, '');
  const cloth = 'M34 60Q120 54 204 58L232 94Q120 100 6 95Z';
  return (
    <svg viewBox="0 0 240 104" aria-hidden="true">
      <ellipse className="sp-shadow" cx="120" cy="98" rx="116" ry="6" />
      <clipPath id={`pc${id}`}>
        <path d={cloth} />
      </clipPath>
      <path d={cloth} fill="#fff1ec" />
      <g clipPath={`url(#pc${id})`} fill="#f4a0a8" opacity="0.55">
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} d={`M${38 + i * 16} 50L${46 + i * 16} 50L${30 + i * 22} 100L${18 + i * 22} 100Z`} />
        ))}
        <path d="M0 62H240V68H0ZM0 74H240V81H0ZM0 87H240V94H0Z" />
      </g>
      <path d="M6 95Q120 100 232 94L233 99Q120 106 5 100Z" fill="#e98d96" />
      {/* basket */}
      <path d="M168 50Q186 20 204 50" stroke="#a8743f" strokeWidth="3.5" fill="none" />
      <path d="M170 52Q182 44 190 50Q198 44 204 52Z" fill="#f6a6a6" />
      <path d="M162 50H210L204 76H168Z" fill="#d39a5f" />
      <path d="M163 56H209M165 63H207M166 70H206" stroke="#b67d45" strokeWidth="1.6" />
      <path d="M176 50V76M186 50V76M196 50V76" stroke="#b67d45" strokeWidth="1" opacity="0.7" />
      {/* half watermelon, cut side up */}
      <path d="M38 70A24 15 0 0 0 86 70Z" fill="#3f8a45" />
      <path d="M44 74Q52 82 62 84M60 72Q66 82 76 82" stroke="#6fb85e" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <ellipse cx="62" cy="70" rx="24" ry="6.5" fill="#effadf" />
      <ellipse cx="62" cy="70" rx="21" ry="5" fill="#f2606f" />
      <ellipse cx="57" cy="68.6" rx="9" ry="2" fill="#ff8f9b" />
      <Slice x={104} y={74} rot={-6} />
      <Slice x={132} y={80} rot={10} s={0.9} />
      <Mango x={152} y={86} rot={-8} />
      <Mango x={170} y={89} rot={12} />
    </svg>
  );
}

function Kite() {
  return (
    <svg viewBox="0 0 90 170" aria-hidden="true">
      <path d="M40 80C30 104 52 118 40 140C32 154 44 162 40 170" stroke="#7a5a4a" strokeWidth="1.2" fill="none" />
      {[[38, 100, '#7ec4e6'], [44, 124, '#f28c8c'], [37, 148, '#ffd27a']].map(([x, y, c]) => (
        <path key={y} d={`M${x} ${y}l-7 -5v10Zm0 0l7 -5v10Z`} fill={c} />
      ))}
      <path d="M40 4L68 40L40 82L14 40Z" fill="#f6efe2" />
      <path d="M40 4L68 40L40 40Z" fill="#f28c8c" />
      <path d="M40 40L40 82L14 40Z" fill="#7ec4e6" />
      <path d="M40 40L68 40L40 82Z" fill="#f6c86b" />
      <path d="M40 4V82M14 40H68" stroke="#a5785e" strokeWidth="1.6" />
      <path d="M40 4L68 40L40 82L14 40Z" fill="none" stroke="#c46a55" strokeWidth="1.2" opacity="0.5" />
    </svg>
  );
}

function Balloons() {
  return (
    <svg viewBox="0 0 70 150" aria-hidden="true">
      <path d="M20 46Q30 100 36 150M36 34Q38 90 36 150M54 50Q42 100 36 150" stroke="#8d7a6e" strokeWidth="1" fill="none" />
      {[[20, 28, '#f6a6c1', '#e682a5'], [54, 32, '#9fd2ee', '#76b6dc'], [36, 18, '#ffd779', '#f2b64a']].map(([x, y, c, d]) => (
        <g key={x}>
          <ellipse cx={x} cy={y} rx="14" ry="17" fill={d} />
          <ellipse cx={x - 1.5} cy={y - 1.5} rx="12" ry="15" fill={c} />
          <ellipse cx={x - 5} cy={y - 7} rx="3" ry="5" fill="#fff" opacity="0.7" />
          <path d={`M${x - 2} ${y + 17}h4l-2 3z`} fill={d} />
        </g>
      ))}
    </svg>
  );
}

function Bunting() {
  const flags = ['#f28c8c', '#ffd27a', '#7ec4e6', '#9fd48a', '#f6a6c1', '#ffd27a', '#7ec4e6', '#f28c8c', '#9fd48a'];
  return (
    <svg viewBox="0 0 300 150" aria-hidden="true">
      <ellipse className="sp-shadow" cx="8" cy="148" rx="10" ry="2.4" />
      <ellipse className="sp-shadow" cx="292" cy="148" rx="10" ry="2.4" />
      <path d="M5 148V10H11V148ZM289 148V14H295V148Z" fill="#a8774f" />
      <path d="M9 148V10H11V148ZM293 148V14H295V148Z" fill="#8a5f3c" />
      <path d="M8 14Q150 52 292 18" stroke="#8d6a56" strokeWidth="1.4" fill="none" />
      {flags.map((c, i) => {
        const t = (i + 0.7) / (flags.length + 0.4);
        const u = 1 - t;
        const x = u * u * 8 + 2 * u * t * 150 + t * t * 292;
        const y = u * u * 14 + 2 * u * t * 52 + t * t * 18;
        return <path key={i} d={`M${x - 9} ${y - 1}L${x + 9} ${y + 1}L${x + 1} ${y + 20}Z`} fill={c} />;
      })}
    </svg>
  );
}

function Birds() {
  return (
    <svg viewBox="0 0 80 30" aria-hidden="true">
      <path d="M4 14Q10 6 16 14Q22 6 28 14M40 22Q44 17 48 22Q52 17 56 22M58 6Q61 2 64 6Q67 2 70 6" stroke="#6b7f91" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function Sunflowers({ x, xm, bottom, w, wm, only, heights = [1, 0.82, 0.92] }) {
  return heights.map((h, i) => (
    <Prop
      key={i}
      x={x + i * 2.4}
      xm={xm === undefined ? undefined : xm + i * 6}
      bottom={bottom}
      w={w * h}
      wm={wm * h}
      only={only}
      anim="sway"
      d={6 + i}
      delay={i * 1.7}
      z={i === 1 ? 1 : 0}
    >
      <Sunflower />
    </Prop>
  ));
}

function Sky() {
  return (
    <>
      <SkyAt x="80%" y="16%" w="clamp(84px, 8.5vw, 132px)" wm="68px" xm="78%" ym="36%">
        <Sun core="#fff8d6" rim="#ffd66b" halo="rgba(255, 226, 140, 0.8)" rays="#ffe7a3" />
      </SkyAt>
      <SkyAt x="38%" y="40%" w="72px" wm="54px">
        <div className="is-float">
          <Birds />
        </div>
      </SkyAt>
      <DriftCloud y="4%" w={150} wm={100} d={130} at={0.2} shape={1} {...CLOUD} />
      <DriftCloud y="28%" w={110} wm={80} d={110} at={0.62} shape={2} opacity={0.7} {...CLOUD} />
      <DriftCloud y="6%" w={120} wm={86} d={150} at={0.86} shape={2} {...CLOUD} />
    </>
  );
}

function Distant() {
  const tree = { crown: '#a8d39b', shade: '#8fc28b', trunk: '#9a8a7a' };
  return (
    <>
      <Contours ridge="haze" colors={['#e8e3a2', '#b9dca0', '#e8e3a2', '#b9dca0']} step={6} opacity={0.55} />
      {[[14, 16], [16.5, 12], [33, 14], [57, 15], [59.5, 11], [79, 15], [93, 14]].map(([x, w]) => (
        <Prop key={x} x={x} bottom={onRidge('haze', x, 0.6)} w={w} wm={w * 0.8}>
          <TinyTree {...tree} />
        </Prop>
      ))}
      <Prop x={68} bottom={onRidge('haze', 68, 0.4)} w={24} wm={20}>
        <TinyHouse wall="#fbf0e0" roof="#d7735b" window="#fff2c2" />
      </Prop>
    </>
  );
}

function Hills({ variant }) {
  const big = variant === 'hero';
  return (
    <>
      <Contours ridge="back" colors={['#eee39a', '#a9d07a', '#eee39a', '#a9d07a']} step={6} opacity={0.4} />
      <HillShade ridge="front" color="#4f8a37" opacity={0.18} />
      {[[13, 30], [52, 34], [55, 22], [88, 30], [90.5, 20]].map(([x, w]) => (
        <Prop key={x} x={x} bottom={onRidge('back', x)} w={w * (big ? 1 : 0.8)} wm={w * 0.75}>
          <TinyTree crown="#9fcf7a" shade="#7eb35f" trunk="#866657" />
        </Prop>
      ))}
      <Prop x={28} bottom={onRidge('front', 28)} w={big ? 66 : 52} wm={48} anim="sway-soft" d={9}>
        <Tree {...MEADOW_TREE} />
      </Prop>
      <Prop x={78.5} bottom={onRidge('front', 78.5)} w={big ? 58 : 46} only="desktop" anim="sway-soft" d={10} delay={3}>
        <Tree {...MEADOW_TREE} />
      </Prop>
    </>
  );
}

const specks = <Speckles colors={['#ffe27a', '#ffffff', '#f6c445', '#ffb27a']} mark="#6c9f45" />;

function Ground({ variant }) {
  if (variant === 'hero') {
    return (
      <>
        {specks}
        <Sunflowers x={6} xm={8} bottom={onGround(30)} w={62} wm={46} />
        <Prop x={88} xm={81} bottom={onGround(28)} w="clamp(190px, 21vw, 310px)" wm={140} anim="sway-soft" d={10}>
          <Tree {...MANGO_TREE} />
        </Prop>
        <Prop x={37} bottom={onGround(8)} w="clamp(210px, 19vw, 280px)" only="desktop">
          <Picnic />
        </Prop>
        <Sunflowers x={53} bottom={onGround(36)} w={54} only="desktop" heights={[0.9, 1]} />
        <Prop x={57} bottom={onGround(250)} w={70} only="desktop" anim="float" d={8}>
          <Kite />
        </Prop>
        <Prop x={22} bottom={onGround(34)} w={30} wm={26}>
          <Tuft />
        </Prop>
        <Flutter x={30} bottom={onGround(130)} wing="#ffb46b" wingShade="#f08c3e" spot="#fff3c8" only="desktop" />
        <Flutter x={80} xm={22} bottom={onGround(220)} d={18} delay={4} wing="#ffe27a" wingShade="#f6c445" spot="#fff" />
      </>
    );
  }
  if (variant === 'finale') {
    return (
      <>
        {specks}
        <Prop x={12} xm={20} bottom={onGround(30)} w="clamp(170px, 17vw, 250px)" wm={140} anim="sway-soft" d={10}>
          <Tree {...MANGO_TREE} />
        </Prop>
        <Prop x={33} bottom={onGround(26)} w="clamp(220px, 22vw, 320px)" only="desktop">
          <Bunting />
        </Prop>
        <Prop x={33} bottom={onGround(10)} w={180} only="desktop">
          <Picnic />
        </Prop>
        <Sunflowers x={84} xm={80} bottom={onGround(28)} w={60} wm={44} />
        <Prop x={46} bottom={onGround(60)} w={56} only="desktop" anim="float" d={7}>
          <Balloons />
        </Prop>
        <Flutter x={74} bottom={onGround(180)} wing="#ffb46b" wingShade="#f08c3e" />
      </>
    );
  }
  return (
    <>
      {specks}
      <Sunflowers x={4} xm={6} bottom={onGround(30)} w={56} wm={40} />
      <Prop x={36} bottom={onGround(14)} w={190} only="desktop">
        <Picnic />
      </Prop>
      <Prop x={45} bottom={onGround(40)} w={50} only="desktop" anim="float" d={7}>
        <Balloons />
      </Prop>
      <Prop x={70} bottom={onGround(44)} w={110} only="desktop" anim="sway-soft" d={9}>
        <Tree {...MEADOW_TREE} />
      </Prop>
      <Prop x={92} xm={84} bottom={onGround(32)} w="clamp(130px, 12vw, 180px)" wm={110} anim="sway-soft" d={10} delay={4}>
        <Tree {...MANGO_TREE} />
      </Prop>
      <Flutter x={56} bottom={onGround(150)} wing="#ffb46b" wingShade="#f08c3e" />
    </>
  );
}

function Front({ variant }) {
  const corners = variant !== 'lane';
  return (
    <>
      <div className="sp-front-fringe">
        <GrassFringe back="#5f9440" front="#a2d167" base="transparent" />
      </div>
      {corners && (
        <>
          <Prop x={5} xm={10} bottom="4px" w={90} wm={64}>
            <FlowerPatch width={58} flowers={DAISIES} />
          </Prop>
          <Prop x={93} bottom="8px" w={84} only="desktop">
            <FlowerPatch width={58} flowers={DAISIES} />
          </Prop>
        </>
      )}
    </>
  );
}

export default { Sky, Distant, Hills, Ground, Front };
