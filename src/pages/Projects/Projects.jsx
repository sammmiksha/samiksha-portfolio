import ProjectBook from '../../components/ProjectBook/ProjectBook.jsx';
import './Projects.css';

/** The project storybook. `target` ({ id, nonce }) opens that project's pages. */
export default function Projects({ target }) {
  return (
    <section id="projects" className="section section--meadow projects" aria-labelledby="projects-title">
      <div className="section__inner">
        <header className="projects__head">
          <h2 id="projects-title" className="section__title projects__title">
            The project storybook
          </h2>
          <p className="section__lead projects__lead">
            Every season tells a different story. Every project tells a part of mine.
          </p>
        </header>
        <ProjectBook target={target} />
      </div>
    </section>
  );
}
