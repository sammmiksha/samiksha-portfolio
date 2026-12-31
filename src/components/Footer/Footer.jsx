import { ArrowUp } from 'lucide-react';
import Scene from '../SeasonalBackground/Scene.jsx';
import { profile } from '../../data/profile.js';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <Scene variant="finale" />
      <div className="footer__bar">
        <p>© {new Date().getFullYear()} {profile.name} · {profile.location}</p>
        <p>{profile.availability}</p>
        <a className="btn btn--paper btn--small" href="#home">
          <ArrowUp size={18} aria-hidden="true" /> Back to the start
        </a>
      </div>
    </footer>
  );
}
