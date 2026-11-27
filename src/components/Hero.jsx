import { useEffect, useRef, useState } from 'react';
import {
  motion, AnimatePresence, MotionConfig,
  useMotionValue, useSpring, useTransform, useScroll,
} from 'framer-motion';
import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import ArchPortrait from './ArchPortrait';


const FONT = '"Plus Jakarta Sans", sans-serif';
const EASE = [0.22, 1, 0.36, 1];

const roles = ['Software Developer', 'React.js Developer', 'Full-Stack Builder'];

const stats = [
  { value: '1+',  label: 'Year experience' },
  { value: '5+',  label: 'Projects shipped' },
  { value: '98%', label: 'Client approval' },
];

const marquee = ['Frontend Development', 'API Development', 'Full-Stack Web Apps', 'Database Design'];

const socials = [
  { label: 'GitHub',   href: 'https://github.com/akashmurugaan',              Icon: GithubIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/akashmurugan-dev/', Icon: LinkedinIcon },
  { label: 'Email',    href: 'mailto:www.akashmurugan@gmail.com',             Icon: Mail },
];

const go = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

/* A headline line that slides up from behind a mask */
function Line({ children, delay, ready, y }) {
  return (
    <motion.span style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.06em', y }}>
      <motion.span
        initial={{ y: '105%' }}
        animate={{ y: ready ? '0%' : '105%' }}
        transition={{ duration: 1, ease: EASE, delay }}
        style={{ display: 'block' }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

function RoleSwap({ ready }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!ready) return;
    const id = setInterval(() => setI(n => (n + 1) % roles.length), 2600);
    return () => clearInterval(id);
  }, [ready]);
  return (
    <span style={{ display: 'inline-flex', overflow: 'hidden', verticalAlign: 'bottom', height: '1.5em' }}>
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[i]}
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.45, ease: EASE }}
          style={{ display: 'inline-block', color: '#0f172a', fontWeight: 700 }}
        >
          {roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero({ ready = true }) {
  const sectionRef = useRef(null);

  /* Mouse parallax */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 70, damping: 18 });
  const sy = useSpring(my, { stiffness: 70, damping: 18 });
  const tiltX  = useTransform(sy, v => v * -10);
  const tiltY  = useTransform(sx, v => v * 10);
  const ringsX = useTransform(sx, v => v * -30);
  const ringsY = useTransform(sy, v => v * -30);

  const onMove = e => {
    const r = sectionRef.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  /* Scroll: headline lines drift at different speeds, portrait shrinks and turns */
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });
  const l1 = useTransform(p, [0, 1], [0, -60]);
  const l2 = useTransform(p, [0, 1], [0, -120]);
  const l3 = useTransform(p, [0, 1], [0, -180]);
  const photoScale  = useTransform(p, [0, 1], [1, 0.86]);
  const photoRotate = useTransform(p, [0, 1], [0, -6]);
  const marqueeX    = useTransform(p, [0, 1], ['0%', '-12%']);

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="home"
        ref={sectionRef}
        onMouseMove={onMove}
        onMouseLeave={() => { mx.set(0); my.set(0); }}
        style={{
          position: 'relative', overflow: 'hidden', minHeight: '100vh', background: '#ffffff',
          paddingTop: '96px', fontFamily: FONT, display: 'flex', flexDirection: 'column',
        }}
      >
        <div aria-hidden="true" className="hero-grid" style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          maskImage: 'radial-gradient(ellipse at 70% 40%, #000 10%, transparent 65%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 70% 40%, #000 10%, transparent 65%)',
        }} />

        <div className="hero2-grid">
          {/* ── LEFT ── */}
          <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column' }}>
            {/* The page's real <h1> — name, role and location, for search engines and screen readers */}
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
              className="hero2-h1"
            >
              Akash M <span aria-hidden="true">—</span> Full Stack &amp; React Developer in Nagercoil, Tamil Nadu
            </motion.h1>

            <p className="hero2-title">
              <Line ready={ready} delay={0.2} y={l1}>I build</Line>
              <Line ready={ready} delay={0.32} y={l2}>
                <span style={{ color: 'transparent', WebkitTextStroke: '2px #0f172a' }}>digital</span> products
              </Line>
              <Line ready={ready} delay={0.44} y={l3}>
                people love<span style={{ color: '#9ca3af' }}>.</span>
              </Line>
            </p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.75 }}
            >
              <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#6b7280', margin: '26px 0 30px', maxWidth: '480px' }}>
                Hi, I&apos;m <span style={{ color: '#0f172a', fontWeight: 700 }}>Akash M</span> — a{' '}
                <RoleSwap ready={ready} /><br />
                crafting fast React interfaces and FastAPI backends from Nagercoil, Tamil Nadu — for clients in Chennai, across India and remotely.
              </p>

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                <button onClick={() => go('projects')} className="hero-cta" style={{
                  display: 'inline-flex', alignItems: 'center', gap: '14px', background: '#0f172a', color: '#ffffff',
                  border: 'none', borderRadius: '999px', padding: '6px 6px 6px 24px', fontSize: '15px', fontWeight: 600,
                  fontFamily: FONT, cursor: 'pointer',
                }}>
                  View my work
                  <span className="hero-cta-icon" style={{
                    width: 42, height: 42, borderRadius: '50%', background: '#ffffff', color: '#0f172a',
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px',
                  }}>↗</span>
                </button>
                <button onClick={() => go('contact')} className="hero-ghost" style={{
                  background: '#ffffff', color: '#0f172a', border: '1px solid #d1d5db', borderRadius: '999px',
                  padding: '14px 24px', fontSize: '15px', fontWeight: 600, fontFamily: FONT, cursor: 'pointer',
                }}>
                  Hire me
                </button>
                <div style={{ display: 'flex', gap: '6px', marginLeft: '6px' }}>
                  {socials.map(({ label, href, Icon }) => (
                    <a key={label} href={href} aria-label={label} className="hero-social"
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      style={{
                        width: 42, height: 42, borderRadius: '50%', border: '1px solid #e5e7eb', color: '#0f172a',
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: '#ffffff',
                      }}>
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Stats */}
            <div className="hero2-stats">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.95 + i * 0.1 }}
                  style={{ paddingRight: '28px', borderRight: i < stats.length - 1 ? '1px solid #e5e7eb' : 'none' }}
                >
                  <div style={{ fontSize: 'clamp(28px, 3vw, 40px)', fontWeight: 800, letterSpacing: '-0.04em', color: '#0f172a', lineHeight: 1 }}>
                    {s.value}
                  </div>
                  <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '6px' }}>{s.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: arch portrait ── */}
          <div className="hero2-visual">
            {/* Rings behind the arch */}
            <motion.div aria-hidden="true" style={{
              position: 'absolute', left: '50%', top: '46%', width: 0, height: 0, x: ringsX, y: ringsY, pointerEvents: 'none',
            }}>
              {[1, 1.35, 1.72, 2.1].map((m, i) => (
                <motion.span
                  key={m}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={ready ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                  transition={{ duration: 1.4, ease: EASE, delay: 0.3 + i * 0.1 }}
                  style={{
                    position: 'absolute', borderRadius: '50%',
                    width: `calc(var(--arch) * ${m})`, height: `calc(var(--arch) * ${m})`,
                    left: `calc(var(--arch) * ${-m / 2})`, top: `calc(var(--arch) * ${-m / 2})`,
                    border: `1px solid rgba(15,23,42,${0.14 - i * 0.025})`,
                  }}
                />
              ))}
              <span className="hero2-sonar" />
            </motion.div>

            {/* Arch card */}
            <motion.div style={{
              position: 'relative', zIndex: 2, rotateX: tiltX, rotateY: tiltY, scale: photoScale, rotate: photoRotate,
              transformPerspective: 900,
            }}>
              {/* Arch + cut-out portrait + skill-logo halo (shared with the About page) */}
              <ArchPortrait ready={ready} priority alt="Akash M, full stack and React developer in Nagercoil, Tamil Nadu" />

              {/* name plate */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{ duration: 0.7, ease: EASE, delay: 1.1 }}
                style={{ position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 3 }}
              >
                <div style={{
                  position: 'absolute', left: '16px', right: '16px', bottom: '16px', borderRadius: '20px',
                  background: 'rgba(20,20,20,0.72)', backdropFilter: 'blur(10px)', padding: '14px 16px',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: '#ffffff',
                }}>
                  <div>
                    <div style={{ fontSize: '16px', fontWeight: 800, letterSpacing: '-0.02em' }}>Akash M</div>
                    <div style={{ fontSize: '12px', color: '#a3a3a3' }}>Software Developer</div>
                  </div>
                  <span style={{
                    width: 36, height: 36, borderRadius: '50%', background: '#ffffff', color: '#141414',
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '15px',
                  }}>↗</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* ── Marquee band ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          style={{ marginTop: 'auto', borderTop: '1px solid #f0f0f0', padding: '22px 0', overflow: 'hidden' }}
        >
          <motion.div style={{ x: marqueeX }}>
            <div className="hero2-marquee" style={{ display: 'flex', width: 'max-content' }}>
              {[...marquee, ...marquee, ...marquee, ...marquee].map((t, i) => (
                <span key={i} style={{
                  display: 'inline-flex', alignItems: 'center', gap: '32px', paddingRight: '32px',
                  fontSize: 'clamp(22px, 2.6vw, 36px)', fontWeight: 800, letterSpacing: '-0.03em', whiteSpace: 'nowrap',
                  color: i % 2 ? '#0f172a' : 'transparent', WebkitTextStroke: i % 2 ? '0' : '1.2px #0f172a',
                }}>
                  {t}
                  <span style={{ color: '#d1d5db', WebkitTextStroke: '0', fontSize: '0.6em' }}>✦</span>
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
