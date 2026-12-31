import { useId, useRef } from 'react';
import { useSeason } from '../../hooks/useSeason.js';
import { useInView } from '../../hooks/useInView.js';
import { RIDGES } from './geometry.js';
import SeasonLayer from './SeasonLayer.jsx';
import './Scene.css';

/**
 * In-flow landscape strip: rolling hills, the season's props, ground, then
 * `children` (actors standing at `bottom: var(--stand)`), then front foliage.
 * Only the season parts cross-fade; children are never remounted.
 */
export default function Scene({ variant = 'lane', className = '', children }) {
  const { season } = useSeason();
  const ref = useRef(null);
  const inView = useInView(ref);
  const id = useId().replace(/[^\w-]/g, '');

  return (
    <div ref={ref} className={`scene scene--${variant}${inView ? '' : ' is-paused'} ${className}`}>
      <div className="scene__land" aria-hidden="true">
        <div className="scene__hills">
          <svg className="scene__ridges" viewBox="0 0 1000 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id={`hb${id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0.1" className="scene__stop-back" />
                <stop offset="0.75" className="scene__stop-back-mist" />
              </linearGradient>
              <linearGradient id={`hf${id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0.35" className="scene__stop-front" />
                <stop offset="0.9" className="scene__stop-front-mist" />
              </linearGradient>
            </defs>
            <path d={RIDGES.back.fill} fill={`url(#hb${id})`} />
            <path d={RIDGES.back.line} className="scene__rim scene__rim--back" />
            <path d={RIDGES.front.fill} fill={`url(#hf${id})`} />
            <path d={RIDGES.front.line} className="scene__rim" />
          </svg>
          <SeasonLayer season={season} part="Hills" variant={variant} className="scene__layer" />
        </div>
        <svg className="scene__ground" viewBox="0 0 1000 100" preserveAspectRatio="none">
          <linearGradient id={`gr${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.04" className="scene__stop-ground-far" />
            <stop offset="0.5" className="scene__stop-ground" />
          </linearGradient>
          <path d={RIDGES.ground.fill} fill={`url(#gr${id})`} />
          <path d={RIDGES.ground.line} className="scene__rim scene__rim--ground" />
        </svg>
      </div>
      <SeasonLayer season={season} part="Ground" variant={variant} className="scene__layer" />
      <div className="scene__actors">{children}</div>
      <SeasonLayer season={season} part="Front" variant={variant} className="scene__layer" />
      <div className="scene__fade" aria-hidden="true" />
    </div>
  );
}
