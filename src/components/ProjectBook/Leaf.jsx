import { useEffect, useRef } from 'react';
import { animate, motion, useMotionValue, useTransform } from 'framer-motion';
import './Leaf.css';

// A paper leaf is four hinged strips, so it can bow a little while it turns.
// [start, end] as shares of the page width, measured from the spine.
const STRIPS = [
  [0, 0.42],
  [0.42, 0.66],
  [0.66, 0.85],
  [0.85, 1],
];
const BEND_SHARE = [0, 0.24, 0.34, 0.42];
const BEND = 26; // degrees the free edge leads by mid-turn
const RAD = Math.PI / 180;

const PAGE_TURN = { duration: 0.95, ease: [0.5, 0.04, 0.24, 1] };
const COVER_TURN = { duration: 1.1, ease: [0.55, 0.02, 0.25, 1] };
const SHEET_TURN = { duration: 0.7, ease: [0.45, 0.05, 0.3, 1] };

function useTurn(config, onDone) {
  const progress = useMotionValue(0);
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  });
  useEffect(() => {
    const controls = animate(progress, 1, { ...config, onComplete: () => done.current() });
    return () => controls.stop();
  }, [progress, config]);
  return progress;
}

const spineAngle = (v, forward) => (forward ? -180 * v : -180 * (1 - v));
const bendAngle = (v, forward, rigid) => (rigid ? 0 : Math.sin(Math.PI * v) * (forward ? -BEND : BEND));
const angleOf = (v, k, forward, rigid) =>
  spineAngle(v, forward) + bendAngle(v, forward, rigid) * BEND_SHARE.slice(0, k + 1).reduce((a, b) => a + b, 0);

function Strip({ k, strips, progress, forward, rigid, front, back }) {
  const [start, end] = strips[k];
  const width = end - start;
  const parentWidth = k === 0 ? 1 : strips[k - 1][1] - strips[k - 1][0];

  const rotateY = useTransform(progress, (v) =>
    k === 0 ? spineAngle(v, forward) : bendAngle(v, forward, rigid) * BEND_SHARE[k],
  );
  // Light comes from the reader: a face darkens as it turns edge-on.
  const frontShade = useTransform(progress, (v) => Math.max(0, 1 - Math.cos(angleOf(v, k, forward, rigid) * RAD)) * 0.5);
  const backShade = useTransform(progress, (v) => Math.max(0, 1 + Math.cos(angleOf(v, k, forward, rigid) * RAD)) * 0.5);
  const gloss = useTransform(progress, (v) => Math.abs(Math.sin(2 * angleOf(v, k, forward, rigid) * RAD)) * 0.5);
  const glossX = useTransform(progress, [0, 1], forward ? ['-35%', '35%'] : ['35%', '-35%']);

  const content = (from) => ({ width: `${100 / width}%`, left: `${(-from / width) * 100}%` });

  return (
    <motion.div
      className="leaf__strip"
      style={{ width: `${(width / parentWidth) * 100}%`, left: k === 0 ? 0 : '100%', rotateY }}
    >
      <div className="leaf__face leaf__face--front">
        <div className="leaf__frame">
          <div className="leaf__content" style={content(start)}>
            {front}
          </div>
        </div>
        <motion.div className="leaf__shade leaf__shade--front" style={{ opacity: frontShade }} />
        <motion.div className="leaf__gloss" style={{ opacity: gloss, x: glossX }} />
      </div>
      <div className="leaf__face leaf__face--back">
        <div className="leaf__frame">
          <div className="leaf__content" style={content(1 - end)}>
            {back}
          </div>
        </div>
        <motion.div className="leaf__shade leaf__shade--back" style={{ opacity: backShade }} />
      </div>
      {k < strips.length - 1 && (
        <Strip k={k + 1} strips={strips} progress={progress} forward={forward} rigid={rigid} front={front} back={back} />
      )}
    </motion.div>
  );
}

/**
 * The one transient leaf of a desktop page turn. Its front is the outgoing right page and its
 * back the incoming left page; it swings around the spine (its left edge) from 0 to -180deg,
 * or back again. `cover` makes it a rigid board.
 */
export function Leaf({ forward, cover, front, back, onDone }) {
  const progress = useTurn(cover ? COVER_TURN : PAGE_TURN, onDone);
  // The lifted leaf throws a shadow near the spine: first on the page it leaves, then where it lands.
  const castRight = useTransform(progress, (v) => {
    const a = Math.abs(spineAngle(v, forward));
    return Math.sin(a * RAD) * Math.sqrt(1 - a / 180) * 0.75;
  });
  const castLeft = useTransform(progress, (v) => {
    const a = Math.abs(spineAngle(v, forward));
    return Math.sin(a * RAD) * Math.sqrt(a / 180) * 0.75;
  });
  const castWidth = useTransform(progress, (v) => 0.18 + 0.82 * Math.abs(Math.cos(spineAngle(v, forward) * RAD)));

  return (
    <div className={`leaf ${cover ? 'leaf--cover' : 'leaf--page'}`} aria-hidden="true" inert>
      <motion.div className="leaf__cast leaf__cast--right" style={{ opacity: castRight, scaleX: castWidth }} />
      <motion.div className="leaf__cast leaf__cast--left" style={{ opacity: castLeft, scaleX: castWidth }} />
      <Strip
        k={0}
        strips={cover ? [[0, 1]] : STRIPS}
        progress={progress}
        forward={forward}
        rigid={cover}
        front={front}
        back={back}
      />
    </div>
  );
}

/** Small screens: one page swings away around its left edge, or swings back in. */
export function SheetTurn({ forward, children, onDone }) {
  const progress = useTurn(SHEET_TURN, onDone);
  const rotateY = useTransform(progress, (v) => (forward ? -100 * v : -100 * (1 - v)));
  const shade = useTransform(progress, (v) => (forward ? v : 1 - v) * 0.55);
  const cast = useTransform(progress, (v) => Math.sin(Math.PI * v) * 0.6);

  return (
    <>
      <motion.div className="sheet-turn__cast" style={{ opacity: cast }} aria-hidden="true" />
      <motion.div className="sheet-turn" style={{ rotateY }} aria-hidden="true" inert>
        {children}
        <motion.div className="sheet-turn__shade" style={{ opacity: shade }} />
      </motion.div>
    </>
  );
}
