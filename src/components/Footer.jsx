import { useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Mail, Heart, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { useSectionNav } from '../lib/useSectionNav';

const FONT  = '"Plus Jakarta Sans", sans-serif';
const EMAIL = 'www.akashmurugan@gmail.com';
const NAME  = 'AKASH';

const nav = [
  { id: 'home',       label: 'Home' },
  { id: 'about',      label: 'About' },
  { id: 'skills',     label: 'Skills' },
  { id: 'services',   label: 'Services' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects',   label: 'Projects' },
  { id: 'product',    label: 'Product Idea' },
  { id: 'qualifications', label: 'Qualifications' },
  { id: 'contact',    label: 'Contact' },
];

const socials = [
  { label: 'GitHub',   href: 'https://github.com/akashmurugaan',               Icon: GithubIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/akashmurugan-dev/',  Icon: LinkedinIcon },
  { label: 'Email',    href: `mailto:${EMAIL}`,                                Icon: Mail },
];


/* Button that leans toward the cursor */
function MagneticButton({ children, onClick }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const move = e => {
    const r = e.currentTarget.getBoundingClientRect();
    setPos({ x: (e.clientX - r.left - r.width / 2) * 0.35, y: (e.clientY - r.top - r.height / 2) * 0.35 });
  };
  return (
    <motion.button
      onClick={onClick}
      onMouseMove={move}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={pos}
      transition={{ type: 'spring', stiffness: 200, damping: 15, mass: 0.4 }}
      whileTap={{ scale: 0.94 }}
      className="footer-magnet"
      style={{
        flexShrink: 0, width: 168, height: 168, borderRadius: '50%', border: 'none', cursor: 'pointer',
        background: '#ffffff', color: '#0a0a0a', fontFamily: FONT, fontSize: '16px', fontWeight: 700,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '6px',
      }}
    >
      {children}
    </motion.button>
  );
}

function Column({ title, children }) {
  return (
    <div>
      <div style={{
        fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase',
        color: '#5a5a5a', marginBottom: '18px',
      }}>
        {title}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>{children}</div>
    </div>
  );
}

function FooterLink({ children, ...props }) {
  const Tag = props.href ? 'a' : 'button';
  return (
    <Tag
      {...props}
      className="footer-link"
      style={{
        background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left',
        fontFamily: FONT, fontSize: '15px', fontWeight: 500, color: '#d1d5db', textDecoration: 'none',
        display: 'inline-flex', alignItems: 'center', gap: '8px', width: 'fit-content',
      }}
    >
      {children}
    </Tag>
  );
}

export default function Footer() {
  const go = useSectionNav();
  const footerRef = useRef(null);
  const { ref: inViewRef, inView } = useInView({ triggerOnce: false, threshold: 0.15 });
  const { ref: nameRef, inView: nameInView } = useInView({ triggerOnce: false, threshold: 0.3 });

  // Wordmark drifts up as the footer scrolls into view
  const { scrollYProgress } = useScroll({ target: footerRef, offset: ['start end', 'end end'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 20 });
  const nameY  = useTransform(smooth, [0, 1], [140, 0]);
  const ringsR = useTransform(smooth, [0, 1], [-30, 0]);

  const setRefs = node => { footerRef.current = node; inViewRef(node); };
  const year = new Date().getFullYear();

  return (
    <footer
      ref={setRefs}
      data-nav-theme="dark"
      style={{
        position: 'relative', overflow: 'hidden', background: '#0a0a0a', color: '#ffffff', fontFamily: FONT,
        borderRadius: '40px 40px 0 0', marginTop: '20px',
      }}
    >
      {/* Rings */}
      <motion.div aria-hidden="true" style={{
        position: 'absolute', right: '-260px', top: '-260px', opacity: 0.1, rotate: ringsR, pointerEvents: 'none',
      }}>
        <svg width="760" height="760" viewBox="0 0 200 200" fill="none">
          {[34, 56, 76, 96].map((r, i) => (
            <circle key={r} cx="100" cy="100" r={r} stroke="white" strokeWidth={0.8 - i * 0.12} />
          ))}
        </svg>
      </motion.div>

      <div style={{ position: 'relative', maxWidth: '1180px', margin: '0 auto', padding: '96px 28px 0' }}>

        {/* ── CTA ── */}
        <div
          className="footer-cta"
          style={{
            opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.22,1,0.36,1)',
          }}
        >
          <div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#8a8a8a',
              border: '1px solid #2a2a2a', borderRadius: '999px', padding: '6px 16px', marginBottom: '26px',
            }}>
              <span className="contact-pulse" /> Open to new opportunities
            </div>
            <h2 style={{
              fontSize: 'clamp(40px, 7.5vw, 104px)', fontWeight: 800, lineHeight: 0.98,
              letterSpacing: '-0.05em', margin: 0,
            }}>
              Have an idea?<br />
              <span style={{ color: 'transparent', WebkitTextStroke: '1.5px rgba(255,255,255,0.85)' }}>
                Let&apos;s make it real.
              </span>
            </h2>
          </div>
          <MagneticButton onClick={() => go('contact')}>
            <span style={{ fontSize: '26px', lineHeight: 1 }}>↗</span>
            Let&apos;s talk
          </MagneticButton>
        </div>

        <div style={{ height: '1px', background: '#1f1f1f', margin: '72px 0 56px' }} />

        {/* ── Columns ── */}
        <div className="footer-cols">
          <div style={{ maxWidth: '340px' }}>
            <div style={{ fontSize: '22px', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '12px' }}>
              Akash M<span style={{ color: '#4a4a4a' }}>.</span>
            </div>
            <p style={{ fontSize: '14px', lineHeight: 1.75, color: '#8a8a8a', margin: '0 0 22px' }}>
              Full-stack developer crafting fast React interfaces and FastAPI backends — designed, built and shipped to real users.
            </p>
            <a href={`mailto:${EMAIL}`} className="footer-email" style={{
              fontSize: '15px', fontWeight: 600, color: '#ffffff', textDecoration: 'none',
              borderBottom: '1.5px solid #3a3a3a', paddingBottom: '3px', wordBreak: 'break-all',
            }}>
              {EMAIL}
            </a>
          </div>

          <Column title="Navigate">
            <div className="footer-nav-grid">
              {nav.map(n => (
                <FooterLink key={n.id} onClick={() => go(n.id)}>{n.label}</FooterLink>
              ))}
            </div>
          </Column>

          <Column title="Connect">
            {socials.map(({ label, href, Icon }) => (
              <FooterLink
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              >
                <Icon size={15} /> {label} <span className="footer-link-arrow">↗</span>
              </FooterLink>
            ))}
          </Column>

          <Column title="Location">
            <span style={{ fontSize: '15px', color: '#d1d5db', lineHeight: 1.6 }}>
              Nagercoil,<br />Tamil Nadu, India
            </span>
            <span style={{ fontSize: '13px', color: '#5a5a5a' }}>Working remotely worldwide</span>
          </Column>
        </div>
      </div>

      {/* ── Giant wordmark ── */}
      <motion.div
        ref={nameRef}
        aria-hidden="true"
        style={{ y: nameY, position: 'relative', marginTop: '64px', overflow: 'hidden', userSelect: 'none' }}
      >
        <div style={{
          display: 'flex', justifyContent: 'center', fontSize: '27vw', fontWeight: 800,
          letterSpacing: '-0.07em', lineHeight: 0.78, paddingTop: '0.04em',
        }}>
          {NAME.split('').map((ch, i) => (
            <span key={i} style={{ display: 'inline-block', overflow: 'hidden' }}>
              <motion.span
                initial={{ y: '100%' }}
                animate={{ y: nameInView ? '0%' : '100%' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 }}
                style={{
                  display: 'inline-block',
                  background: 'linear-gradient(180deg, #ffffff 0%, #ffffff 35%, #2a2a2a 100%)',
                  WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
                }}
              >
                {ch}
              </motion.span>
            </span>
          ))}
        </div>
      </motion.div>

      {/* ── Bottom bar ── */}
      <div style={{ position: 'relative', borderTop: '1px solid #1f1f1f', background: '#0a0a0a' }}>
        <div className="footer-bottom" style={{ maxWidth: '1180px', margin: '0 auto', padding: '22px 28px' }}>
          <span style={{ fontSize: '13px', color: '#5a5a5a' }}>© {year} Akash M. All rights reserved.</span>
          <span style={{ fontSize: '13px', color: '#5a5a5a', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            Made with <Heart size={12} fill="#ef4444" color="#ef4444" /> in Tamil Nadu
          </span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="footer-top"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'transparent',
              border: '1px solid #2a2a2a', color: '#d1d5db', borderRadius: '999px', padding: '8px 16px',
              fontSize: '13px', fontWeight: 600, fontFamily: FONT, cursor: 'pointer',
            }}
          >
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
