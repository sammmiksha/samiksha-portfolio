import { useCallback, useLayoutEffect, useMemo, useState } from 'react';
import { SEASON_IDS, seasonForDate } from '../config/seasons.js';
import { SeasonContext } from './useSeason.js';

const KEY = 'samiksha-season';

// Storage throws when the visitor blocks site data; the site must still work.
function readChoice() {
  try {
    const saved = localStorage.getItem(KEY);
    return SEASON_IDS.includes(saved) ? saved : null;
  } catch {
    return null;
  }
}

function writeChoice(id) {
  try {
    if (id) localStorage.setItem(KEY, id);
    else localStorage.removeItem(KEY);
  } catch {
    // Choice lasts for this visit only.
  }
}

export function SeasonProvider({ children }) {
  const [choice, setChoice] = useState(readChoice);
  const season = choice ?? seasonForDate();

  useLayoutEffect(() => {
    document.documentElement.dataset.season = season;
  }, [season]);

  const setSeason = useCallback((id) => {
    writeChoice(id);
    setChoice(id);
  }, []);
  const setAuto = useCallback(() => {
    writeChoice(null);
    setChoice(null);
  }, []);

  const value = useMemo(
    () => ({ season, isAuto: choice === null, setSeason, setAuto }),
    [season, choice, setSeason, setAuto],
  );
  return <SeasonContext value={value}>{children}</SeasonContext>;
}
