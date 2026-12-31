import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Award, BookOpen, Briefcase, Flag, GraduationCap, Sparkles } from 'lucide-react';
import Girl from '../Character/Girl.jsx';
import { useScrollWalk } from '../../hooks/useScrollWalk.js';
import { useReducedMotion } from '../../hooks/useMediaQuery.js';
import './Timeline.css';

const ICONS = {
  education: GraduationCap,
  internship: Briefcase,
  work: Briefcase,
  certification: Award,
  course: BookOpen,
  milestone: Flag,
  goal: Sparkles,
};

// Where on screen she stands while the visitor reads: a little below the middle.
const READ_LINE = 0.6;
const SAMPLE_STEP = 6;
// She stops just short of the last sign instead of standing on its marker.
const STOP_SHORT = 30;

// Deterministic 0..1 noise, so scenery stays put between layouts.
const noise = (n) => {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

function curveThrough(points) {
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1];
    const [x1, y1] = points[i];
    const k = (y1 - y0) / 2;
    d += ` C${x0} ${y0 + k} ${x1} ${y1 - k} ${x1} ${y1}`;
  }
  return d;
}

/** A winding road down the page with the entries as paper signs beside it. She walks it as you scroll. */
export default function Timeline({ entries, labels }) {
  const reduce = useReducedMotion();
  const rootRef = useRef(null);
  const laneRef = useRef(null);
  const guideRef = useRef(null);
  const paintRef = useRef(null);
  const girlRef = useRef(null);
  const markerEls = useRef([]);
  const signEls = useRef([]);
  const track = useRef(null);
  const [geo, setGeo] = useState(null);
  const [facing, setFacing] = useState('right');
  const facingRef = useRef('right');

  const target = useMotionValue(0);
  const spring = useSpring(target, { stiffness: 80, damping: 22, mass: 0.7, restDelta: 0.5, restSpeed: 4 });
  const pos = reduce ? target : spring;
  const { state } = useScrollWalk(pos);
  const { scrollY } = useScroll();

  const place = useCallback((len) => {
    const t = track.current;
    if (!t) return;
    const p = guideRef.current.getPointAtLength(len);
    girlRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
    paintRef.current.style.strokeDashoffset = String(t.total - len);
    t.markerLens.forEach((ml, i) => markerEls.current[i]?.classList.toggle('is-lit', len >= ml - STOP_SHORT - 2));
    const dx = p.x - t.lastX;
    t.lastX = p.x;
    if (Math.abs(dx) > 0.15) {
      const next = dx > 0 ? 'right' : 'left';
      if (next !== facingRef.current) {
        facingRef.current = next;
        setFacing(next);
      }
    }
  }, []);

  const aim = useCallback(() => {
    const t = track.current;
    if (!t) return;
    const y = window.innerHeight * READ_LINE - rootRef.current.getBoundingClientRect().top;
    const { ys } = t;
    let len;
    if (y <= ys[0]) len = 0;
    else if (y >= ys[ys.length - 1]) len = t.total;
    else {
      let lo = 0;
      let hi = ys.length - 1;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (ys[mid] < y) lo = mid;
        else hi = mid;
      }
      const f = (y - ys[lo]) / (ys[hi] - ys[lo] || 1);
      len = Math.min(t.total, (lo + f) * SAMPLE_STEP);
    }
    target.set(Math.min(len, t.stop));
  }, [target]);

  useMotionValueEvent(scrollY, 'change', aim);
  useMotionValueEvent(pos, 'change', place);

  useLayoutEffect(() => {
    const root = rootRef.current;

    const layout = () => {
      const box = root.getBoundingClientRect();
      const lane = laneRef.current.getBoundingClientRect();
      const css = getComputedStyle(root);
      const roadW = parseFloat(css.getPropertyValue('--road-w')) || 40;
      const wide = lane.width > 140;
      const w = root.clientWidth;
      const h = root.clientHeight;
      const laneL = lane.left - box.left;
      const laneR = lane.right - box.left;
      const mid = (laneL + laneR) / 2;

      const marks = entries.map((_e, i) => {
        const el = markerEls.current[i];
        const r = el.getBoundingClientRect();
        return [r.left + r.width / 2 - box.left, r.top + r.height / 2 - box.top, r.width / 2];
      });
      const points = [[mid, 0], ...marks.map(([x, y]) => [x, y]), [mid, h]];
      const d = curveThrough(points);
      // The last stretch, up to a goal, is not paved yet.
      const hasGoal = entries.length > 1 && entries[entries.length - 1].type === 'goal';
      const made = curveThrough(points.slice(0, hasGoal ? -2 : -1));
      const future = hasGoal ? curveThrough(points.slice(-3, -1)) : null;
      const tail = curveThrough(points.slice(-2));

      const guide = guideRef.current;
      guide.setAttribute('d', d);
      const total = guide.getTotalLength();
      const ys = [];
      for (let l = 0; l <= total; l += SAMPLE_STEP) ys.push(guide.getPointAtLength(l).y);
      // Monotonic in y by construction; guard against float wobble.
      for (let i = 1; i < ys.length; i++) if (ys[i] < ys[i - 1]) ys[i] = ys[i - 1];
      const lenAtY = (y) => {
        const i = ys.findIndex((v) => v >= y);
        return i < 0 ? total : i * SAMPLE_STEP;
      };
      const markerLens = marks.map(([, y]) => lenAtY(y));

      // Connectors: a short rope from each marker to its sign.
      const ropes = marks.map(([x, y, r], i) => {
        const s = signEls.current[i]?.getBoundingClientRect();
        if (!s) return null;
        const left = s.left - box.left;
        const right = s.right - box.left;
        const toRight = left > x;
        const x1 = toRight ? x + r : x - r;
        const x2 = toRight ? left + 2 : right - 2;
        return Math.abs(x2 - x1) > 4 ? { x1, x2, y } : null;
      });

      // Roadside scenery, kept inside the lane and clear of the markers.
      const deco = [];
      const half = roadW / 2;
      const step = wide ? 46 : 64;
      for (let l = 24, n = 0; l < total - 30; l += step, n++) {
        const a = guide.getPointAtLength(l);
        const b = guide.getPointAtLength(Math.min(total, l + 1));
        const tx = b.x - a.x;
        const ty = b.y - a.y;
        const tl = Math.hypot(tx, ty) || 1;
        const side = noise(n) > 0.5 ? 1 : -1;
        const off = half + 6 + noise(n + 0.5) * (wide ? 34 : 8);
        const x = a.x + (-ty / tl) * off * side;
        const y = a.y + (tx / tl) * off * side + (noise(n + 0.3) - 0.5) * 18;
        const pad = wide ? 14 : 4;
        if (x < laneL + pad || x > laneR - pad) continue;
        if (marks.some(([mx, my, mr]) => Math.hypot(mx - x, my - y) < mr + 22)) continue;
        if (y > h - 10 || y < 10) continue;
        const r = noise(n + 0.7);
        const kind = r < 0.5 || !wide ? (r < 0.72 ? 'tuft' : 'stone') : r < 0.7 ? 'stone' : r < 0.9 ? 'flower' : 'post';
        deco.push({ kind, x, y, s: 0.8 + noise(n + 0.9) * 0.5, flip: side });
      }

      track.current = { total, ys, markerLens, stop: Math.max(0, (markerLens[markerLens.length - 1] ?? total) - STOP_SHORT), lastX: track.current?.lastX ?? mid };
      paintRef.current.style.strokeDasharray = `${total} ${total}`;
      setGeo({ w, h, d, made, future, tail, ropes, deco, roadW });
    };

    const ro = new ResizeObserver(() => {
      layout();
      aim();
      place(pos.get());
    });
    ro.observe(root);
    return () => ro.disconnect();
  }, [entries, aim, place, pos]);

  const types = [...new Set(entries.map((e) => e.type))];

  return (
    <div className="timeline">
      <ul className="timeline__legend" aria-label="Kinds of stops along the road">
        {types.map((t) => {
          const Icon = ICONS[t] ?? Flag;
          return (
            <li key={t} className={`timeline__legend-item timeline__legend-item--${t}`}>
              <span className="timeline__legend-dot" aria-hidden="true">
                <Icon size={14} strokeWidth={2.2} />
              </span>
              {labels[t]}
            </li>
          );
        })}
      </ul>

      <div className="timeline__body" ref={rootRef}>
        <div className="timeline__lane" ref={laneRef} aria-hidden="true" />

        <svg
          className="timeline__road"
          width={geo?.w ?? 0}
          height={geo?.h ?? 0}
          viewBox={`0 0 ${geo?.w ?? 1} ${geo?.h ?? 1}`}
          aria-hidden="true"
          focusable="false"
        >
          <path ref={guideRef} d={geo?.d} fill="none" stroke="none" />
          {geo && (
            <g fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path className="timeline__verge" d={geo.made} strokeWidth={geo.roadW + 18} />
              <path className="timeline__edge" d={geo.made} strokeWidth={geo.roadW + 7} />
              <path className="timeline__surface" d={geo.made} strokeWidth={geo.roadW} />
              {geo.future && (
                <>
                  <path className="timeline__future-edge" d={geo.future} strokeWidth={geo.roadW + 4} />
                  <path className="timeline__future" d={geo.future} strokeWidth={geo.roadW} />
                </>
              )}
              <path className="timeline__tail" d={geo.tail} strokeWidth={geo.roadW * 0.5} />
            </g>
          )}
          <path
            ref={paintRef}
            className="timeline__paint"
            d={geo?.d}
            fill="none"
            strokeWidth={geo ? geo.roadW - 12 : 0}
            strokeLinecap="round"
          />
          {geo && (
            <>
              <path className="timeline__dash" d={geo.made} fill="none" />
              <g className="timeline__ropes">
                {geo.ropes.map((r, i) => r && <path key={i} d={`M${r.x1} ${r.y} L${r.x2} ${r.y}`} />)}
              </g>
              <g className="timeline__deco">
                {geo.deco.map((o, i) => (
                  <g key={i} transform={`translate(${o.x.toFixed(1)} ${o.y.toFixed(1)}) scale(${(o.s * o.flip).toFixed(2)} ${o.s.toFixed(2)})`}>
                    <Deco kind={o.kind} />
                  </g>
                ))}
              </g>
            </>
          )}
        </svg>

        <ol className="timeline__list">
          {entries.map((e, i) => {
            const Icon = ICONS[e.type] ?? Flag;
            const side = i % 2 ? 'right' : 'left';
            const goal = e.type === 'goal' && i === entries.length - 1;
            return (
              <li
                key={e.id}
                className={`timeline__item timeline__item--${side}${goal ? ' timeline__item--goal' : ''}`}
              >
                <span className="timeline__marker" ref={(el) => (markerEls.current[i] = el)} aria-hidden="true">
                  <Icon size={18} strokeWidth={2.1} />
                </span>
                <motion.article
                  ref={(el) => (signEls.current[i] = el)}
                  className="timeline__sign paper"
                  aria-labelledby={`road-${e.id}`}
                  initial={reduce ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '0px 0px -12% 0px' }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="timeline__meta">
                    <span className="tag timeline__type">{labels[e.type]}</span>
                    <span className="timeline__date">{e.date}</span>
                  </p>
                  <h3 id={`road-${e.id}`} className="timeline__title">
                    {e.title}
                  </h3>
                  <p className="timeline__place">{e.place}</p>
                  <p className="timeline__text">{e.text}</p>
                  {e.link && (
                    <a className="timeline__link" href={e.link.href} target="_blank" rel="noreferrer">
                      {e.link.label}
                      <ArrowUpRight size={17} strokeWidth={2.2} aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                </motion.article>
              </li>
            );
          })}
        </ol>

        <div className="timeline__girl" ref={girlRef} aria-hidden="true">
          <div className="timeline__girl-body">
            <Girl state={reduce ? 'idle' : state} facing={facing} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Deco({ kind }) {
  if (kind === 'tuft') {
    return (
      <path
        className="timeline__tuft"
        d="M-6 0 Q-6 -6 -10 -10 M-2 0 Q-2 -9 -3 -14 M2 0 Q3 -8 6 -12 M6 0 Q7 -5 10 -7"
      />
    );
  }
  if (kind === 'stone') {
    return (
      <g className="timeline__stone">
        <ellipse cx="0" cy="-3" rx="7" ry="4.5" />
        <ellipse className="timeline__stone-shine" cx="-2" cy="-5" rx="2.5" ry="1.3" />
      </g>
    );
  }
  if (kind === 'flower') {
    return (
      <g className="timeline__flower">
        <path className="timeline__tuft" d="M0 0 Q1 -6 0 -11 M0 -4 Q-4 -6 -6 -5" />
        {[0, 72, 144, 216, 288].map((a) => (
          <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 3.2} cy={-14 + Math.sin((a * Math.PI) / 180) * 3.2} r="2.6" />
        ))}
        <circle className="timeline__flower-heart" cx="0" cy="-14" r="1.9" />
      </g>
    );
  }
  return (
    <g className="timeline__post">
      <rect x="-1.6" y="-30" width="3.2" height="30" rx="1.4" />
      <path d="M-12 -28 H8 L13 -23.5 L8 -19 H-12 Z" />
      <path className="timeline__tuft" d="M-5 0 Q-6 -5 -9 -7 M4 0 Q5 -6 8 -8" />
    </g>
  );
}
