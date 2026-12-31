import { useEffect, useState } from 'react';

/** Id of the section crossing the middle of the viewport. */
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: '-45% 0px -55% 0px' },
    );
    ids.forEach((id) => io.observe(document.getElementById(id)));
    return () => io.disconnect();
  }, [ids]);
  return active;
}
