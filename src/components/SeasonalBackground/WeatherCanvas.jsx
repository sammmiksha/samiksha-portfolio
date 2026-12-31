import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useMediaQuery.js';

// One canvas, one rAF loop. Particles live in fixed typed arrays, so a frame
// allocates nothing. Each slot fades out when the season stops wanting it and
// fades back in as the new season's particle, which cross-fades the weather.

const CAP = 300;
const SPLASHES = 48;
const NONE = 0;
const PETAL = 1;
const SEED = 2;
const MOTE = 3;
const RAIN = 4;
const SNOW = 5;
const BASE = { spring: 46, summer: 34, monsoon: 200, winter: 150 };
const FADE_RATE = 1 / 0.9;
const MAX_DPR = 1.5;
const PETAL_TONES = ['#f9c5d5', '#f4a9c0', '#fde2ea', '#ec9db6'];
const PETAL_BACKS = ['#f2b3c6', '#e893ad', '#f6cdd9', '#dd8aa4'];
const WATER = 'rgba(255, 255, 255, 0.85)';

const kindFor = (season, i) => {
  if (season === 'spring') return PETAL;
  if (season === 'summer') return i % 5 < 3 ? SEED : MOTE;
  if (season === 'monsoon') return RAIN;
  return SNOW;
};

function sprite(size, inner, outer) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.45, inner);
  grad.addColorStop(1, outer);
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

export default function WeatherCanvas({ season }) {
  const canvasRef = useRef(null);
  const seasonRef = useRef(season);
  const redrawRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    seasonRef.current = season;
    redrawRef.current?.();
  }, [season]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const x = new Float32Array(CAP);
    const y = new Float32Array(CAP);
    const vx = new Float32Array(CAP);
    const vy = new Float32Array(CAP);
    const size = new Float32Array(CAP);
    const phase = new Float32Array(CAP);
    const aux = new Float32Array(CAP); // spin, sway amplitude or landing line
    const rot = new Float32Array(CAP);
    const fade = new Float32Array(CAP);
    const kind = new Uint8Array(CAP);
    const tone = new Uint8Array(CAP);
    const sx = new Float32Array(SPLASHES);
    const sy = new Float32Array(SPLASHES);
    const sage = new Float32Array(SPLASHES).fill(1);
    let nextSplash = 0;

    const petal = new Path2D('M-0.2 -0.95L0 -0.78L0.2 -0.95C0.78 -0.62 0.58 0.58 0 1C-0.58 0.58 -0.78 -0.62 -0.2 -0.95Z');
    const seed = new Path2D(
      'M0 0L0 7M0 0L-4.2 -2.6M0 0L-3.4 -4.2M0 0L-1.8 -5.2M0 0L0 -5.6M0 0L1.8 -5.2M0 0L3.4 -4.2M0 0L4.2 -2.6',
    );
    const mote = sprite(32, 'rgba(255, 249, 222, 0.95)', 'rgba(255, 240, 200, 0)');
    const flake = sprite(32, 'rgba(255, 255, 255, 1)', 'rgba(255, 255, 255, 0)');

    let w = 0;
    let h = 0;
    let dpr = 1;
    let target = 0;

    const measure = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(MAX_DPR, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const area = Math.min(1.6, Math.max(0.4, (w * h) / (1440 * 900)));
      target = Math.min(CAP, Math.round(BASE[seasonRef.current] * area * (w < 768 ? 0.5 : 1)));
    };

    const spawn = (i, k, anywhere) => {
      const r = Math.random;
      kind[i] = k;
      phase[i] = r() * Math.PI * 2;
      tone[i] = (r() * 4) | 0;
      rot[i] = r() * Math.PI * 2;
      if (k === PETAL) {
        x[i] = r() * w * 1.2 - w * 0.2;
        y[i] = anywhere ? r() * h : -20 - r() * h * 0.3;
        vx[i] = 16 + r() * 24;
        vy[i] = 26 + r() * 30;
        size[i] = 5 + r() * 4.5;
        aux[i] = 1.2 + r() * 2.2;
      } else if (k === SEED) {
        x[i] = anywhere ? r() * w : -20 - r() * 60;
        y[i] = r() * h * 0.85;
        vx[i] = 12 + r() * 18;
        vy[i] = -5 + r() * 9;
        size[i] = 0.9 + r() * 0.7;
      } else if (k === MOTE) {
        x[i] = r() * w;
        y[i] = anywhere ? r() * h : h * (0.55 + r() * 0.5);
        vx[i] = r() * 10 - 5;
        vy[i] = -(5 + r() * 10);
        size[i] = 2 + r() * 3;
      } else if (k === RAIN) {
        x[i] = r() * (w + 160) - 40;
        y[i] = anywhere ? r() * h : -30 - r() * h * 0.4;
        vy[i] = 720 + r() * 380;
        vx[i] = -vy[i] * 0.1;
        size[i] = 11 + r() * 13;
        aux[i] = h * (0.8 + r() * 0.19);
      } else {
        x[i] = r() * w;
        y[i] = anywhere ? r() * h : -10 - r() * 40;
        size[i] = 1.3 + r() * 2.7;
        vy[i] = 14 + size[i] * 11 + r() * 10;
        aux[i] = 6 + r() * 16;
      }
    };

    const drawOne = (i, t) => {
      const k = kind[i];
      const a = fade[i];
      if (k === PETAL) {
        const flip = Math.cos(phase[i]);
        const sy2 = (0.25 + 0.75 * Math.abs(flip)) * size[i] * dpr;
        const s = size[i] * 0.62 * dpr;
        const c = Math.cos(rot[i]);
        const sn = Math.sin(rot[i]);
        ctx.setTransform(c * s, sn * s, -sn * sy2, c * sy2, x[i] * dpr, y[i] * dpr);
        ctx.globalAlpha = a * 0.85;
        ctx.fillStyle = flip >= 0 ? PETAL_TONES[tone[i]] : PETAL_BACKS[tone[i]];
        ctx.fill(petal);
      } else if (k === SEED) {
        const s = size[i] * dpr;
        const ang = Math.sin(t * 0.8 + phase[i]) * 0.35;
        const c = Math.cos(ang);
        const sn = Math.sin(ang);
        ctx.setTransform(c * s, sn * s, -sn * s, c * s, x[i] * dpr, y[i] * dpr);
        ctx.globalAlpha = a * 0.8;
        ctx.lineWidth = 0.9 / size[i];
        ctx.strokeStyle = '#fffdf4';
        ctx.stroke(seed);
        ctx.fillStyle = '#d9c9a0';
        ctx.fillRect(-0.7, 6, 1.4, 2.4);
      } else if (k === MOTE) {
        const s = size[i] * 3;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.globalAlpha = a * (0.4 + 0.35 * Math.sin(t * 1.4 + phase[i]));
        ctx.drawImage(mote, x[i] - s, y[i] - s, s * 2, s * 2);
      } else if (k === SNOW) {
        const s = size[i] * 2;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.globalAlpha = a * 0.92;
        ctx.drawImage(flake, x[i] - s, y[i] - s, s * 2, s * 2);
      } else if (k === RAIN) {
        const len = size[i];
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.globalAlpha = a * 0.5;
        ctx.strokeStyle = WATER;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(x[i], y[i]);
        ctx.lineTo(x[i] - (vx[i] * len) / vy[i], y[i] - len);
        ctx.stroke();
      }
    };

    const drawSplashes = (dt) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineWidth = 1;
      ctx.strokeStyle = WATER;
      ctx.fillStyle = WATER;
      for (let j = 0; j < SPLASHES; j++) {
        if (sage[j] >= 1) continue;
        sage[j] += dt / 0.42;
        const u = Math.min(1, sage[j]);
        const rx = 2 + u * 8;
        ctx.globalAlpha = (1 - u) * 0.6;
        ctx.beginPath();
        ctx.ellipse(sx[j], sy[j], rx, rx * 0.32, 0, 0, Math.PI * 2);
        ctx.stroke();
        const lift = Math.sin(u * Math.PI) * 6;
        ctx.fillRect(sx[j] - 2 - u * 6, sy[j] - lift, 1.4, 1.4);
        ctx.fillRect(sx[j] + 1 + u * 6, sy[j] - lift, 1.4, 1.4);
      }
    };

    const step = (dt, t) => {
      const season = seasonRef.current;
      const wind = 14 + 10 * Math.sin(t * 0.21) + 8 * Math.sin(t * 0.047 + 1);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.lineCap = 'round';
      for (let i = 0; i < CAP; i++) {
        const want = i < target ? kindFor(season, i) : NONE;
        let k = kind[i];
        if (k === NONE) {
          if (want === NONE) continue;
          spawn(i, want, true);
          fade[i] = 0;
          k = want;
        }
        if (k === want) {
          if (fade[i] < 1) fade[i] = Math.min(1, fade[i] + dt * FADE_RATE);
        } else {
          fade[i] -= dt * FADE_RATE;
          if (fade[i] <= 0) {
            kind[i] = NONE;
            continue;
          }
        }
        let out = false;
        if (k === PETAL) {
          phase[i] += dt * aux[i];
          rot[i] += dt * 0.7;
          x[i] += (vx[i] + Math.sin(t * 0.7 + phase[i] * 0.2) * 14) * dt;
          y[i] += vy[i] * dt;
          out = y[i] > h + 20 || x[i] > w + 20;
        } else if (k === SEED) {
          x[i] += vx[i] * dt;
          y[i] += (vy[i] + Math.sin(t * 0.5 + phase[i]) * 9) * dt;
          out = x[i] > w + 20 || y[i] < -20 || y[i] > h + 20;
        } else if (k === MOTE) {
          x[i] += (vx[i] + Math.sin(t * 0.4 + phase[i]) * 6) * dt;
          y[i] += vy[i] * dt;
          out = y[i] < -20;
        } else if (k === RAIN) {
          x[i] += vx[i] * dt;
          y[i] += vy[i] * dt;
          if (y[i] >= aux[i]) {
            out = true;
            if (fade[i] > 0.6 && Math.random() < 0.55) {
              sx[nextSplash] = x[i];
              sy[nextSplash] = aux[i];
              sage[nextSplash] = 0;
              nextSplash = (nextSplash + 1) % SPLASHES;
            }
          }
        } else {
          x[i] += (wind * (0.45 + size[i] * 0.22) + Math.sin(t * 0.9 + phase[i]) * aux[i]) * dt;
          y[i] += vy[i] * dt;
          if (x[i] > w + 10) x[i] = -10;
          out = y[i] > h + 10;
        }
        if (out) {
          if (k === want) spawn(i, want, false);
          else {
            kind[i] = NONE;
            continue;
          }
        }
        drawOne(i, t);
      }
      if (season === 'monsoon' || sage[(nextSplash + SPLASHES - 1) % SPLASHES] < 1) drawSplashes(dt);
    };

    if (reduced) {
      // A still sprinkle of the season's weather; rain is left out.
      const still = () => {
        measure();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const season = seasonRef.current;
        if (season === 'monsoon') return;
        const n = Math.round(target * 0.6);
        for (let i = 0; i < n; i++) {
          spawn(i, kindFor(season, i), true);
          fade[i] = 1;
          drawOne(i, 0);
        }
      };
      redrawRef.current = still;
      still();
      window.addEventListener('resize', still);
      return () => {
        redrawRef.current = null;
        window.removeEventListener('resize', still);
      };
    }

    measure();
    redrawRef.current = measure;
    let raf = 0;
    let last = performance.now();
    const frame = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      step(dt, now / 1000);
      raf = requestAnimationFrame(frame);
    };
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    raf = requestAnimationFrame(frame);
    window.addEventListener('resize', measure);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      redrawRef.current = null;
      window.removeEventListener('resize', measure);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} className="sbg__weather" />;
}
