import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, PenLine } from 'lucide-react';
import ProjectCard, { GitHubMark } from '../ProjectCard/ProjectCard.jsx';
import ProjectThumb from '../ProjectCard/ProjectThumb.jsx';
import Girl from '../Character/Girl.jsx';
import SpeechBubble from '../SpeechBubble/SpeechBubble.jsx';
import Monitor from './Monitor.jsx';
import { useReducedMotion } from '../../hooks/useMediaQuery.js';
import './BookPages.css';

export const PAGES = [
  { tab: 'Collection', title: 'Project Collection' },
  { tab: 'More projects', short: 'More', title: 'More Projects' },
  { tab: '3D view', title: 'The 3D project experience' },
  { tab: 'Details', title: 'Project details' },
];

export const FIRST_PAGE_COUNT = 4;

/**
 * One page of the storybook. `copy` pages are inert stand-ins drawn on a turning leaf;
 * `live` lets page 3's monitor rise (only once the page has settled flat).
 */
export function BookPage({ index, ctx, live = false, copy = false }) {
  const { projects } = ctx;
  let body;
  if (index === 0) body = <Collection title={PAGES[0].title} items={projects.slice(0, FIRST_PAGE_COUNT)} ctx={ctx} />;
  else if (index === 1) body = <Collection title={PAGES[1].title} items={projects.slice(FIRST_PAGE_COUNT)} ctx={ctx} />;
  else if (index === 2) body = <Showcase ctx={ctx} live={live && !copy} />;
  else body = <Details ctx={ctx} copy={copy} />;

  return (
    <div
      className={`book-page book-page--${index + 1} ${ctx.desktop ? 'book-page--fixed' : ''}`}
      inert={copy || undefined}
      aria-hidden={copy || undefined}
    >
      {body}
      <span className="book-page__folio" aria-hidden="true">
        {index + 1}
      </span>
    </div>
  );
}

function Collection({ title, items, ctx }) {
  return (
    <>
      <header className="book-page__head">
        <h3 className="book-page__title">{title}</h3>
      </header>
      <ul className="book-page__cards">
        {items.map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} onOpen={ctx.openProject} />
          </li>
        ))}
        {items.length % 2 === 1 && (
          <li className="book-page__doodle" aria-hidden="true">
            <InkpotDoodle />
          </li>
        )}
      </ul>
    </>
  );
}

function Showcase({ ctx, live }) {
  const { projects, current, selectProject } = ctx;
  const project = projects[current];
  const reduced = useReducedMotion();
  const count = projects.length;
  const prev = projects[(current - 1 + count) % count];
  const next = projects[(current + 1) % count];

  // She speaks once the monitor is up.
  const [speaking, setSpeaking] = useState(false);
  useEffect(() => {
    if (!live || reduced) return undefined;
    const t = setTimeout(() => setSpeaking(true), 1500);
    return () => {
      clearTimeout(t);
      setSpeaking(false);
    };
  }, [live, reduced]);
  const showBubble = live && (reduced || speaking);

  return (
    <>
      <header className="book-page__head">
        <h3 className="book-page__title" tabIndex={-1} data-book-focus>
          {project.name}
        </h3>
        <p className="book-page__sub">{project.tagline}</p>
      </header>

      <div className="book-stage" data-tilt-zone>
        <div className="book-stage__monitor">
          <Monitor key={live ? 'live' : 'flat'} project={project} live={live} />
        </div>
        <div className="book-stage__girl">
          <Girl state="wave" facing="right" />
        </div>
        <div className="book-stage__bubble-slot">
          {showBubble && (
            <SpeechBubble key={project.id} tail="left" className="book-stage__bubble">
              {project.intro}
            </SpeechBubble>
          )}
        </div>
      </div>

      <div className="book-stage__controls">
        <button
          type="button"
          className="book-stage__step"
          onClick={() => selectProject((current - 1 + count) % count)}
          aria-label={`Previous project: ${prev.name}`}
        >
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <div className="book-stage__picker" role="group" aria-label="Choose a project">
          {projects.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className="book-stage__pick"
              aria-pressed={i === current}
              aria-label={p.name}
              title={p.name}
              onClick={() => selectProject(i)}
            >
              <ProjectThumb project={p} variant="mini" />
            </button>
          ))}
        </div>
        <button
          type="button"
          className="book-stage__step"
          onClick={() => selectProject((current + 1) % count)}
          aria-label={`Next project: ${next.name}`}
        >
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>
    </>
  );
}

function Chapter({ title, children }) {
  return (
    <section className="book-details__chapter">
      <h4 className="book-details__heading">{title}</h4>
      {children}
    </section>
  );
}

function List({ items }) {
  if (!items) {
    return (
      <p className="book-details__unwritten">
        <PenLine size={18} aria-hidden="true" />
        Samiksha hasn’t written this chapter yet.
      </p>
    );
  }
  return (
    <ul className="book-details__list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Details({ ctx, copy }) {
  const project = ctx.projects[ctx.current];
  const scroll = ctx.desktop && !copy;

  return (
    <>
      <header className="book-page__head">
        <h3 className="book-page__title">{PAGES[3].title}</h3>
        <p className="book-page__hand">{project.name}</p>
      </header>

      <div
        className="book-details__scroll"
        tabIndex={scroll ? 0 : undefined}
        role={scroll ? 'region' : undefined}
        aria-label={scroll ? `Details of ${project.name}` : undefined}
      >
        <Chapter title="The problem">
          <p>{project.problem}</p>
        </Chapter>
        <Chapter title="The solution">
          <p>{project.solution}</p>
        </Chapter>
        <Chapter title="Main features">
          <List items={project.features} />
        </Chapter>
        <Chapter title="Technology stack">
          <ul className="book-details__stack">
            {project.stack.map((tech) => (
              <li key={tech} className="tag">
                {tech}
              </li>
            ))}
          </ul>
        </Chapter>
        <Chapter title="Challenges">
          <List items={project.challenges} />
        </Chapter>
        <Chapter title="What I learned">
          <List items={project.learned} />
        </Chapter>
      </div>

      <div className="book-details__links">
        {project.live ? (
          <a className="btn btn--primary btn--small" href={project.live} target="_blank" rel="noreferrer">
            <ExternalLink size={17} aria-hidden="true" />
            Live demo
            <span className="sr-only"> of {project.name}</span>
          </a>
        ) : (
          <span className="book-details__nolive">No live demo yet</span>
        )}
        <a className="btn btn--paper btn--small" href={project.github} target="_blank" rel="noreferrer">
          <GitHubMark size={17} />
          GitHub
          <span className="sr-only"> repository of {project.name}</span>
        </a>
      </div>
    </>
  );
}

/** The closed book's front board. A button when it can be opened. */
export function Cover({ name, onOpen }) {
  const Tag = onOpen ? 'button' : 'div';
  const action = onOpen ? { type: 'button', onClick: onOpen, 'aria-label': 'Open the project storybook' } : {};
  return (
    <Tag className="book-cover" {...action}>
      <span className="book-cover__frame" aria-hidden="true" />
      <span className="book-cover__title">The project storybook</span>
      <SeasonWreath />
      <span className="book-cover__author">{name}</span>
      {onOpen && <span className="book-cover__hint">Open the book</span>}
    </Tag>
  );
}

/** Blossom, sun, rain and snow around a little open book. */
function SeasonWreath() {
  return (
    <svg className="book-cover__wreath" viewBox="0 0 160 160" aria-hidden="true">
      <circle cx="80" cy="80" r="62" className="book-cover__ring" />
      <circle cx="80" cy="80" r="55" className="book-cover__ring book-cover__ring--thin" />
      {/* blossom */}
      <g transform="translate(80 22)">
        {[0, 72, 144, 216, 288].map((r) => (
          <ellipse key={r} cx="0" cy="-7" rx="4.6" ry="7" transform={`rotate(${r})`} className="book-cover__petal" />
        ))}
        <circle r="3" className="book-cover__dot" />
      </g>
      {/* sun */}
      <g transform="translate(138 80)">
        <circle r="7" className="book-cover__fill" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => (
          <line key={r} x1="0" y1="-11" x2="0" y2="-15" transform={`rotate(${r})`} className="book-cover__stroke" />
        ))}
      </g>
      {/* rain */}
      <g transform="translate(80 138)">
        <path d="M-12 -2a7 7 0 0 1 4-10 9 9 0 0 1 16 1 6 6 0 0 1 4 9z" className="book-cover__fill" />
        <path d="M-7 3l-2 5M0 3l-2 5M7 3l-2 5" className="book-cover__stroke" />
      </g>
      {/* snow */}
      <g transform="translate(22 80)" className="book-cover__stroke">
        <path d="M0-11V11M-9.5-5.5L9.5 5.5M-9.5 5.5L9.5-5.5" />
        <path d="M-3-8L0-5 3-8M-3 8L0 5 3 8" />
      </g>
      {/* open book */}
      <g transform="translate(80 84)" className="book-cover__stroke">
        <path d="M0-14C-8-20-20-20-26-17V13C-20 10-8 10 0 16 8 10 20 10 26 13V-17C20-20 8-20 0-14Z" className="book-cover__book" />
        <path d="M0-14V16" />
        <path d="M-20-9c5-2 10-2 15 0M-20-2c5-2 10-2 15 0M5-9c5-2 10-2 15 0M5-2c5-2 10-2 15 0" />
      </g>
    </svg>
  );
}

function InkpotDoodle() {
  return (
    <svg className="book-page__doodle-art" viewBox="0 0 200 180">
      <path className="book-page__doodle-soft" d="M30 150c30-10 110-10 140 0" />
      <path d="M72 148c-8-20-6-40 6-52h44c12 12 14 32 6 52z" />
      <path d="M84 96v-12h32v12" />
      <path d="M86 112c10 4 18 4 28 0" className="book-page__doodle-soft" />
      <path d="M112 84C120 52 142 26 172 14c-8 26-26 52-50 66" />
      <path d="M172 14c-22 20-38 40-50 66" className="book-page__doodle-soft" />
      <g className="book-page__doodle-bloom" transform="translate(44 60)">
        {[0, 72, 144, 216, 288].map((r) => (
          <ellipse key={r} cx="0" cy="-6" rx="4" ry="6" transform={`rotate(${r})`} />
        ))}
      </g>
      <path className="book-page__doodle-soft" d="M150 112l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" />
    </svg>
  );
}
