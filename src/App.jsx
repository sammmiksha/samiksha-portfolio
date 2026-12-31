import { useCallback, useEffect, useState } from 'react';
import SeasonalBackground from './components/SeasonalBackground/SeasonalBackground.jsx';
import Navigation from './components/Navigation/Navigation.jsx';
import WalkingLane from './components/WalkingLane/WalkingLane.jsx';
import Footer from './components/Footer/Footer.jsx';
import Home from './pages/Home/Home.jsx';
import About from './pages/About/About.jsx';
import Skills from './pages/Skills/Skills.jsx';
import Projects from './pages/Projects/Projects.jsx';
import Experience from './pages/Experience/Experience.jsx';
import Contact from './pages/Contact/Contact.jsx';
import './App.css';

export default function App() {
  // A fresh object each time, so asking for the same project twice still turns the book.
  const [bookTarget, setBookTarget] = useState(null);
  const openProject = useCallback((id) => setBookTarget((t) => ({ id, nonce: (t?.nonce ?? 0) + 1 })), []);

  // The browser looks for the #section before React has rendered it, so shared links need a nudge.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SeasonalBackground />
      <Navigation />
      <main id="main" className="app">
        <Home />
        <About />
        <Skills onOpenProject={openProject} />
        <WalkingLane />
        <Projects target={bookTarget} />
        <svg className="meadow-edge" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0H1440V28C1390 60 1310 62 1258 34 1204 72 1108 72 1050 36 996 66 900 68 846 32 790 70 690 70 636 36 578 66 486 68 430 34 372 72 276 70 222 34 166 64 60 62 0 26Z" />
        </svg>
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
