import { useEffect, useRef, useState } from 'react';
import {
  motion, AnimatePresence, MotionConfig,
  useMotionValue, useSpring, useTransform, useScroll, useAnimationFrame, useReducedMotion,
} from 'framer-motion';
import { Mail } from 'lucide-react';
import {
  SiReact, SiFastapi, SiPython, SiPostgresql, SiJavascript, SiTailwindcss, SiNodedotjs, SiAngular,
} from 'react-icons/si';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

/* Skill logos that orbit the head (official brand colours) */
const ORBIT = [
  { name: 'React',      Icon: SiReact,       color: '#61DAFB' },
  { name: 'FastAPI',    Icon: SiFastapi,     color: '#009688' },
  { name: 'Python',     Icon: SiPython,      color: '#FFD43B' },
  { name: 'PostgreSQL', Icon: SiPostgresql,  color: '#4169E1' },
  { name: 'JavaScript', Icon: SiJavascript,  color: '#F7DF1E' },
  { name: 'Tailwind',   Icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'Node.js',    Icon: SiNodedotjs,   color: '#5FA04E' },
  { name: 'Angular',    Icon: SiAngular,     color: '#DD0031' },
];
const ORBIT_SECONDS = 16;

/*
 * A tilted ring around the head (slanting up to the right). Each logo travels the
 * ellipse: on the far side it passes BEHIND the head (smaller, dimmer), on the near
 * side IN FRONT of it (larger). Driven per-frame with transforms only — no re-renders.
 */
function HeadOrbit({ ready }) {
  const ringRef  = useRef(null);
  const backRefs = useRef([]);
  const frontRefs = useRef([]);
  const reduce = useReducedMotion();

  useAnimationFrame(time => {
    const ring = ringRef.current;
    if (!ring) return;
    const rx = ring.offsetWidth / 2;
    const ry = ring.offsetHeight / 2;
    const t = reduce ? 0.12 : time / 1000 / ORBIT_SECONDS;
    ORBIT.forEach((_, i) => {
      const a = (t + i / ORBIT.length) * Math.PI * 2;
      const x = Math.cos(a) * rx;
      const y = Math.sin(a) * ry;
      const depth = Math.sin(a);                 // +1 nearest the viewer, -1 farthest
      const scale = 0.72 + 0.38 * ((depth + 1) / 2);
      const tf = `translate(${x}px, ${y}px) scale(${scale})`;
      const front = depth > 0;
      const b = backRefs.current[i];
      const f = frontRefs.current[i];
      if (b) { b.style.transform = tf; b.style.opacity = front ? 0 : 0.55 + 0.25 * (depth + 1); }
      if (f) { f.style.transform = tf; f.style.opacity = front ? 1 : 0; }
    });
  });

  const chip = (s, i, refs) => (
    <span key={s.name} ref={el => { refs.current[i] = el; }} className="hero-orbit-chip" title={s.name}>
      <span className="hero-orbit-chip-inner">
        <s.Icon size={14} color={s.color} aria-hidden="true" />
      </span>
    </span>
  );

  // Two sibling layers so the portrait can sit between them (back z:1, front z:4)
  const layer = (cls, z, arc, refs, ringR) => (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
      transition={{ duration: 1, ease: EASE, delay: 1.3 }}
      className={`hero-orbit ${cls}`}
      style={{ zIndex: z }}
    >
      <div ref={ringR} className="hero-orbit-ring">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d={arc} vectorEffect="non-scaling-stroke" />
        </svg>
        {ORBIT.map((s, i) => chip(s, i, refs))}
      </div>
    </motion.div>
  );

  return (
    <>
      {/* far half of the ring + far logos — behind the portrait */}
      {layer('hero-orbit-back', 1, 'M0,50 A50,50 0 0 1 100,50', backRefs, ringRef)}
      {/* near half of the ring + near logos — in front of the portrait */}
      {layer('hero-orbit-front', 4, 'M0,50 A50,50 0 0 0 100,50', frontRefs, null)}
    </>
  );
}

// Background-removed portrait (head to knee, transparent WebP in /public)
const PHOTO = '/akash-cutout.webp';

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
              {/* Dark arch backdrop — opens upward */}
              <motion.div
                initial={{ clipPath: 'inset(100% 0% 0% 0% round 999px 999px 32px 32px)' }}
                animate={{ clipPath: ready
                  ? 'inset(0% 0% 0% 0% round 999px 999px 32px 32px)'
                  : 'inset(100% 0% 0% 0% round 999px 999px 32px 32px)' }}
                transition={{ duration: 1.2, ease: EASE, delay: 0.25 }}
                className="hero2-arch"
              >
                <div aria-hidden="true" className="hero2-arch-glow" />
                <svg aria-hidden="true" viewBox="0 0 200 200" fill="none" className="hero2-arch-rings">
                  {[34, 56, 76, 96].map((r, i) => (
                    <circle key={r} cx="100" cy="100" r={r} stroke="white" strokeWidth={0.9 - i * 0.15} />
                  ))}
                </svg>
              </motion.div>

              {/* Cut-out portrait: inside the arch at the bottom, breaking out over its top */}
              <div className="hero2-person-clip">
                <motion.img
                  src={PHOTO}
                  alt="Akash M, full stack and React developer in Nagercoil, Tamil Nadu"
                  className="hero2-person"
                  style={{ x: '-50%' }}
                  // no opacity fade: the photo is the page's largest element, and Google only times it once visible
                  fetchpriority="high"
                  decoding="async"
                  initial={{ y: '18%' }}
                  animate={ready ? { y: '0%' } : { y: '18%' }}
                  transition={{ duration: 1.2, ease: EASE, delay: 0.75 }}
                />
              </div>

              {/* Skill logos orbiting the head on a tilted 3D ring */}
              <HeadOrbit ready={ready} />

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
