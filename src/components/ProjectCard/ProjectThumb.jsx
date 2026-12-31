import './ProjectThumb.css';

/**
 * A project's screenshot, or a drawn stand-in carrying its name when there is none yet.
 * `alt` empty means decorative (the name is shown next to it).
 */
export default function ProjectThumb({ project, variant = 'full', alt = '', eager = false, className = '' }) {
  if (project.image) {
    return (
      <img
        className={`project-thumb ${className}`}
        src={project.image}
        alt={alt}
        width="1280"
        height="800"
        loading={eager ? 'eager' : 'lazy'}
        draggable="false"
      />
    );
  }

  const label = alt ? { role: 'img', 'aria-label': alt } : { 'aria-hidden': true };
  return (
    <div className={`project-thumb project-thumb--drawn project-thumb--${variant} ${className}`} {...label}>
      {variant === 'mini' ? (
        <span className="project-thumb__initial">{project.name.charAt(0)}</span>
      ) : (
        <>
          <span className="project-thumb__bar">
            <i />
            <i />
            <i />
          </span>
          <span className="project-thumb__name">{project.name}</span>
          <svg className="project-thumb__doodle" viewBox="0 0 120 40" aria-hidden="true">
            <path d="M4 30c18-14 30 8 48-4s28-20 44-6 14 10 20 6" />
            <path className="project-thumb__star" d="M100 6l2.4 5.6L108 14l-5.6 2.4L100 22l-2.4-5.6L92 14l5.6-2.4z" />
          </svg>
        </>
      )}
    </div>
  );
}
