import { useEffect, useId, useRef, useState } from 'react';
import { CalendarDays, Flower2, Snowflake, Sun, Umbrella } from 'lucide-react';
import { SEASONS } from '../../config/seasons.js';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';
import { useSeason } from '../../hooks/useSeason.js';

const ICONS = { spring: Flower2, summer: Sun, monsoon: Umbrella, winter: Snowflake };

function Globe({ id, size = 20 }) {
  const Icon = ICONS[id];
  return (
    <span className={`globe globe--${id}`} aria-hidden="true">
      <Icon size={size} strokeWidth={2} />
    </span>
  );
}

function Options({ showLabels }) {
  const { season, isAuto, setSeason, setAuto } = useSeason();
  return (
    <div className="seasons__options" role="group" aria-label="Choose a season">
      {SEASONS.map((s) => (
        <button
          key={s.id}
          type="button"
          className="seasons__option"
          aria-pressed={season === s.id}
          aria-label={s.label}
          title={s.world}
          onClick={() => setSeason(s.id)}
        >
          <Globe id={s.id} />
          {showLabels && <span>{s.label}</span>}
        </button>
      ))}
      <button
        type="button"
        className="seasons__auto"
        aria-pressed={isAuto}
        title="Follow the calendar"
        onClick={setAuto}
      >
        <CalendarDays size={17} aria-hidden="true" /> Auto
      </button>
    </div>
  );
}

function Compact() {
  const { season } = useSeason();
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const toggle = useRef(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggle.current.focus();
    };
    const onPointer = (e) => {
      if (!root.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  const { label } = SEASONS.find((s) => s.id === season);
  return (
    <div ref={root} className="seasons seasons--compact">
      <button
        ref={toggle}
        type="button"
        className="seasons__toggle"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`Change season, now ${label}`}
        onClick={() => setOpen((o) => !o)}
      >
        <Globe id={season} />
        {label}
      </button>
      <div id={panelId} className="seasons__panel" hidden={!open}>
        <Options showLabels />
      </div>
    </div>
  );
}

export default function SeasonPicker() {
  const wide = useMediaQuery('(min-width: 1080px)');
  const { season } = useSeason();
  const { label, world } = SEASONS.find((s) => s.id === season);
  return (
    <>
      {wide ? <div className="seasons"><Options /></div> : <Compact />}
      <p className="sr-only" aria-live="polite">{`${label}, ${world}`}</p>
    </>
  );
}
