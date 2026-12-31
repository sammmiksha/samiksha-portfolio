import SkillCard from '../../components/SkillCard/SkillCard.jsx';
import { projects } from '../../data/projects.js';
import { skillGroups } from '../../data/skills.js';
import './Skills.css';

// Where each skill is used: projects whose stack lists one of its `match` names.
const groups = skillGroups.map((group) => ({
  ...group,
  skills: group.skills.map((skill) => ({
    ...skill,
    uses: projects.filter((p) => p.stack.some((s) => skill.match.includes(s))),
  })),
}));

export default function Skills({ onOpenProject }) {
  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="section__inner">
        <header className="skills__head">
          <h2 id="skills-title" className="section__title">My little toolbox</h2>
          <p className="section__lead skills__lead">
            Everything I reach for when I build. Tap a tool to see which projects in the book use it.
          </p>
        </header>

        <div className="skills__box">
          <svg className="skills__handle" viewBox="0 0 220 70" aria-hidden="true" focusable="false">
            <path d="M24 70V44C24 18 52 8 110 8s86 10 86 36v26" />
            <path className="skills__handle-grip" d="M74 10c10-2 22-3 36-3s26 1 36 3" />
          </svg>
          <span className="skills__latch skills__latch--left" aria-hidden="true" />
          <span className="skills__latch skills__latch--right" aria-hidden="true" />
          <div className="skills__grid">
            {groups.map((group) => (
              <SkillCard
                key={group.id}
                group={group}
                onOpenProject={onOpenProject}
                className={`skills__slot skills__slot--${group.id}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
