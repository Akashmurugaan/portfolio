import { useState, useEffect, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Services from './components/Services';
import Projects from './components/Projects';
import ProductIdea from './components/ProductIdea';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingChat from './components/FloatingChat';
import LoadingScreen from './components/LoadingScreen';
import AboutPage from './pages/AboutPage';
import PageTransition from './components/PageTransition';
import { labelFor } from './lib/pageLabels';

function Home({ ready }) {
  const { hash } = useLocation();

  // Arriving from another page via /#section — scroll there once the page has laid out
  useEffect(() => {
    if (!hash) return;
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 120);
    return () => clearTimeout(t);
  }, [hash]);

  useEffect(() => { document.title = 'Akash M — Software Developer'; }, []);

  return (
    <main>
      {/* Hero intro animation starts as the loading screen fades out */}
      <Hero ready={ready} />
      <Skills />
      {/* Services pins in place while Experience scrolls up over it */}
      <div style={{ position: 'relative' }}>
        <Services />
        <Experience />
      </div>
      <Projects />
      <ProductIdea />
      <Contact />
    </main>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [fading, setFading]   = useState(false);
  const location = useLocation();

  /*
   * Page transitions: the routes render `shown` (the page on screen), which only
   * switches to the real `location` while the curtain fully covers the screen.
   */
  const [shown, setShown] = useState(location);
  const [phase, setPhase] = useState('idle');          // idle | cover | reveal
  const latest = useRef(location);
  latest.current = location;

  useEffect(() => {
    const fade = setTimeout(() => setFading(true),  2000);
    const hide = setTimeout(() => setLoading(false), 2550);
    return () => { clearTimeout(fade); clearTimeout(hide); };
  }, []);

  useEffect(() => {
    if (location.pathname !== shown.pathname) {
      if (phase === 'idle') setPhase('cover');         // new page → play the curtain
    } else if (phase === 'idle') {
      setShown(location);                              // same page (e.g. #hash) → no curtain
    }
  }, [location]); // eslint-disable-line react-hooks/exhaustive-deps

  const onCovered = () => {
    const next = latest.current;
    setShown(next);
    if (!next.hash) window.scrollTo(0, 0);
    setPhase('reveal');
  };
  const onRevealed = () => setPhase('idle');

  // Navigated again mid-transition → once idle, run another curtain to catch up
  useEffect(() => {
    if (phase === 'idle' && latest.current.pathname !== shown.pathname) setPhase('cover');
  }, [phase, shown]);

  return (
    <div className="min-h-screen bg-bg">
      {loading && <LoadingScreen fading={fading} />}
      <PageTransition
        phase={phase}
        label={labelFor(location.pathname)}
        onCovered={onCovered}
        onRevealed={onRevealed}
      />
      <Navbar />
      <Routes location={shown}>
        <Route path="/" element={<Home ready={fading} />} />
        <Route path="/about" element={<AboutPage ready={fading} />} />
        <Route path="*" element={<Home ready={fading} />} />
      </Routes>
      <Footer />
      <FloatingChat />
    </div>
  );
}
