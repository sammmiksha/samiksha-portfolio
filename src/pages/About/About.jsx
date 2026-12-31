import { BookOpen, Braces, Download, Heart, Languages, Layers, MapPin } from 'lucide-react';
import { about, profile } from '../../data/profile.js';
import cozy from '../../assets/portraits/cozy.webp';
import working from '../../assets/portraits/working.webp';
import './About.css';

const approachIcons = [Braces, Layers, Heart, BookOpen];
const firstName = profile.name.split(' ')[0];

function Tape({ className = '' }) {
  return <span className={`about__tape ${className}`} aria-hidden="true" />;
}

// A pressed flower drawn in the season's colours.
function PressedFlower({ className = '' }) {
  return (
    <svg className={`about__flower ${className}`} viewBox="0 0 80 120" aria-hidden="true" focusable="false">
      <path className="about__flower-stem" d="M40 52c-2 20 2 38-6 64" />
      <path className="about__flower-leaf" d="M38 84c-14-2-22-12-24-22 12 0 22 8 24 22z" />
      <path className="about__flower-leaf" d="M38 98c10-6 20-6 28-2-8 8-18 8-28 2z" />
      <g transform="translate(40 34)">
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} className="about__flower-petal" cx="0" cy="-14" rx="10" ry="15" transform={`rotate(${a})`} />
        ))}
        <circle className="about__flower-heart" r="6.5" />
      </g>
    </svg>
  );
}

function PushPin() {
  return (
    <svg className="about__pin" viewBox="0 0 28 34" aria-hidden="true" focusable="false">
      <path className="about__pin-needle" d="M14 18v14" />
      <ellipse className="about__pin-base" cx="14" cy="18" rx="10" ry="4" />
      <path className="about__pin-head" d="M8 4h12l-2 4v6l4 4H6l4-4V8z" />
    </svg>
  );
}

export default function About() {
  const { education } = about;

  return (
    <section id="about" className="section section--meadow about" aria-labelledby="about-title">
      <div className="section__inner">
        <h2 id="about-title" className="section__title about__title">
          Get to know the girl behind the code
        </h2>

        <div className="about__board">
          <div className="about__photos">
            <figure className="about__polaroid about__polaroid--cozy about__piece">
              <Tape />
              <img src={cozy} width="880" height="741" loading="lazy" decoding="async"
                alt="Illustrated portrait of Samiksha in a blue hoodie and glasses, in a cosy room with fairy lights" />
              <figcaption className="hand">Hi, it&apos;s me!</figcaption>
            </figure>
            <figure className="about__polaroid about__polaroid--working about__piece">
              <Tape className="about__tape--right" />
              <img src={working} width="880" height="704" loading="lazy" decoding="async"
                alt="Illustrated Samiksha resting her chin on her hand at a desk with a laptop, a mug and notes" />
              <figcaption className="hand">at my desk</figcaption>
            </figure>
            <PressedFlower />
          </div>

          <article className="about__note about__piece" aria-label="A note from Samiksha">
            <Tape className="about__tape--center" />
            {about.intro.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <p className="about__sign hand">{firstName}</p>
          </article>

          <div className="about__badge about__piece">
            <p className="about__badge-hello">
              <span className="about__badge-big">Hello</span>
              <span>my name is</span>
            </p>
            <p className="about__badge-name hand">{profile.name}</p>
            <dl className="about__facts">
              <div>
                <dt><MapPin size={18} aria-hidden="true" /><span className="sr-only">Location</span></dt>
                <dd>{profile.location}</dd>
              </div>
              <div>
                <dt><Languages size={18} aria-hidden="true" /><span className="sr-only">Languages</span></dt>
                <dd>{profile.languages.join(', ')}</dd>
              </div>
            </dl>
            <a className="btn btn--primary about__resume" href={profile.resume} download>
              <Download size={18} aria-hidden="true" />
              Download my resume
            </a>
          </div>

          <section className="about__card about__piece" aria-labelledby="about-edu">
            <header className="about__card-head">
              <h3 id="about-edu">Education</h3>
              <span className="about__card-stamp hand">{education.years}</span>
            </header>
            <dl className="about__card-rows">
              <div>
                <dt>Course</dt>
                <dd>{education.degree}</dd>
              </div>
              <div>
                <dt>University</dt>
                <dd>{education.school}</dd>
              </div>
              <div>
                <dt>Results</dt>
                <dd>{education.note}</dd>
              </div>
            </dl>
          </section>

          <section className="about__sticky about__piece" aria-labelledby="about-interests">
            <PushPin />
            <h3 id="about-interests" className="hand">Things I love</h3>
            <ul className="about__ticks">
              {about.interests.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>

          <section className="about__tag about__piece" aria-labelledby="about-exploring">
            <span className="about__tag-hole" aria-hidden="true" />
            <h3 id="about-exploring">Currently exploring</h3>
            <ul className="about__chips">
              {about.exploring.map((x) => (
                <li key={x} className="tag">{x}</li>
              ))}
            </ul>
          </section>

          <section className="about__index about__piece" aria-labelledby="about-goals">
            <Tape className="about__tape--left" />
            <h3 id="about-goals">Where I&apos;m headed</h3>
            <ul className="about__stars">
              {about.goals.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>

          <section className="about__approach about__piece" aria-labelledby="about-approach">
            <h3 id="about-approach">How I solve problems</h3>
            <ul className="about__steps">
              {about.approach.map(({ title, text }, i) => {
                const Icon = approachIcons[i % approachIcons.length];
                return (
                  <li key={title}>
                    <span className="about__step-icon" aria-hidden="true"><Icon size={20} /></span>
                    <h4>{title}</h4>
                    <p>{text}</p>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
}
