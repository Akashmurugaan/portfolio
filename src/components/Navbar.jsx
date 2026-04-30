import { useState, useEffect } from 'react';
import { Menu, X, Terminal } from 'lucide-react';

const tabs = [
  { id: 'home',    label: 'home.jsx' },
  { id: 'about',   label: 'about.js' },
  { id: 'skills',  label: 'skills.json' },
  { id: 'experience', label: 'experience.ts' },
  { id: 'projects', label: 'projects.jsx' },
  { id: 'education', label: 'education.md' },
  { id: 'contact', label: 'contact.sh' },
];

export default function Navbar() {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    tabs.forEach(t => {
      const el = document.getElementById(t.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-12 sm:h-14">
          {/* Logo */}
          <button onClick={() => scrollTo('home')} className="flex items-center gap-2 group">
            <Terminal size={16} className="text-blue-600" />
            <span className="font-mono text-xs sm:text-sm font-bold text-gray-800">
              <span className="c-kw">const</span>{' '}
              <span className="c-var">akash</span>{' '}
              <span className="c-prop">=</span>{' '}
              <span className="c-fn">Dev</span>
              <span className="c-brk">()</span>
            </span>
          </button>

          {/* Desktop tabs */}
          <div className="hidden md:flex items-center gap-0 border-b border-gray-200">
            {tabs.map(t => (
              <button
                key={t.id}
                onClick={() => scrollTo(t.id)}
                className={`px-3 py-2 text-xs font-mono transition-all border-b-2 ${
                  active === t.id
                    ? 'border-blue-600 text-blue-600 bg-blue-50'
                    : 'border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setOpen(!open)} className="md:hidden p-1.5 text-gray-600">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-b border-gray-200 shadow-lg">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => scrollTo(t.id)}
              className={`w-full text-left px-5 py-2.5 font-mono text-xs border-l-2 transition-all ${
                active === t.id
                  ? 'border-blue-600 text-blue-600 bg-blue-50'
                  : 'border-transparent text-gray-500 hover:bg-gray-50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
