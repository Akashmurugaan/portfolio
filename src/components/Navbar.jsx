import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, MotionConfig } from 'framer-motion';
import { Mail } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { useSectionNav } from '../lib/useSectionNav';

const FONT  = '"Plus Jakarta Sans", sans-serif';
const EASE  = [0.22, 1, 0.36, 1];
const EMAIL = 'www.akashmurugan@gmail.com';

const links = [
  { id: 'home',       label: 'Home' },
  { id: 'about',      label: 'About' },
  { id: 'skills',     label: 'Skills' },
  { id: 'services',   label: 'Services' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects',   label: 'Work' },
  { id: 'product',    label: 'Idea' },
  { id: 'qualifications', label: 'Qualifications' },
  { id: 'contact',    label: 'Contact' },
];

const socials = [
  { label: 'GitHub',   href: 'https://github.com/akashmurugaan',              Icon: GithubIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/akashmurugan-dev/', Icon: LinkedinIcon },
  { label: 'Email',    href: `mailto:${EMAIL}`,                               Icon: Mail },
];

export default function Navbar() {
  const [active, setActive]     = useState('home');
  const [hovered, setHovered]   = useState(null);
  const [open, setOpen]         = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden]     = useState(false);
  const [overDark, setDark]     = useState(false);
  const lastY = useRef(0);
  const { pathname } = useLocation();

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  /* Scrolled state, hide-on-scroll-down, and dark mode over dark sections */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - lastY.current) > 6) {
        setHidden(y > lastY.current && y > 320);
        lastY.current = y;
      }
      const probe = 40;
      const overDark = [...document.querySelectorAll('[data-nav-theme="dark"]')].some(el => {
        const r = el.getBoundingClientRect();
        return r.top <= probe && r.bottom >= probe;
      });
      setDark(overDark);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Active item: "About" on the about page, otherwise the section in view */
  useEffect(() => {
    if (pathname === '/about') { setActive('about'); return; }
    setActive('home');
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-40% 0px -55% 0px' }
    );
    links.forEach(l => { const el = document.getElementById(l.id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, [pathname]);

  /* Mobile menu: lock page scroll, close on Escape */
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = e => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [open]);

  const goSection = useSectionNav();
  const go = id => {
    setOpen(false);
    // let the menu close before scrolling so the body is scrollable again
    setTimeout(() => goSection(id), open ? 250 : 0);
  };

  // Dark styling over dark sections, and while the black mobile menu is open
  const dark    = overDark || open;
  const fg      = dark ? '#ffffff' : '#0f172a';
  const muted   = dark ? '#a3a3a3' : '#6b7280';
  const glass   = dark ? 'rgba(20,20,20,0.72)' : 'rgba(255,255,255,0.75)';
  const border  = dark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.08)';
  const showBar = scrolled || dark;
  const navLinks = links.filter(l => l.id !== 'contact');

  return (
    <MotionConfig reducedMotion="user">
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden && !open ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: EASE }}
        style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 60, padding: '14px 16px 0', pointerEvents: 'none', fontFamily: FONT }}
      >
        <nav
          aria-label="Main"
          className="nav-shell"
          style={{
            pointerEvents: 'auto', position: 'relative', margin: '0 auto', maxWidth: scrolled ? '1080px' : '1240px',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px',
            padding: '8px 8px 8px 10px', borderRadius: '999px',
            background: showBar ? glass : 'transparent',
            border: `1px solid ${showBar ? border : 'transparent'}`,
            boxShadow: showBar ? '0 10px 40px rgba(15,23,42,0.12)' : 'none',
            backdropFilter: showBar ? 'blur(16px) saturate(1.6)' : 'none',
            WebkitBackdropFilter: showBar ? 'blur(16px) saturate(1.6)' : 'none',
            transition: 'max-width 0.5s cubic-bezier(0.22,1,0.36,1), background 0.35s, border-color 0.35s, box-shadow 0.35s',
          }}
        >
          {/* Logo */}
          <button onClick={() => go('home')} aria-label="Akash M — home" className="nav-logo" style={{
            display: 'flex', alignItems: 'center', gap: '10px', background: 'none', border: 'none', cursor: 'pointer', padding: 0,
          }}>
            <span className="nav-mono" style={{
              width: 40, height: 40, borderRadius: '50%', flexShrink: 0,
              background: dark ? '#ffffff' : '#0f172a', color: dark ? '#0f172a' : '#ffffff',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '14px', fontWeight: 800, letterSpacing: '-0.04em', transition: 'background 0.35s, color 0.35s',
            }}>
              AM
            </span>
            <span style={{
              overflow: 'hidden', whiteSpace: 'nowrap', maxWidth: scrolled ? 0 : '140px', opacity: scrolled ? 0 : 1,
              transition: 'max-width 0.5s cubic-bezier(0.22,1,0.36,1), opacity 0.3s',
              fontSize: '16px', fontWeight: 800, letterSpacing: '-0.03em', color: fg,
            }}>
              Akash M<span style={{ color: muted }}>.</span>
            </span>
          </button>

          {/* Desktop links */}
          <ul className="nav-links" onMouseLeave={() => setHovered(null)} style={{
            listStyle: 'none', margin: 0, padding: '4px', display: 'flex', gap: '2px', borderRadius: '999px',
            background: showBar ? 'transparent' : (dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.04)'),
            transition: 'background 0.35s',
          }}>
            {navLinks.map(l => {
              const on = active === l.id;
              return (
                <li key={l.id} style={{ position: 'relative' }}>
                  <button
                    onClick={() => go(l.id)}
                    onMouseEnter={() => setHovered(l.id)}
                    aria-current={on ? 'page' : undefined}
                    style={{
                      position: 'relative', border: 'none', background: 'transparent', cursor: 'pointer',
                      padding: '9px 15px', borderRadius: '999px', fontFamily: FONT, fontSize: '13.5px', fontWeight: 600,
                      color: on ? (dark ? '#0f172a' : '#ffffff') : (hovered === l.id ? fg : muted),
                      transition: 'color 0.25s',
                    }}
                  >
                    {hovered === l.id && !on && (
                      <motion.span layoutId="nav-hover" transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        style={{ position: 'absolute', inset: 0, borderRadius: '999px', background: dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.06)' }} />
                    )}
                    {on && (
                      <motion.span layoutId="nav-active" transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        style={{ position: 'absolute', inset: 0, borderRadius: '999px', background: dark ? '#ffffff' : '#0f172a' }} />
                    )}
                    <span style={{ position: 'relative' }}>{l.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button onClick={() => go('contact')} className="nav-cta" style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px', border: 'none', cursor: 'pointer',
              background: dark ? '#ffffff' : '#0f172a', color: dark ? '#0f172a' : '#ffffff',
              borderRadius: '999px', padding: '5px 5px 5px 18px', fontFamily: FONT, fontSize: '13.5px', fontWeight: 700,
              transition: 'background 0.35s, color 0.35s',
            }}>
              <span className="nav-cta-text">Let&apos;s talk</span>
              <span className="nav-cta-icon" style={{
                width: 32, height: 32, borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                background: dark ? '#0f172a' : '#ffffff', color: dark ? '#ffffff' : '#0f172a', fontSize: '14px',
                transition: 'background 0.35s, color 0.35s',
              }}>↗</span>
            </button>

            {/* Hamburger */}
            <button
              className="nav-burger"
              onClick={() => setOpen(o => !o)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              style={{
                width: 42, height: 42, borderRadius: '50%', border: `1px solid ${border}`, cursor: 'pointer',
                background: dark || open ? 'rgba(255,255,255,0.08)' : '#ffffff', position: 'relative', zIndex: 2,
              }}
            >
              {[0, 1].map(i => (
                <motion.span
                  key={i}
                  animate={open ? { rotate: i ? -45 : 45, y: 0 } : { rotate: 0, y: i ? 3.5 : -3.5 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  style={{
                    position: 'absolute', left: '50%', top: '50%', width: 16, height: 1.8, marginLeft: -8, marginTop: -0.9,
                    borderRadius: 2, background: open || dark ? '#ffffff' : '#0f172a',
                  }}
                />
              ))}
            </button>
          </div>

          {/* Scroll progress */}
          <motion.span aria-hidden="true" style={{
            position: 'absolute', left: '28px', right: '28px', bottom: '-1px', height: '2px', borderRadius: '2px',
            background: dark ? '#ffffff' : '#0f172a', scaleX: progress, transformOrigin: '0% 50%',
            opacity: showBar ? 0.8 : 0, transition: 'opacity 0.35s',
          }} />
        </nav>
      </motion.header>

      {/* ── Mobile / tablet full-screen menu ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 46px) 37px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 46px) 37px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 46px) 37px)' }}
            transition={{ duration: 0.6, ease: EASE }}
            style={{
              position: 'fixed', inset: 0, zIndex: 55, background: '#0a0a0a', color: '#ffffff', fontFamily: FONT,
              display: 'flex', flexDirection: 'column', padding: '96px 28px 28px', overflowY: 'auto',
            }}
          >
            <nav aria-label="Mobile" style={{ flex: 1 }}>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                {links.map((l, i) => {
                  const on = active === l.id;
                  return (
                    <li key={l.id} style={{ overflow: 'hidden', borderBottom: '1px solid #1f1f1f' }}>
                      <motion.button
                        initial={{ y: '100%' }}
                        animate={{ y: 0 }}
                        exit={{ y: '100%' }}
                        transition={{ duration: 0.5, ease: EASE, delay: 0.15 + i * 0.04 }}
                        onClick={() => go(l.id)}
                        className="nav-mobile-link"
                        style={{
                          width: '100%', display: 'flex', alignItems: 'baseline', gap: '16px', background: 'none', border: 'none',
                          cursor: 'pointer', padding: '14px 0', textAlign: 'left', fontFamily: FONT,
                          color: on ? '#ffffff' : '#6b7280',
                        }}
                      >
                        <span style={{ fontSize: '12px', fontWeight: 600, color: '#4a4a4a', width: '22px' }}>
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span style={{ fontSize: 'clamp(30px, 8vw, 52px)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1 }}>
                          {l.label}
                        </span>
                        {on && <span style={{ marginLeft: 'auto', width: 8, height: 8, borderRadius: '50%', background: '#4ade80', alignSelf: 'center' }} />}
                      </motion.button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.5 }}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap', paddingTop: '28px' }}
            >
              <a href={`mailto:${EMAIL}`} style={{ color: '#d1d5db', fontSize: '14px', fontWeight: 600, textDecoration: 'none', wordBreak: 'break-all' }}>
                {EMAIL}
              </a>
              <div style={{ display: 'flex', gap: '8px' }}>
                {socials.map(({ label, href, Icon }) => (
                  <a key={label} href={href} aria-label={label}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    style={{
                      width: 42, height: 42, borderRadius: '50%', border: '1px solid #2a2a2a', color: '#ffffff',
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
