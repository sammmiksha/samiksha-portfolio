import { BookOpen, House, Mail, Map, UserRound, Wrench } from 'lucide-react';
import { useActiveSection } from '../../hooks/useScrollPosition.js';
import SeasonPicker from './SeasonPicker.jsx';
import './Navigation.css';

const LINKS = [
  { id: 'home', label: 'Home', Icon: House },
  { id: 'about', label: 'About', Icon: UserRound },
  { id: 'skills', label: 'Skills', Icon: Wrench },
  { id: 'projects', label: 'Projects', Icon: BookOpen },
  { id: 'experience', label: 'Journey', Icon: Map },
  { id: 'contact', label: 'Contact', Icon: Mail },
];
const IDS = LINKS.map((l) => l.id);

export default function Navigation() {
  const active = useActiveSection(IDS);
  return (
    <header className="nav">
      <a className="nav__name" href="#home">Samiksha Patil</a>
      {/* One list: a pill on wide screens, a thumb-reach tab bar on small ones. */}
      <nav className="nav__links" aria-label="Main">
        <ul>
          {LINKS.map(({ id, label, Icon }) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
                <Icon size={21} strokeWidth={1.9} aria-hidden="true" />
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <SeasonPicker />
    </header>
  );
}
