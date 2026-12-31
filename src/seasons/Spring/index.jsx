// Spring, the world of blossoms: cherry trees, nodding flowers, butterflies, a soft sun.
import { onRidge } from '../../components/SeasonalBackground/geometry.js';
import {
  DriftCloud,
  FlowerPatch,
  Flutter,
  GrassFringe,
  HillShade,
  Prop,
  SkyAt,
  Speckles,
  Sun,
  Tree,
  TinyHouse,
  TinyTree,
  Tuft,
  onGround,
} from '../../components/SeasonalBackground/props.jsx';

const BLOSSOM = {
  shape: 'blossom',
  shade: '#ea92b1',
  mid: '#f6b8cc',
  light: '#fde1ea',
  line: '#c46a8d',
  trunk: '#7a5650',
  trunkLight: '#a07a6e',
  dot: '#fff6f9',
  dotCore: '#ef8cae',
};
const PALE_BLOSSOM = { ...BLOSSOM, shade: '#f0a9c0', mid: '#fbd0dc', light: '#fff0f4', dotCore: '#f4a3bd' };
const LEAFY = { shape: 'round', shade: '#7eb46c', mid: '#9fcc84', light: '#c7e5a8', line: '#5f9452' };

const PINK = ['#f49bb7', '#e67799'];
const CORAL = ['#f7a08c', '#e9806c'];
const LILAC = ['#c3a6ea', '#a486d6'];
const BUTTER = ['#fbe08a', '#f2c95b'];
const SKY = ['#a9cdf2', '#86b2e4'];
const WHITE = ['#ffffff', '#f6e7ee'];

const PATCHES = [
  [[12, 46, 'tulip', ...PINK], [26, 58, 'daisy', ...WHITE], [40, 40, 'puff', ...LILAC], [52, 52, 'tulip', ...CORAL], [66, 38, 'daisy', ...BUTTER]],
  [[10, 40, 'daisy', ...BUTTER], [24, 54, 'tulip', ...LILAC], [38, 44, 'puff', ...PINK], [52, 34, 'daisy', ...SKY]],
  [[12, 50, 'tulip', ...CORAL], [24, 38, 'daisy', ...WHITE], [36, 58, 'tulip', ...PINK], [50, 42, 'puff', ...SKY], [64, 52, 'daisy', ...PINK]],
];

function Patch({ i = 0, ...prop }) {
  const flowers = PATCHES[i];
  const width = flowers.at(-1)[0] + 12;
  return (
    <Prop {...prop}>
      <FlowerPatch width={width} flowers={flowers} />
    </Prop>
  );
}

function Sky() {
  return (
    <>
      <SkyAt x="80%" y="15%" w="clamp(78px, 8vw, 124px)" wm="64px" xm="78%" ym="36%">
        <Sun core="#fffaf0" rim="#ffe6cf" halo="rgba(255, 226, 216, 0.85)" />
      </SkyAt>
      <DriftCloud y="3%" w={240} wm={150} d={190} at={0.12} shape={0} />
      <DriftCloud y="24%" w={150} wm={100} d={150} at={0.55} shape={2} opacity={0.7} />
      <DriftCloud y="5%" w={200} wm={130} d={220} at={0.78} shape={1} />
      <DriftCloud y="33%" w={120} wm={84} d={170} at={0.33} shape={2} shade="#f1dbe8" opacity={0.65} />
    </>
  );
}

function Distant() {
  const pink = { crown: '#f3c2d3', shade: '#e5a7bf', trunk: '#a68a95' };
  const green = { crown: '#bcd7b4', shade: '#a2c49c', trunk: '#a68a95' };
  return (
    <>
      {[[18, 18, pink], [21, 13, green], [47, 15, pink], [49.5, 20, pink], [52, 14, green], [71, 16, pink], [86, 19, pink], [88.5, 13, green]].map(
        ([x, w, c]) => (
          <Prop key={x} x={x} bottom={onRidge('haze', x, 0.6)} w={w} wm={w * 0.8}>
            <TinyTree {...c} />
          </Prop>
        ),
      )}
      <Prop x={62} bottom={onRidge('haze', 62, 0.4)} w={24} wm={20}>
        <TinyHouse wall="#f7ebe2" roof="#d9909a" window="#fbe3a8" />
      </Prop>
      <Prop x={38} bottom={onRidge('far', 38, 0.5)} w={12} only="desktop">
        <TinyTree {...pink} />
      </Prop>
    </>
  );
}

function Hills({ variant }) {
  const big = variant === 'hero';
  return (
    <>
      <HillShade ridge="front" color="#4f8a4f" opacity={0.16} />
      {[[13, 30], [17, 22], [52, 34], [55.5, 24], [88, 30]].map(([x, w]) => (
        <Prop key={x} x={x} bottom={onRidge('back', x)} w={w * (big ? 1 : 0.8)} wm={w * 0.75}>
          <TinyTree crown="#f6c9d8" shade="#e9a9c1" trunk="#8e6f6a" />
        </Prop>
      ))}
      <Prop x={28} bottom={onRidge('front', 28)} w={big ? 74 : 58} wm={52} anim="sway-soft" d={9}>
        <Tree {...PALE_BLOSSOM} />
      </Prop>
      <Prop x={31.5} bottom={onRidge('front', 31.5)} w={big ? 40 : 32} wm={30}>
        <Tree {...LEAFY} />
      </Prop>
      <Prop x={79} bottom={onRidge('front', 79)} w={big ? 64 : 52} only="desktop" anim="sway-soft" d={10} delay={3}>
        <Tree {...PALE_BLOSSOM} />
      </Prop>
    </>
  );
}

const specks = <Speckles colors={['#f6bfd2', '#ffffff', '#f8dc86', '#c9b4ec']} mark="#78ad69" />;

function Ground({ variant }) {
  if (variant === 'hero') {
    return (
      <>
        {specks}
        <Prop x={9} bottom={onGround(40)} w="clamp(130px, 12.5vw, 190px)" wm={120} anim="sway-soft" d={8} only="desktop">
          <Tree {...BLOSSOM} />
        </Prop>
        <Prop x={89} xm={80} bottom={onGround(30)} w="clamp(190px, 20vw, 300px)" wm={140} anim="sway-soft" d={9} delay={2}>
          <Tree {...BLOSSOM} />
        </Prop>
        <Patch i={0} x={21} bottom={onGround(30)} w={92} wm={66} />
        <Patch i={1} x={36} bottom={onGround(12)} w={74} wm={56} only="desktop" />
        <Patch i={2} x={52} bottom={onGround(26)} w={96} only="desktop" />
        <Patch i={1} x={14} bottom={onGround(-4)} w={70} wm={60} only="mobile" />
        <Patch i={2} x={82} bottom={onGround(4)} w={96} wm={70} />
        <Prop x={44} bottom={onGround(40)} w={34} wm={28}>
          <Tuft />
        </Prop>
        <Prop x={60} bottom={onGround(8)} w={30} only="desktop">
          <Tuft />
        </Prop>
        <Flutter x={24} bottom={onGround(120)} />
        <Flutter x={52} bottom={onGround(150)} d={19} delay={6} wing="#c9b2f0" wingShade="#a68bd9" only="desktop" />
        <Flutter x={78} xm={66} bottom={onGround(210)} d={14} delay={3} wing="#fbe08a" wingShade="#f0c35a" spot="#fff" />
      </>
    );
  }
  if (variant === 'finale') {
    return (
      <>
        {specks}
        <Prop x={13} xm={21} bottom={onGround(34)} w="clamp(170px, 17vw, 250px)" wm={150} anim="sway-soft" d={9}>
          <Tree {...BLOSSOM} />
        </Prop>
        <Prop x={90} bottom={onGround(40)} w="clamp(120px, 12vw, 170px)" wm={100} anim="sway-soft" d={8} delay={3} only="desktop">
          <Tree {...PALE_BLOSSOM} />
        </Prop>
        <Patch i={0} x={32} bottom={onGround(18)} w={96} wm={64} />
        <Patch i={2} x={44} bottom={onGround(34)} w={84} only="desktop" />
        <Patch i={1} x={80} bottom={onGround(8)} w={80} wm={58} />
        <Flutter x={30} bottom={onGround(130)} />
        <Flutter x={76} bottom={onGround(190)} d={18} delay={5} wing="#c9b2f0" wingShade="#a68bd9" only="desktop" />
      </>
    );
  }
  return (
    <>
      {specks}
      <Prop x={7} xm={16} bottom={onGround(30)} w="clamp(130px, 12vw, 190px)" wm={120} anim="sway-soft" d={9}>
        <Tree {...BLOSSOM} />
      </Prop>
      <Prop x={58} bottom={onGround(44)} w={120} anim="sway-soft" d={8} delay={2} only="desktop">
        <Tree {...PALE_BLOSSOM} />
      </Prop>
      <Prop x={93} xm={85} bottom={onGround(34)} w="clamp(120px, 11vw, 170px)" wm={110} anim="sway-soft" d={10} delay={4}>
        <Tree {...BLOSSOM} />
      </Prop>
      <Patch i={0} x={24} bottom={onGround(26)} w={86} wm={62} />
      <Patch i={1} x={42} bottom={onGround(32)} w={70} only="desktop" />
      <Patch i={2} x={74} bottom={onGround(26)} w={90} wm={60} />
      <Flutter x={34} bottom={onGround(140)} />
      <Flutter x={70} bottom={onGround(170)} d={18} delay={7} wing="#fbe08a" wingShade="#f0c35a" spot="#fff" only="desktop" />
    </>
  );
}

function Front({ variant }) {
  const corners = variant !== 'lane';
  return (
    <>
      <div className="sp-front-fringe">
        <GrassFringe back="#6fa568" front="#8fc27e" base="transparent" />
      </div>
      {corners && (
        <>
          <Patch i={2} x={4} xm={9} bottom="6px" w={110} wm={70} />
          <Patch i={0} x={96} bottom="2px" w={120} only="desktop" />
        </>
      )}
    </>
  );
}

export default { Sky, Distant, Hills, Ground, Front };
