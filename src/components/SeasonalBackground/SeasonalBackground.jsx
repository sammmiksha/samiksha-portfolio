import { useId } from 'react';
import { useSeason } from '../../hooks/useSeason.js';
import { RIDGES } from './geometry.js';
import SeasonLayer from './SeasonLayer.jsx';
import WeatherCanvas from './WeatherCanvas.jsx';
import './SeasonalBackground.css';

/** Fixed full-viewport backdrop: sky, sun or glow, clouds, distant hills, weather. */
export default function SeasonalBackground() {
  const { season } = useSeason();
  const id = useId().replace(/[^\w-]/g, '');

  return (
    <div className="sbg" aria-hidden="true">
      <div className="sbg__sky" />
      <SeasonLayer season={season} part="Sky" className="sbg__layer" />
      <div className="sbg__far">
        <svg className="sbg__ridges" viewBox="0 0 1000 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`fa${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0.15" className="sbg__stop-far" />
              <stop offset="0.8" className="sbg__stop-far-mist" />
            </linearGradient>
            <linearGradient id={`fh${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0.4" className="sbg__stop-haze" />
              <stop offset="0.95" className="sbg__stop-haze-mist" />
            </linearGradient>
          </defs>
          <path d={RIDGES.far.fill} fill={`url(#fa${id})`} />
          <path d={RIDGES.far.line} className="sbg__rim" />
          <path d={RIDGES.haze.fill} fill={`url(#fh${id})`} />
          <path d={RIDGES.haze.line} className="sbg__rim" />
        </svg>
        <SeasonLayer season={season} part="Distant" className="sbg__layer" />
      </div>
      <WeatherCanvas season={season} />
    </div>
  );
}
