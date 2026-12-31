import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Girl from '../../components/Character/Girl.jsx';
import Scene from '../../components/SeasonalBackground/Scene.jsx';
import SpeechBubble from '../../components/SpeechBubble/SpeechBubble.jsx';
import { useReducedMotion } from '../../hooks/useMediaQuery.js';
import { useSeason } from '../../hooks/useSeason.js';
import { profile } from '../../data/profile.js';
import './Home.css';

const GREETING = 'Hi there! Welcome to my little world. Shall we explore together?';
const SEASON_LINES = {
  spring: 'The blossoms are out! Mind the petals.',
  summer: 'Sunshine and mangoes. Best season for new ideas.',
  monsoon: 'Rain outside, code inside. Want to share my umbrella?',
  winter: 'Brr! Warm scarf, warm tea, warm welcome.',
};
const WALK_IN_MS = 1900;
const EASE = [0.22, 1, 0.36, 1];

const rise = (i) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay: 0.12 * i, ease: EASE },
});

export default function Home() {
  const reduced = useReducedMotion();
  const { season } = useSeason();
  const [state, setState] = useState(reduced ? 'idle' : 'walk');
  const [line, setLine] = useState(reduced ? GREETING : null);
  const timer = useRef(0);
  const greetedSeason = useRef(season);

  // Play a state once, then settle back to idle.
  const act = (next, ms) => {
    clearTimeout(timer.current);
    setState(next);
    timer.current = setTimeout(() => setState('idle'), ms);
  };

  useEffect(() => {
    if (reduced) return undefined;
    const arrive = setTimeout(() => {
      setLine(GREETING);
      act('wave', 2600);
    }, WALK_IN_MS);
    return () => {
      clearTimeout(arrive);
      clearTimeout(timer.current);
    };
  }, [reduced]);

  useEffect(() => {
    if (greetedSeason.current === season) return;
    greetedSeason.current = season;
    setLine(SEASON_LINES[season]);
    act('cheer', 1500);
  }, [season]);

  const lines = [SEASON_LINES[season], `${profile.availability}. Come say hello!`, GREETING];
  const sayNext = () => {
    setLine(lines[(lines.indexOf(line) + 1) % lines.length]);
    act('cheer', 1500);
  };

  return (
    <section id="home" className="home" aria-labelledby="home-title">
      <div className="home__copy">
        <motion.h1 id="home-title" {...rise(0)}>Hello, I'm Samiksha!</motion.h1>
        <motion.p className="home__subtitle" {...rise(1)}>
          Developer by passion, problem-solver by nature, and always building something new.
        </motion.p>
        <motion.p className="home__support" {...rise(2)}>
          Welcome to my little world, where creativity meets technology.
        </motion.p>
        <motion.div className="home__actions" {...rise(3)}>
          <a className="btn btn--primary" href="#about">Explore My World</a>
          <a className="btn btn--paper" href="#projects">View My Projects</a>
          <a className="btn btn--paper" href="#contact">Let's Connect</a>
        </motion.div>
      </div>

      <Scene variant="hero" className="home__scene">
        <motion.div
          className="home__actor"
          initial={reduced ? false : { x: '60vw' }}
          animate={{ x: 0 }}
          transition={{ duration: WALK_IN_MS / 1000, ease: 'linear' }}
        >
          <div className="home__bubble" aria-live="polite">
            <AnimatePresence mode="wait">
              {line && (
                <motion.div key={line} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.16 }}>
                  <SpeechBubble tail="bottom">{line}</SpeechBubble>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button type="button" className="home__girl" aria-label="Say hi to Samiksha" onClick={sayNext}>
            <Girl state={state} facing={state === 'walk' ? 'left' : 'right'} />
          </button>
        </motion.div>
      </Scene>

      <a className="home__scroll" href="#about">
        Scroll to wander <ChevronDown size={20} aria-hidden="true" />
      </a>
    </section>
  );
}
