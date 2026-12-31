import { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { projects } from '../../data/projects.js';
import { profile } from '../../data/profile.js';
import { useMediaQuery, useReducedMotion } from '../../hooks/useMediaQuery.js';
import { useInView } from '../../hooks/useInView.js';
import { BookPage, Cover, PAGES } from './BookPages.jsx';
import { Leaf, SheetTurn } from './Leaf.jsx';
import './ProjectBook.css';

const LAST_PAGE = PAGES.length - 1;
const DETAILS_SPREAD = LAST_PAGE >> 1;

/*
 * Position: on desktop the spread shown (-1 is the closed cover, 0 is pages 1|2, 1 is pages 3|4);
 * on small screens the page index. `page` and `open` are the layout-independent truth.
 */
const posOf = (s, desktop) => (desktop ? (s.open ? s.page >> 1 : -1) : s.page);
const bounds = (desktop) => (desktop ? [-1, DETAILS_SPREAD] : [0, LAST_PAGE]);

function settle(s, to, desktop) {
  if (!desktop) return { ...s, page: to, open: true };
  return to < 0 ? { ...s, open: false } : { ...s, open: true, page: to * 2 };
}

function startTurn(s, from, to, desktop) {
  const seq = s.seq + 1;
  return { ...s, seq, turn: { from, to, desktop, seq } };
}

// Input during a turn is queued (latest wins) and played once the leaf lands.
function reducer(s, a) {
  switch (a.type) {
    case 'go': {
      const [min, max] = bounds(a.desktop);
      const to = Math.max(min, Math.min(max, a.to));
      if (s.turn) return { ...s, queued: to === s.turn.to ? null : to };
      const from = posOf(s, a.desktop);
      if (to === from) return s;
      return a.instant ? settle(s, to, a.desktop) : startTurn(s, from, to, a.desktop);
    }
    case 'step': {
      const base = s.turn ? (s.queued ?? s.turn.to) : posOf(s, a.desktop);
      return reducer(s, { ...a, type: 'go', to: base + a.delta });
    }
    case 'done': {
      if (!s.turn || s.turn.seq !== a.seq) return s;
      const { to, desktop } = s.turn;
      const next = { ...settle(s, to, desktop), turn: null, queued: null };
      return s.queued == null ? next : startTurn(next, to, s.queued, desktop);
    }
    case 'cancel':
      return s.turn ? { ...s, turn: null, queued: null } : s;
    case 'autoOpen':
      return s.open || s.turn ? s : reducer(s, { ...a, type: 'go', to: 0 });
    default:
      return s;
  }
}

function describe(pos, desktop, project) {
  if (desktop) {
    if (pos < 0) return 'The storybook is closed.';
    if (pos === 0) return `Pages 1 and 2: ${PAGES[0].title} and ${PAGES[1].title}.`;
    return `Pages 3 and 4: ${project.name}, the 3D project experience and project details.`;
  }
  const about = pos >= 2 ? `, ${project.name}` : '';
  return `Page ${pos + 1} of ${PAGES.length}: ${PAGES[pos].title}${about}.`;
}

function whereLabel(pos, desktop) {
  if (!desktop) return `Page ${pos + 1} of ${PAGES.length}`;
  if (pos < 0) return 'Closed';
  return `Pages ${pos * 2 + 1} and ${pos * 2 + 2} of ${PAGES.length}`;
}

/** A book half: board, page edges and the paper itself. */
function Half({ side, children }) {
  return (
    <>
      <div className={`project-book__board project-book__board--${side}`} />
      <div className={`project-book__edges project-book__edges--${side}`} />
      <div className={`project-book__paper project-book__paper--${side}`}>{children}</div>
    </>
  );
}

/** The interactive storybook of projects. `target` ({ id, nonce }) opens that project's pages. */
export default function ProjectBook({ target }) {
  const desktop = useMediaQuery('(min-width: 1024px)');
  const reduced = useReducedMotion();

  const rootRef = useRef(null);
  const volumeRef = useRef(null);
  const onScreen = useInView(rootRef, '0px');

  const [state, dispatch] = useReducer(reducer, { page: 0, open: false, turn: null, queued: null, seq: 0 });
  const [current, setCurrent] = useState(0);
  const project = projects[current];

  const pos = posOf(state, desktop);
  const turn = state.turn?.desktop === desktop ? state.turn : null;
  const heading = state.turn ? (state.queued ?? state.turn.to) : pos;
  const [min, max] = bounds(desktop);

  useEffect(() => {
    dispatch({ type: 'cancel' });
  }, [desktop]);

  // A turn may unmount the focused control; remember whether the reader was inside the book.
  const focusWasInside = useRef(false);
  const noteFocus = useCallback(() => {
    focusWasInside.current = focusWasInside.current || rootRef.current.contains(document.activeElement);
  }, []);
  const go = useCallback(
    (to) => {
      noteFocus();
      dispatch({ type: 'go', to, desktop, instant: reduced });
    },
    [desktop, reduced, noteFocus],
  );
  const step = useCallback(
    (delta) => {
      noteFocus();
      dispatch({ type: 'step', delta, desktop, instant: reduced });
    },
    [desktop, reduced, noteFocus],
  );
  const finish = useCallback((seq) => dispatch({ type: 'done', seq }), []);

  // Opening a project moves focus to its showcase once the page has landed.
  const focusShowcase = useRef(false);
  const openProject = useCallback(
    (id) => {
      setCurrent(projects.findIndex((p) => p.id === id));
      focusShowcase.current = true;
      if (!desktop) {
        const top = rootRef.current.getBoundingClientRect().top;
        if (top < 0) rootRef.current.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      }
      go(desktop ? DETAILS_SPREAD : 2);
    },
    [desktop, reduced, go],
  );

  useEffect(() => {
    if (state.turn) return;
    const active = document.activeElement;
    const lost = !active || active === document.body;
    if (focusShowcase.current && (lost || rootRef.current.contains(active))) {
      rootRef.current.querySelector('[data-book-focus]')?.focus({ preventScroll: true });
    } else if (focusWasInside.current && lost) {
      rootRef.current.querySelector('.project-book__tab[aria-current]')?.focus({ preventScroll: true });
    }
    focusShowcase.current = false;
    focusWasInside.current = false;
  }, [state.turn, pos]);

  // Desktop: the cover opens by itself the first time the book is well in view.
  // A `target` waits for the same moment, so the visitor sees the pages turn.
  // A long single page counts as in view once it fills a good part of the screen.
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => setVisible(e.intersectionRatio >= 0.4 || e.intersectionRect.height > window.innerHeight * 0.45),
      { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.6] },
    );
    io.observe(volumeRef.current);
    return () => io.disconnect();
  }, [desktop]);

  const [pendingTarget, setPendingTarget] = useState(false);
  useEffect(() => {
    if (!target) return;
    const index = projects.findIndex((p) => p.id === target.id);
    if (index < 0) return;
    setCurrent(index);
    setPendingTarget(true);
    rootRef.current.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    // `reduced` is read only at the moment a new target arrives.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  const autoOpened = useRef(false);
  useEffect(() => {
    if (state.open) autoOpened.current = true;
    if (!visible) return undefined;
    if (pendingTarget) {
      autoOpened.current = true;
      setPendingTarget(false);
      go(desktop ? DETAILS_SPREAD : 2);
      return undefined;
    }
    if (!desktop || autoOpened.current) return undefined;
    const t = setTimeout(() => {
      autoOpened.current = true;
      dispatch({ type: 'autoOpen', desktop, instant: reduced });
    }, 450);
    return () => clearTimeout(t);
  }, [visible, pendingTarget, desktop, reduced, state.open, go]);

  // Polite announcement of where the reader is, after the first change.
  const message = describe(pos, desktop, project);
  const lastMessage = useRef(message);
  const [spoken, setSpoken] = useState('');
  useEffect(() => {
    if (message === lastMessage.current) return;
    lastMessage.current = message;
    setSpoken(message);
  }, [message]);

  const selectProject = useCallback((i) => setCurrent(i), []);
  const ctx = { projects, current, openProject, selectProject, desktop };
  const page = (i, opts) => <BookPage key={i} index={i} ctx={ctx} {...opts} />;

  const onKeyDown = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    if (e.target.closest('input, textarea, select, [contenteditable="true"]')) return;
    e.preventDefault();
    step(e.key === 'ArrowRight' ? 1 : -1);
  };

  // Touch swipe on small screens; vertical drags stay native scrolling (touch-action: pan-y).
  const swipe = useRef(null);
  const swipeHandlers = {
    onPointerDown: (e) => {
      swipe.current = e.pointerType === 'mouse' ? null : { x: e.clientX, y: e.clientY };
    },
    onPointerUp: (e) => {
      const start = swipe.current;
      swipe.current = null;
      if (!start) return;
      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx < 0 ? 1 : -1);
    },
    onPointerCancel: () => {
      swipe.current = null;
    },
  };

  return (
    <div
      ref={rootRef}
      className={`project-book ${desktop ? 'project-book--desk' : 'project-book--single'}`}
      role="region"
      aria-roledescription="book"
      aria-label="Project storybook"
      onKeyDown={onKeyDown}
      data-paused={onScreen ? undefined : ''}
    >
      <div className="project-book__tabs" role="group" aria-label="Book pages">
        {PAGES.map((p, i) => {
          const isHere = desktop ? heading === i >> 1 : heading === i;
          return (
            <button
              key={p.tab}
              type="button"
              className={`project-book__tab project-book__tab--${i + 1}`}
              aria-current={isHere ? 'true' : undefined}
              aria-label={p.title}
              onClick={() => go(desktop ? i >> 1 : i)}
            >
              {p.short ? (
                <>
                  <span className="project-book__tab-long">{p.tab}</span>
                  <span className="project-book__tab-short">{p.short}</span>
                </>
              ) : (
                p.tab
              )}
            </button>
          );
        })}
      </div>

      {desktop ? (
        <DeskBook
          volumeRef={volumeRef}
          pos={pos}
          turn={turn}
          reduced={reduced}
          page={page}
          go={go}
          step={step}
          finish={finish}
          canBack={heading > min}
          canForward={heading < max}
        />
      ) : (
        <SingleBook volumeRef={volumeRef} pos={pos} turn={turn} reduced={reduced} page={page} finish={finish} swipe={swipeHandlers} />
      )}

      <div className="project-book__nav">
        <button
          type="button"
          className="project-book__navbtn"
          aria-disabled={heading <= min || undefined}
          onClick={() => step(-1)}
        >
          <ChevronLeft size={22} aria-hidden="true" />
          <span>{desktop ? (heading === 0 ? 'Close the book' : 'Previous page') : 'Previous'}</span>
        </button>
        <p className="project-book__where" aria-hidden="true">
          {whereLabel(heading, desktop)}
        </p>
        <button
          type="button"
          className="project-book__navbtn project-book__navbtn--next"
          aria-disabled={heading >= max || undefined}
          onClick={() => step(1)}
        >
          <span>{desktop ? (heading < 0 ? 'Open the book' : 'Next page') : 'Next'}</span>
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>

      <p className="sr-only" aria-live="polite">
        {spoken}
      </p>
    </div>
  );
}

function DeskBook({ volumeRef, pos, turn, reduced, page, go, step, finish, canBack, canForward }) {
  const forward = turn ? turn.to > turn.from : false;
  const baseLeft = turn ? (forward ? turn.from : turn.to) : pos;
  const baseRight = turn ? (forward ? turn.to : turn.from) : pos;
  const leafFront = turn && (forward ? turn.from : turn.to); // its right page rides on the front
  const leafBack = turn && (forward ? turn.to : turn.from); // its left page rides on the back
  const closed = (turn ? turn.to : pos) < 0;
  const coverLeaf = leafFront === -1;
  const settled = !turn;

  const halves = (
    <>
      {baseLeft >= 0 && (
        <div className="project-book__half project-book__half--left">
          <Half side="left">{page(baseLeft * 2, { live: settled })}</Half>
        </div>
      )}
      <div className="project-book__half project-book__half--right">
        {baseRight < 0 ? (
          <Cover name={profile.name} onOpen={settled ? () => go(0) : undefined} />
        ) : (
          <Half side="right">{page(baseRight * 2 + 1, { live: settled })}</Half>
        )}
      </div>
    </>
  );

  return (
    <div className="project-book__desk" data-closed={closed || undefined}>
      <div ref={volumeRef} className="project-book__volume">
        {reduced ? (
          <motion.div
            key={pos}
            className="project-book__fade"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
          >
            {halves}
          </motion.div>
        ) : (
          halves
        )}

        {!closed && <span className="project-book__spine" aria-hidden="true" />}
        {!closed && <span className="project-book__ribbon" aria-hidden="true" />}

        {settled && pos >= 0 && canBack && (
          <div className="project-book__corner project-book__corner--prev" aria-hidden="true" onClick={() => step(-1)} />
        )}
        {settled && pos >= 0 && canForward && (
          <div className="project-book__corner project-book__corner--next" aria-hidden="true" onClick={() => step(1)} />
        )}

        {turn && (
          <Leaf
            key={turn.seq}
            forward={forward}
            cover={coverLeaf}
            front={coverLeaf ? <Cover name={profile.name} /> : <div className="project-book__paper project-book__paper--right">{page(leafFront * 2 + 1, { copy: true })}</div>}
            back={
              coverLeaf ? (
                <div className="project-book__half project-book__half--left project-book__half--face">
                  <Half side="left">{page(leafBack * 2, { copy: true })}</Half>
                </div>
              ) : (
                <div className="project-book__paper project-book__paper--left">{page(leafBack * 2, { copy: true })}</div>
              )
            }
            onDone={() => finish(turn.seq)}
          />
        )}
      </div>
    </div>
  );
}

function SingleBook({ volumeRef, pos, turn, reduced, page, finish, swipe }) {
  const forward = turn ? turn.to > turn.from : false;
  // The page lying underneath keeps its place in the tree, so it is not rebuilt when the turn ends.
  const under = turn ? (forward ? turn.to : turn.from) : pos;
  const over = turn && (forward ? turn.from : turn.to);

  return (
    <div ref={volumeRef} className="project-book__single" {...swipe}>
      <div className="project-book__board project-book__board--single" />
      <div className="project-book__pile">
        {reduced ? (
          <motion.div
            key={pos}
            className="project-book__sheet"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
          >
            {page(pos, { live: true })}
          </motion.div>
        ) : (
          <div key={`page-${under}`} className="project-book__sheet">
            {page(under, { live: !turn })}
          </div>
        )}
        {turn && (
          <SheetTurn key={turn.seq} forward={forward} onDone={() => finish(turn.seq)}>
            <div className="project-book__sheet">{page(over, { copy: true })}</div>
          </SheetTurn>
        )}
      </div>
    </div>
  );
}
