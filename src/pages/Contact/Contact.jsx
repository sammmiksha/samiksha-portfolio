import { useCallback, useState } from 'react';
import { Mail, MapPin } from 'lucide-react';
import { siGithub } from 'simple-icons';
import Girl from '../../components/Character/Girl.jsx';
import { Cloud } from '../../components/SeasonalBackground/props.jsx';
import SpeechBubble from '../../components/SpeechBubble/SpeechBubble.jsx';
import ContactForm from '../../components/ContactForm/ContactForm.jsx';
import { profile } from '../../data/profile.js';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';
import './Contact.css';

const LINKEDIN_PATH =
  'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z';

const BrandIcon = ({ path }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
    <path d={path} fill="currentColor" />
  </svg>
);

const listOf = (items) =>
  items.length > 1 ? `${items.slice(0, -1).join(', ')} or ${items[items.length - 1]}` : items.join('');

const bare = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const LINKS = [
  { key: 'email', label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: <Mail size={18} strokeWidth={2.2} aria-hidden="true" /> },
  { key: 'github', label: 'GitHub', value: bare(profile.github), href: profile.github, icon: <BrandIcon path={siGithub.path} />, external: true },
  { key: 'linkedin', label: 'LinkedIn', value: bare(profile.linkedin), href: profile.linkedin, icon: <BrandIcon path={LINKEDIN_PATH} />, external: true },
];

export default function Contact() {
  const [status, setStatus] = useState('idle');
  const onStatusChange = useCallback((s) => setStatus(s), []);
  const sent = status === 'success';
  // Beside her on narrow screens, above her once she stands next to the postcard.
  const stacked = useMediaQuery('(min-width: 1040px)');

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="section__inner">
        <header className="contact__head">
          <h2 id="contact-title" className="section__title">
            Let&apos;s stay connected
          </h2>
          <p className="section__lead">
            {profile.availability}. Write me a letter right here, or reach me wherever suits you best.
          </p>
        </header>

        <div className="contact__stage">
          <div className="contact__host">
            <SpeechBubble key={sent ? 'sent' : 'hello'} tail={stacked ? 'bottom' : 'left'} className="contact__bubble">
              {sent ? 'Your letter made my day!' : 'Thank you for visiting my little world!'}
            </SpeechBubble>
            <div className="contact__girl">
              <Girl state={sent ? 'cheer' : 'wave'} facing={stacked ? 'left' : 'right'} />
              <span className="contact__cloud"><Cloud /></span>
            </div>
          </div>

          <div className="contact__airmail">
            <div className="contact__card">
              <div className="contact__write">
                <ContactForm onStatusChange={onStatusChange} showGirl={!stacked} />
              </div>

              <div className="contact__address">
                <div className="contact__postage" aria-hidden="true">
                  <span className="contact__airmail-tag">By air mail</span>
                  <Stamp />
                  <Postmark place={profile.location} />
                </div>
                <h3 className="contact__address-title">Or find me here</h3>
                <ul className="contact__links">
                  {LINKS.map((l) => (
                    <li key={l.key}>
                      <a
                        className="contact__link"
                        href={l.href}
                        {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                      >
                        <span className="contact__link-icon">{l.icon}</span>
                        <span className="contact__link-text">
                          <span className="contact__link-label">{l.label}</span>
                          <span className="contact__link-value">{l.value}</span>
                        </span>
                        {l.external && <span className="sr-only"> (opens in a new tab)</span>}
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="contact__place">
                  <MapPin size={17} strokeWidth={2.2} aria-hidden="true" />
                  {profile.location}
                </p>
                <p className="contact__languages">Happy to chat in {listOf(profile.languages)}.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stamp() {
  return (
    <svg className="contact__stamp" viewBox="0 0 84 100" focusable="false">
      <defs>
        <mask id="contact-stamp-perf">
          <rect width="84" height="100" fill="#fff" />
          {Array.from({ length: 8 }, (_, i) => (
            <g key={i} fill="#000">
              <circle cx={4 + i * 10.86} cy="0" r="3.2" />
              <circle cx={4 + i * 10.86} cy="100" r="3.2" />
            </g>
          ))}
          {Array.from({ length: 10 }, (_, i) => (
            <g key={i} fill="#000">
              <circle cx="0" cy={4 + i * 10.2} r="3.2" />
              <circle cx="84" cy={4 + i * 10.2} r="3.2" />
            </g>
          ))}
        </mask>
        <clipPath id="contact-stamp-art">
          <rect x="9" y="9" width="66" height="70" rx="3" />
        </clipPath>
      </defs>
      <g mask="url(#contact-stamp-perf)">
        <rect className="contact__stamp-paper" width="84" height="100" />
        <g clipPath="url(#contact-stamp-art)">
          <rect className="contact__stamp-sky" x="9" y="9" width="66" height="70" />
          <circle className="contact__stamp-sun" cx="56" cy="30" r="9" />
          <path className="contact__stamp-hill-far" d="M9 62 Q30 42 52 56 T75 50 V79 H9 Z" />
          <path className="contact__stamp-hill" d="M9 70 Q36 54 75 66 V79 H9 Z" />
          <path
            className="contact__stamp-heart"
            d="M34 40 c-2 -4 -8 -3.4 -8 1.3 c0 3.4 4 5.4 8 8.7 c4 -3.3 8 -5.3 8 -8.7 c0 -4.7 -6 -5.3 -8 -1.3 z"
          />
        </g>
        <rect className="contact__stamp-frame" x="9" y="9" width="66" height="70" rx="3" />
        <text className="contact__stamp-value" x="42" y="92" textAnchor="middle">
          with love
        </text>
      </g>
    </svg>
  );
}

function Postmark({ place }) {
  return (
    <svg className="contact__postmark" viewBox="0 0 120 80" focusable="false">
      <defs>
        <path id="contact-postmark-ring" d="M22 40 a24 24 0 1 1 48 0 a24 24 0 1 1 -48 0" />
      </defs>
      <circle cx="46" cy="40" r="31" />
      <circle cx="46" cy="40" r="17" />
      <text className="contact__postmark-text">
        <textPath href="#contact-postmark-ring" startOffset="2%">
          {place}
        </textPath>
      </text>
      <path className="contact__postmark-wave" d="M76 24 q8 -6 16 0 t16 0 M76 36 q8 -6 16 0 t16 0 M76 48 q8 -6 16 0 t16 0" />
    </svg>
  );
}
