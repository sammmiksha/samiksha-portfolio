import {
  siCapacitor,
  siCplusplus,
  siCss,
  siFastapi,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siSqlite,
  siVite,
} from 'simple-icons';
import { Coffee, Database, Drama, Hash, Sparkles, Webhook } from 'lucide-react';

const brands = {
  python: siPython,
  javascript: siJavascript,
  cpp: siCplusplus,
  react: siReact,
  html: siHtml5,
  css: siCss,
  fastapi: siFastapi,
  node: siNodedotjs,
  postgresql: siPostgresql,
  sqlite: siSqlite,
  git: siGit,
  github: siGithub,
  vite: siVite,
  capacitor: siCapacitor,
};

const drawn = {
  java: Coffee,
  csharp: Hash,
  rest: Webhook,
  sql: Database,
  playwright: Drama,
  ai: Sparkles,
};

/** Decorative icon for a skill `icon` key from data/skills.js. Inherits `color`. */
export function SkillIcon({ name, size = 22, className }) {
  const brand = brands[name];
  if (brand) {
    return (
      <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={brand.path} />
      </svg>
    );
  }
  const Drawn = drawn[name];
  return <Drawn className={className} size={size} strokeWidth={1.9} aria-hidden="true" />;
}
