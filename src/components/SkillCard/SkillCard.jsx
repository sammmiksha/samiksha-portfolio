import { useRef, useState } from 'react';
import { useInView } from '../../hooks/useInView.js';
import { SkillIcon } from './icons.jsx';
import { CompartmentArt } from './illustrations.jsx';
import './SkillCard.css';

/**
 * One compartment of the toolbox.
 * `group`: a skill group whose skills carry `uses` (projects whose stack matches).
 */
export default function SkillCard({ group, onOpenProject, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  const [open, setOpen] = useState(null);
  const titleId = `skill-${group.id}-title`;
  const noteId = (skill) => `skill-${group.id}-${skill.icon}-uses`;

  return (
    <article
      ref={ref}
      className={`skillcard skillcard--${group.id} ${inView ? '' : 'skillcard--still'} ${className}`}
      aria-labelledby={titleId}
    >
      <div className="skillcard__body">
        <h3 id={titleId} className="skillcard__title">{group.title}</h3>

        <ul className="skillcard__tiles">
          {group.skills.map((skill) => {
            const isOpen = open === skill.icon;
            return (
              <li key={skill.icon}>
                <button
                  type="button"
                  className="skillcard__tile"
                  aria-expanded={isOpen}
                  aria-controls={noteId(skill)}
                  onClick={() => setOpen(isOpen ? null : skill.icon)}
                >
                  <span className="skillcard__icon">
                    <SkillIcon name={skill.icon} size={20} />
                  </span>
                  <span className="skillcard__name">{skill.name}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Every possible note shares one grid cell, so the pocket is always as tall as
            its longest note and opening a tile never shifts the layout. */}
        <div className="skillcard__pocket" aria-live="polite">
          <div className="skillcard__note skillcard__hint" data-open={open === null}>
            <CompartmentArt group={group.id} className="skillcard__art" />
            <p className="hand">Tap a tool to see where it&apos;s used</p>
          </div>
          {group.skills.map((skill) => (
            <div key={skill.icon} id={noteId(skill)} className="skillcard__note" data-open={open === skill.icon}>
              {skill.uses.length ? (
                <>
                  <p className="skillcard__used hand">{skill.name} shows up in</p>
                  <ul className="skillcard__projects">
                    {skill.uses.map((p) => (
                      <li key={p.id}>
                        <button type="button" className="skillcard__project" onClick={() => onOpenProject(p.id)}>
                          {p.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="skillcard__none">In my toolbox. Not tagged on a project in the book yet.</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
