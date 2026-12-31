import { AnimatePresence, motion } from 'framer-motion';
import Spring from '../../seasons/Spring/index.jsx';
import Summer from '../../seasons/Summer/index.jsx';
import Monsoon from '../../seasons/Monsoon/index.jsx';
import Winter from '../../seasons/Winter/index.jsx';

// Each world provides: Sky and Distant (fixed backdrop), Hills, Ground and Front (Scene).
const WORLDS = { spring: Spring, summer: Summer, monsoon: Monsoon, winter: Winter };

const fade = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.9, ease: 'easeInOut' },
};

/** One part of the season's scenery; a season change cross-fades old and new. */
export default function SeasonLayer({ season, part, variant, className }) {
  const Part = WORLDS[season][part];
  return (
    <AnimatePresence initial={false}>
      <motion.div key={season} className={className} aria-hidden="true" {...fade}>
        <Part variant={variant} />
      </motion.div>
    </AnimatePresence>
  );
}
