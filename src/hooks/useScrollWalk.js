import { useEffect, useRef, useState } from 'react';
import { useMotionValueEvent } from 'framer-motion';

/**
 * Turns a scroll-driven motion value into character state: walking while the
 * value moves, idle shortly after it stops, facing the direction of travel.
 */
export function useScrollWalk(value) {
  const [walking, setWalking] = useState(false);
  const [facing, setFacing] = useState('right');
  const timer = useRef(0);

  useMotionValueEvent(value, 'change', (now) => {
    const delta = now - value.getPrevious();
    if (!delta) return;
    setFacing(delta > 0 ? 'right' : 'left');
    setWalking(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setWalking(false), 180);
  });
  useEffect(() => () => clearTimeout(timer.current), []);

  return { state: walking ? 'walk' : 'idle', facing };
}
