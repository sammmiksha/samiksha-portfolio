import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Scene from '../SeasonalBackground/Scene.jsx';
import Girl from '../Character/Girl.jsx';
import { useScrollWalk } from '../../hooks/useScrollWalk.js';
import './WalkingLane.css';

/** A strip of landscape she crosses as the visitor scrolls past it. */
export default function WalkingLane() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0.08, 0.95], ['4%', '86%']);
  const walk = useScrollWalk(scrollYProgress);

  return (
    <div ref={ref} className="lane" aria-hidden="true">
      <Scene variant="lane">
        {/* The track is full width, so its percentage translate is a share of the lane. */}
        <motion.div className="lane__track" style={{ x }}>
          <div className="lane__girl">
            <Girl {...walk} />
          </div>
        </motion.div>
      </Scene>
    </div>
  );
}
