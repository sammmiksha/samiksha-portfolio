import Timeline from '../../components/Timeline/Timeline.jsx';
import { experience, typeLabels } from '../../data/experience.js';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="section experience" aria-labelledby="experience-title">
      <div className="section__inner">
        <header className="experience__head">
          <h2 id="experience-title" className="section__title">
            The road so far
          </h2>
          <p className="section__lead">
            Each sign along this road marks a step: studies, projects and courses, with the last one pointing to
            what comes next.
          </p>
        </header>
        <Timeline entries={experience} labels={typeLabels} />
      </div>
    </section>
  );
}
