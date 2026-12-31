import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import ProjectThumb from '../ProjectCard/ProjectThumb.jsx';
import { useMediaQuery, useReducedMotion } from '../../hooks/useMediaQuery.js';
import './Monitor.css';

// Lying flat it is pressed into the page (no depth, facing the reader); risen, it is a full
// box turned three-quarters toward the visitor.
const FLAT = { depth: 0.04, turn: 0, tilt: 0 };
const RISEN = { depth: 1, turn: -20, tilt: 9 };

const SPARKLES = ['a', 'b', 'c', 'd', 'e'];

/**
 * A pop-up computer built from real CSS boxes: it rises out of the page, turns toward the
 * visitor, then lights up with the project's screenshot. `live` false draws the flat pose only
 * (used on turning leaves and while the page is still moving).
 */
export default function Monitor({ project, live }) {
  const reduced = useReducedMotion();
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const ref = useRef(null);
  const atOnce = live && reduced;
  const start = atOnce ? RISEN : FLAT;

  const depth = useMotionValue(start.depth);
  const poseTurn = useMotionValue(start.turn);
  const poseTilt = useMotionValue(start.tilt);
  // Risen and lit are one moment: the screen switches on as the turn settles.
  const [risen, setRisen] = useState(atOnce);

  useEffect(() => {
    if (!live || reduced) return undefined;
    const runs = [
      animate(depth, [FLAT.depth, 1.12, 1], { duration: 0.75, times: [0, 0.7, 1], ease: 'easeOut', delay: 0.1 }),
      animate(poseTilt, [FLAT.tilt, RISEN.tilt + 6, RISEN.tilt], { duration: 1, ease: 'easeInOut', delay: 0.25 }),
      animate(poseTurn, [FLAT.turn, RISEN.turn - 7, RISEN.turn], {
        duration: 1.15,
        ease: 'easeInOut',
        delay: 0.3,
        onComplete: () => setRisen(true),
      }),
    ];
    return () => runs.forEach((r) => r.stop());
  }, [live, reduced, depth, poseTurn, poseTilt]);

  // A little bob while the screen switches to another project.
  const shownId = useRef(project.id);
  useEffect(() => {
    if (shownId.current === project.id) return undefined;
    shownId.current = project.id;
    if (!risen || reduced) return undefined;
    const bob = animate(poseTilt, [RISEN.tilt, RISEN.tilt + 9, RISEN.tilt], { duration: 0.6, ease: 'easeInOut' });
    return () => bob.stop();
  }, [project.id, risen, reduced, poseTilt]);

  // Once risen, it follows the pointer by a few degrees.
  const pointerX = useSpring(0, { stiffness: 90, damping: 16 });
  const pointerY = useSpring(0, { stiffness: 90, damping: 16 });
  useEffect(() => {
    if (!risen || reduced || !finePointer) return undefined;
    const zone = ref.current.closest('[data-tilt-zone]') ?? ref.current;
    const move = (e) => {
      const r = zone.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)));
      const y = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)));
      pointerX.set(x * 14);
      pointerY.set(y * 6);
    };
    const leave = () => {
      pointerX.set(0);
      pointerY.set(0);
    };
    zone.addEventListener('pointermove', move);
    zone.addEventListener('pointerleave', leave);
    return () => {
      zone.removeEventListener('pointermove', move);
      zone.removeEventListener('pointerleave', leave);
      leave();
    };
  }, [risen, reduced, finePointer, pointerX, pointerY]);

  const body = useTransform(
    [depth, poseTurn, poseTilt, pointerX, pointerY],
    ([d, turn, tilt, px, py]) => `rotateX(${tilt - py}deg) rotateY(${turn + px}deg) scaleZ(${d})`,
  );
  // The higher it stands out of the page, the further and softer its shadow falls.
  const shadowX = useTransform([depth, poseTurn], ([d, turn]) => `${d * 5 - turn * 0.25}cqw`);
  const shadowY = useTransform(depth, (d) => `${d * 4}cqw`);
  const shadowOpacity = useTransform(depth, [FLAT.depth, 1], [0.12, 0.5]);
  const shadowScale = useTransform(depth, [FLAT.depth, 1], [0.96, 1.05]);

  return (
    <div ref={ref} className="monitor" data-lit={risen || undefined}>
      <div className="monitor__glow" />
      <motion.div
        className="monitor__shadow"
        style={{ x: shadowX, y: shadowY, opacity: shadowOpacity, scale: shadowScale }}
      />
      <motion.div className="monitor__body" style={{ transform: body }}>
        <div className="monitor__base">
          <span className="monitor__face monitor__face--base-top" />
          <span className="monitor__face monitor__face--base-front" />
          <span className="monitor__face monitor__face--base-left" />
          <span className="monitor__face monitor__face--base-right" />
        </div>
        <div className="monitor__neck">
          <span className="monitor__face monitor__face--neck-front" />
          <span className="monitor__face monitor__face--neck-left" />
          <span className="monitor__face monitor__face--neck-right" />
        </div>
        <div className="monitor__box">
          <span className="monitor__face monitor__face--back" />
          <span className="monitor__face monitor__face--top" />
          <span className="monitor__face monitor__face--bottom" />
          <span className="monitor__face monitor__face--left" />
          <span className="monitor__face monitor__face--right" />
          <div className="monitor__face monitor__face--front">
            <div className="monitor__screen">
              {live && (
                <AnimatePresence initial={false} mode="wait">
                  <motion.div
                    key={project.id}
                    className="monitor__shot"
                    initial={{ scaleY: 0.02, opacity: 0.3 }}
                    animate={{ scaleY: 1, opacity: 1 }}
                    exit={{ scaleY: 0.02, opacity: 0 }}
                    transition={{ duration: 0.24, ease: 'easeInOut' }}
                  >
                    <ProjectThumb project={project} alt={`Screenshot of ${project.name}`} eager />
                  </motion.div>
                </AnimatePresence>
              )}
              <span className="monitor__off" />
              <span className="monitor__glare" />
            </div>
            <span className="monitor__led" />
          </div>
        </div>
      </motion.div>
      {live &&
        SPARKLES.map((id) => (
          <svg key={id} className={`monitor__sparkle monitor__sparkle--${id}`} viewBox="0 0 20 20" aria-hidden="true">
            <path d="M10 0c.8 5.2 4 8.6 10 10-6 1.4-9.2 4.8-10 10-.8-5.2-4-8.6-10-10 6-1.4 9.2-4.8 10-10z" />
          </svg>
        ))}
    </div>
  );
}
