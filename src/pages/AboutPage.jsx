import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, MotionConfig } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, BookOpen, Award, MapPin, Languages, Clock, Briefcase } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useSectionNav } from '../lib/useSectionNav';
import { useSeo } from '../lib/useSeo';

// Same placeholder as the hero — swap for your real photo later
const PHOTO = '/hero-placeholder.svg';

const FONT = '"Plus Jakarta Sans", sans-serif';
const EASE = [0.22, 1, 0.36, 1];

const facts = [
  { Icon: MapPin,    label: 'Based in',     value: 'Nagercoil, Tamil Nadu' },
  { Icon: Briefcase, label: 'Experience',   value: '1+ year professional' },
  { Icon: Languages, label: 'Languages',    value: 'English · Tamil' },
  { Icon: Clock,     label: 'Availability', value: 'Immediate' },
];

const story = [
  {
    title: 'Who I Am',
    text: 'A passionate Software Developer from Nagercoil, Tamil Nadu with 1+ year of professional experience crafting responsive, performant web applications.',
    dark: true,
  },
  {
    title: 'What I Do',
    text: 'Specialized in the React.js ecosystem — building reusable components, integrating RESTful APIs, and expanding into backend with FastAPI & PostgreSQL.',
  },
  {
    title: 'My Edge',
    text: 'Performance first — code splitting, lazy loading and lean state management. Delivered 40% faster page interactions and a 35% smaller bundle.',
  },
  {
    title: 'Beyond Code',
    text: 'Interested in frontend architecture, UI/UX design, open-source contribution and technical blogging. Fluent in English and Tamil.',
    dark: true,
  },
];

/* Newest first */
const qualifications = [
  {
    kind: 'Certification',
    Icon: Award,
    title: 'Python Full Stack Development',
    org: 'Pyspider Software Training Institute',
    location: 'Bangalore',
    period: 'Jul 2023 – Mar 2024',
    points: [
      'Frontend: React.js, JavaScript, HTML5, CSS3, Tailwind CSS',
      'Backend: Python, FastAPI, SQL, PostgreSQL',
      'RESTful API integration & database management',
      'Multiple end-to-end full-stack projects',
    ],
  },
  {
    kind: 'Postgraduate',
    Icon: GraduationCap,
    title: 'Master of Science in Computer Science',
    org: 'Rathinam College of Arts and Science',
    location: 'Coimbatore, India',
    period: 'Jun 2021 – May 2023',
    score: 81,
  },
  {
    kind: 'Undergraduate',
    Icon: BookOpen,
    title: 'Bachelor of Science in Computer Science',
    org: 'Bishop Heber College',
    location: 'Tiruchirappalli, India',
    period: 'Jun 2018 – Apr 2021',
    score: 69,
  },
];

const values = [
  'Clean, maintainable code', 'Performance optimization', 'User-centric design',
  'Open source contribution', 'Reusable components', 'Shipping to real users',
];

function Badge({ children, dark }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', border: `1px solid ${dark ? '#3a3a3a' : '#d1d5db'}`,
      borderRadius: '999px', padding: '5px 16px', fontSize: '13px', fontWeight: 500,
      color: dark ? '#d1d5db' : '#374151', fontFamily: FONT,
    }}>
      {children}
    </span>
  );
}

function Rings({ size = 420, color = 'white' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none" style={{ display: 'block' }}>
      {[34, 56, 76, 96].map((r, i) => (
        <circle key={r} cx="100" cy="100" r={r} stroke={color} strokeWidth={0.9 - i * 0.15} />
      ))}
    </svg>
  );
}

function Reveal({ children, delay = 0, y = 24, style }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0, transform: inView ? 'none' : `translateY(${y}px)`,
      transition: `opacity 0.7s ease ${delay}s, transform 0.8s cubic-bezier(0.22,1,0.36,1) ${delay}s`, ...style,
    }}>
      {children}
    </div>
  );
}

/* Score ring that fills when visible */
function ScoreRing({ score }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 });
  const r = 30;
  const c = 2 * Math.PI * r;
  return (
    <div ref={ref} style={{ position: 'relative', width: 76, height: 76, flexShrink: 0 }}>
      <svg width="76" height="76" viewBox="0 0 76 76" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="38" cy="38" r={r} fill="none" stroke="#f0f0f0" strokeWidth="4" />
        <circle cx="38" cy="38" r={r} fill="none" stroke="#0f172a" strokeWidth="4" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={inView ? c * (1 - score / 100) : c}
          style={{ transition: 'stroke-dashoffset 1.4s cubic-bezier(0.22,1,0.36,1) 0.2s' }} />
      </svg>
      <span style={{
        position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        fontFamily: FONT, lineHeight: 1,
      }}>
        <span style={{ fontSize: '17px', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.03em' }}>{score}%</span>
        <span style={{ fontSize: '9px', color: '#9ca3af', marginTop: '3px', fontWeight: 600 }}>SCORE</span>
      </span>
    </div>
  );
}

function QualificationCard({ q, i }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.25 });
  const featured = !q.score;
  const { Icon } = q;
  return (
    <div ref={ref} className="about-q-row">
      {/* Timeline node */}
      <div className="about-q-node" style={{
        transform: inView ? 'scale(1)' : 'scale(0)', transition: 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1) 0.1s',
        background: featured ? '#0f172a' : '#ffffff', color: featured ? '#ffffff' : '#0f172a',
      }}>
        <Icon size={18} />
      </div>

      <div style={{
        flex: 1, position: 'relative', overflow: 'hidden', borderRadius: '20px', padding: '26px 26px 24px',
        background: featured ? '#141414' : '#ffffff', border: `1px solid ${featured ? '#2a2a2a' : '#e5e7eb'}`,
        boxShadow: featured ? '0 24px 60px rgba(0,0,0,0.22)' : '0 4px 20px rgba(15,23,42,0.05)',
        opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateX(30px)',
        transition: `opacity 0.6s ease ${0.15 + i * 0.05}s, transform 0.8s cubic-bezier(0.22,1,0.36,1) ${0.15 + i * 0.05}s`,
        fontFamily: FONT,
      }}>
        {featured && (
          <div aria-hidden="true" style={{ position: 'absolute', right: '-120px', top: '-120px', opacity: 0.14, pointerEvents: 'none' }}>
            <Rings size={340} />
          </div>
        )}
        <div style={{ position: 'relative', display: 'flex', gap: '20px', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div style={{ minWidth: 0 }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '12px' }}>
              <span style={{
                fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
                padding: '4px 10px', borderRadius: '999px',
                background: featured ? 'rgba(255,255,255,0.08)' : '#f3f4f6', color: featured ? '#d1d5db' : '#374151',
              }}>
                {q.kind}
              </span>
              <span style={{ fontSize: '12px', color: featured ? '#8a8a8a' : '#9ca3af' }}>{q.period}</span>
            </div>
            <h3 style={{
              margin: '0 0 6px', fontSize: 'clamp(18px, 2.2vw, 22px)', fontWeight: 800, letterSpacing: '-0.02em',
              lineHeight: 1.25, color: featured ? '#ffffff' : '#0f172a',
            }}>
              {q.title}
            </h3>
            <div style={{ fontSize: '14px', color: featured ? '#a3a3a3' : '#6b7280' }}>
              {q.org} · {q.location}
            </div>
          </div>
          {q.score && <ScoreRing score={q.score} />}
        </div>

        {q.points && (
          <ul style={{
            position: 'relative', listStyle: 'none', padding: 0, margin: '20px 0 0',
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '8px 20px',
          }}>
            {q.points.map(p => (
              <li key={p} style={{ display: 'flex', gap: '8px', fontSize: '13px', lineHeight: 1.55, color: '#c9c9c9' }}>
                <span style={{ color: '#ffffff', fontWeight: 700 }}>→</span>{p}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function AboutPage({ ready = true }) {
  useSeo('/about');
  const go = useSectionNav();
  const { hash } = useLocation();
  const timelineRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  // Arriving via /about#qualifications — scroll there once laid out
  useEffect(() => {
    if (!hash) return;
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 150);
    return () => clearTimeout(t);
  }, [hash]);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);
  const show = ready && mounted;

  // Timeline line draws as you scroll through it
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 75%', 'end 60%'] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  // Hero photo drifts on scroll
  const { scrollY } = useScroll();
  const photoY = useTransform(scrollY, [0, 600], [0, 80]);
  const photoR = useTransform(scrollY, [0, 600], [0, -4]);

  return (
    <MotionConfig reducedMotion="user">
      <main style={{ fontFamily: FONT, background: '#ffffff' }}>

        {/* ── 1. Intro ── */}
        <section style={{ position: 'relative', overflow: 'hidden', padding: '130px 28px 80px' }}>
          <div aria-hidden="true" className="hero-grid" style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            maskImage: 'radial-gradient(ellipse at 75% 30%, #000 10%, transparent 60%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 75% 30%, #000 10%, transparent 60%)',
          }} />
          <div className="about-intro">
            <div style={{ position: 'relative', zIndex: 1 }}>
              <motion.div initial={{ opacity: 0, y: 10 }} animate={show ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: EASE }}
                style={{ marginBottom: '24px' }}>
                {/* The page's real <h1>: name, role and location */}
                <h1 className="hero2-h1" style={{ margin: 0 }}>
                  About Akash M <span aria-hidden="true">—</span> Full Stack Developer from Nagercoil, Tamil Nadu
                </h1>
              </motion.div>

              <p className="about-title">
                {['The person', 'behind the', 'code.'].map((line, i) => (
                  <span key={line} style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.06em' }}>
                    <motion.span
                      initial={{ y: '105%' }}
                      animate={{ y: show ? '0%' : '105%' }}
                      transition={{ duration: 1, ease: EASE, delay: 0.1 + i * 0.12 }}
                      style={{
                        display: 'block',
                        ...(i === 2 ? { color: 'transparent', WebkitTextStroke: '2px #0f172a' } : {}),
                      }}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </p>

              {/* visible from the first frame (largest element on the page → counts for Google's LCP); only slides */}
              <motion.p
                initial={{ y: 16 }} animate={show ? { y: 0 } : {}}
                transition={{ duration: 0.7, ease: EASE, delay: 0.55 }}
                style={{ fontSize: '17px', lineHeight: 1.75, color: '#6b7280', margin: '28px 0 0', maxWidth: '520px' }}
              >
                I&apos;m <span style={{ color: '#0f172a', fontWeight: 700 }}>Akash M</span>, a Software Developer who loves
                turning ideas into fast, thoughtful web products. I work across the stack — React on the front,
                FastAPI and PostgreSQL behind it — and I care most about the details people actually feel.
              </motion.p>
            </div>

            <motion.div style={{ y: photoY, rotate: photoR, position: 'relative', justifySelf: 'center' }}>
              <motion.div
                initial={{ clipPath: 'inset(100% 0% 0% 0% round 999px 999px 28px 28px)' }}
                animate={{ clipPath: show ? 'inset(0% 0% 0% 0% round 999px 999px 28px 28px)' : 'inset(100% 0% 0% 0% round 999px 999px 28px 28px)' }}
                transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
                className="about-arch"
              >
                <img src={PHOTO} alt="Akash M, full stack developer from Nagercoil, Tamil Nadu" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </motion.div>
              <motion.div
                initial={{ scale: 0, rotate: -20 }} animate={show ? { scale: 1, rotate: -8 } : {}}
                transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 1 }}
                style={{
                  position: 'absolute', left: '-28px', bottom: '36px', background: '#0f172a', color: '#ffffff',
                  borderRadius: '16px', padding: '12px 16px', boxShadow: '0 20px 40px rgba(15,23,42,0.3)',
                }}
              >
                <div style={{ fontSize: '26px', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1 }}>MSc</div>
                <div style={{ fontSize: '11px', color: '#a3a3a3', marginTop: '4px' }}>Computer Science</div>
              </motion.div>
            </motion.div>
          </div>

          {/* Quick facts */}
          <div className="about-facts">
            {facts.map(({ Icon, label, value }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }} animate={show ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, ease: EASE, delay: 0.75 + i * 0.08 }}
                style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '18px 20px', borderRadius: '16px', border: '1px solid #e5e7eb', background: '#ffffff' }}
              >
                <span style={{
                  width: 38, height: 38, borderRadius: '12px', background: '#f3f4f6', color: '#0f172a', flexShrink: 0,
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon size={16} />
                </span>
                <span>
                  <span style={{ display: 'block', fontSize: '11px', color: '#9ca3af', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{label}</span>
                  <span style={{ display: 'block', fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>{value}</span>
                </span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── 2. Story bento ── */}
        <section style={{ padding: '40px 28px 100px' }}>
          <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
            <Reveal>
              <h2 className="about-h2">A little more <span style={{ color: '#9ca3af' }}>about how I work.</span></h2>
            </Reveal>
            <div className="about-story">
              {story.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.08} style={{ height: '100%' }}>
                  <div className="about-story-card" style={{
                    position: 'relative', overflow: 'hidden', height: '100%', borderRadius: '20px', padding: '28px 26px',
                    background: s.dark ? '#141414' : '#f9fafb', border: `1px solid ${s.dark ? '#2a2a2a' : '#e5e7eb'}`,
                    color: s.dark ? '#ffffff' : '#0f172a', minHeight: '220px',
                  }}>
                    {s.dark && (
                      <div aria-hidden="true" style={{ position: 'absolute', right: '-90px', bottom: '-90px', opacity: 0.14, pointerEvents: 'none' }}>
                        <Rings size={260} />
                      </div>
                    )}
                    <div style={{ position: 'relative' }}>
                      <div style={{ fontSize: '13px', fontWeight: 700, color: s.dark ? '#5a5a5a' : '#d1d5db', marginBottom: '28px' }}>
                        {String(i + 1).padStart(2, '0')}
                      </div>
                      <h3 style={{ margin: '0 0 10px', fontSize: '22px', fontWeight: 800, letterSpacing: '-0.02em' }}>{s.title}</h3>
                      <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.75, color: s.dark ? '#a3a3a3' : '#6b7280' }}>{s.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── 3. Qualifications timeline ── */}
        <section id="qualifications" style={{ padding: '100px 28px', background: '#f9fafb', borderRadius: '40px 40px 0 0' }}>
          <div className="about-q-wrap">
            <div className="about-q-head">
              <Reveal><Badge>Qualifications</Badge></Reveal>
              <Reveal delay={0.08}>
                <h2 className="about-h2" style={{ marginTop: '20px' }}>Education &amp; <br />certifications</h2>
              </Reveal>
              <Reveal delay={0.16}>
                <p style={{ fontSize: '15px', lineHeight: 1.75, color: '#6b7280', margin: '0 0 28px' }}>
                  A Computer Science foundation from two degrees, sharpened by an intensive full-stack program —
                  the base everything else is built on.
                </p>
              </Reveal>
              <Reveal delay={0.24}>
                <div style={{ display: 'flex', gap: '28px' }}>
                  {[{ v: '2', l: 'Degrees' }, { v: '1', l: 'Certification' }, { v: '6', l: 'Years of study' }].map(s => (
                    <div key={s.l}>
                      <div style={{ fontSize: '34px', fontWeight: 800, letterSpacing: '-0.04em', color: '#0f172a', lineHeight: 1 }}>{s.v}</div>
                      <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '6px' }}>{s.l}</div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <div ref={timelineRef} style={{ position: 'relative' }}>
              {/* Track + drawn line */}
              <div aria-hidden="true" className="about-q-track" />
              <motion.div aria-hidden="true" className="about-q-line" style={{ scaleY: lineScale }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
                {qualifications.map((q, i) => <QualificationCard key={q.title} q={q} i={i} />)}
              </div>
            </div>
          </div>
        </section>

        {/* ── 4. Values ── */}
        <section style={{ padding: '100px 28px', background: '#f9fafb' }}>
          <div style={{ maxWidth: '1180px', margin: '0 auto', textAlign: 'center' }}>
            <Reveal><Badge>What I care about</Badge></Reveal>
            <Reveal delay={0.08}>
              <h2 className="about-h2" style={{ margin: '20px auto 36px', maxWidth: '760px' }}>
                Principles I bring to every project
              </h2>
            </Reveal>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
              {values.map((v, i) => (
                <Reveal key={v} delay={i * 0.06} y={16}>
                  <span className="about-value" style={{
                    display: 'inline-block', padding: '14px 24px', borderRadius: '999px', fontSize: '16px', fontWeight: 700,
                    letterSpacing: '-0.01em', background: i % 3 === 1 ? '#141414' : '#ffffff', color: i % 3 === 1 ? '#ffffff' : '#0f172a',
                    border: `1px solid ${i % 3 === 1 ? '#141414' : '#e5e7eb'}`,
                  }}>
                    {v}
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── 5. CTA ── */}
        <section style={{ padding: '0 28px 100px', background: '#f9fafb' }}>
          <Reveal>
            <div data-nav-theme="dark" style={{
              position: 'relative', overflow: 'hidden', maxWidth: '1180px', margin: '0 auto', background: '#141414',
              borderRadius: '32px', padding: 'clamp(40px, 6vw, 72px)', color: '#ffffff',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '32px', flexWrap: 'wrap',
            }}>
              <div aria-hidden="true" style={{ position: 'absolute', right: '-160px', top: '-160px', opacity: 0.12, pointerEvents: 'none' }}>
                <Rings size={520} />
              </div>
              <div style={{ position: 'relative' }}>
                <h2 style={{ margin: '0 0 10px', fontSize: 'clamp(30px, 4.5vw, 54px)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.05 }}>
                  Like what you see?
                </h2>
                <p style={{ margin: 0, fontSize: '15px', color: '#a3a3a3' }}>See the work, or let&apos;s talk about what you&apos;re building.</p>
              </div>
              <div style={{ position: 'relative', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button onClick={() => go('projects')} className="hero-cta" style={{
                  display: 'inline-flex', alignItems: 'center', gap: '14px', background: '#ffffff', color: '#0f172a',
                  border: 'none', borderRadius: '999px', padding: '6px 6px 6px 22px', fontSize: '15px', fontWeight: 700,
                  fontFamily: FONT, cursor: 'pointer',
                }}>
                  View my work
                  <span className="hero-cta-icon" style={{
                    width: 40, height: 40, borderRadius: '50%', background: '#0f172a', color: '#ffffff',
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  }}>↗</span>
                </button>
                <button onClick={() => go('contact')} style={{
                  background: 'transparent', color: '#ffffff', border: '1px solid #3a3a3a', borderRadius: '999px',
                  padding: '14px 24px', fontSize: '15px', fontWeight: 600, fontFamily: FONT, cursor: 'pointer',
                }}>
                  Get in touch
                </button>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
    </MotionConfig>
  );
}
