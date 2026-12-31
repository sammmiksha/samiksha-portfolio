import { useEffect, useState } from 'react';

/** True while `ref`'s element is on screen. Used to pause off-screen animation. */
export function useInView(ref, rootMargin = '100px') {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return inView;
}
