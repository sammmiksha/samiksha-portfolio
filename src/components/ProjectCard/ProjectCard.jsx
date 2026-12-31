import { BookOpen, ExternalLink } from 'lucide-react';
import { siGithub } from 'simple-icons';
import ProjectThumb from './ProjectThumb.jsx';
import './ProjectCard.css';

const MAX_TAGS = 3;

export function GitHubMark({ size = 18 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false">
      <path d={siGithub.path} fill="currentColor" />
    </svg>
  );
}

/** One project in the storybook's collection pages. */
export default function ProjectCard({ project, onOpen }) {
  const shown = project.stack.slice(0, MAX_TAGS);
  const rest = project.stack.slice(MAX_TAGS);

  return (
    <article className="project-card">
      <div className="project-card__thumb">
        <ProjectThumb project={project} />
        {!project.live && <span className="project-card__note">No live demo yet</span>}
      </div>

      <div className="project-card__body">
        <h4 className="project-card__name">{project.name}</h4>
        <p className="project-card__tagline">{project.tagline}</p>

        <ul className="project-card__tags" aria-label="Built with">
          {shown.map((tech) => (
            <li key={tech} className="tag project-card__tag">
              {tech}
            </li>
          ))}
          {rest.length > 0 && (
            <li className="tag project-card__tag project-card__tag--more" title={rest.join(', ')}>
              <span aria-hidden="true">+{rest.length}</span>
              <span className="sr-only">and {rest.join(', ')}</span>
            </li>
          )}
        </ul>

        <div className="project-card__actions">
          <button type="button" className="btn btn--primary btn--small project-card__open" onClick={() => onOpen(project.id)}>
            <BookOpen size={17} aria-hidden="true" />
            Open pages
            <span className="sr-only"> for {project.name}</span>
          </button>
          <a
            className="project-card__icon"
            href={project.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.name} on GitHub`}
            title="GitHub"
          >
            <GitHubMark />
          </a>
          {project.live && (
            <a
              className="project-card__icon"
              href={project.live}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.name} live demo`}
              title="Live demo"
            >
              <ExternalLink size={18} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
