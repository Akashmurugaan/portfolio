import { useState, useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';

const FONT = '"Plus Jakarta Sans", sans-serif';

const services = [
  {
    title: 'Frontend Development',
    desc:  'Building fast, responsive React.js interfaces with clean component architecture and smooth user experiences.',
  },
  {
    title: 'API Development',
    desc:  'Designing and building RESTful APIs with FastAPI and Python — secure, documented, and production-ready.',
    featured: true,
  },
  {
    title: 'Full-Stack Web Apps',
    desc:  'Complete end-to-end web applications from UI to database. Designed, built, and deployed to real users.',
    featured: true,
  },
  {
    title: 'Database Design',
    desc:  'PostgreSQL schema design, query optimization, and data modelling for scalable, maintainable backends.',
  },
];

/* SVG circle rings — visible in dark card background */
function CircleRings() {
  return (
    <svg
      style={{
        position:   'absolute',
        right:      '-20px',
        top:        '50%',
        transform:  'translateY(-50%)',
        width:      '200px',
        height:     '200px',
        pointerEvents: 'none',
        opacity:    0.18,
      }}
      viewBox="0 0 200 200"
      fill="none"
    >
      <circle cx="140" cy="100" r="50"  stroke="white" strokeWidth="1.2" />
      <circle cx="140" cy="100" r="80"  stroke="white" strokeWidth="1"   />
      <circle cx="140" cy="100" r="110" stroke="white" strokeWidth="0.8" />
      <circle cx="140" cy="100" r="140" stroke="white" strokeWidth="0.6" />
    </svg>
  );
}

const REDUCE_MOTION =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Before the split, every card sits on the grid's centre (stacked into one block).
   Each card moves half its own size + half the 14px gap toward the centre. */
function stackedTransform(i) {
  const col = i % 2;
  const row = Math.floor(i / 2);
  const x = col === 0 ? 'calc(50% + 7px)' : 'calc(-50% - 7px)';
  const y = row === 0 ? 'calc(50% + 7px)' : 'calc(-50% - 7px)';
  return `translate(${x}, ${y}) scale(0.92)`;
}

function ServiceCard({ svc, i, inView }) {
  const [hovered, setHovered] = useState(false);
  const [settled, setSettled] = useState(false);
  const dark = svc.featured || hovered;
  const split = inView || REDUCE_MOTION;

  // Once the split has played, hover moves use a quick transition instead of the delayed spring
  useEffect(() => {
    if (!inView) { setSettled(false); return; }
    const t = setTimeout(() => setSettled(true), 1500);
    return () => clearTimeout(t);
  }, [inView]);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position:       'relative',
        overflow:       'hidden',
        // Featured (dark) cards stay on top of the stack so the "one block" reads dark
        zIndex:         split ? 'auto' : (svc.featured ? 2 : 1),
        opacity:        inView ? 1 : 0,
        transform:      split
          ? (hovered ? 'translateY(-4px)' : 'translate(0, 0) scale(1)')
          : stackedTransform(i),
        // Fade in as one block, pause, then spring apart into four (overshoot easing)
        transition:     `opacity 0.35s ease,
                         transform ${settled ? '0.3s ease' : `0.9s cubic-bezier(0.34, 1.56, 0.64, 1) ${0.45 + i * 0.05}s`},
                         background 0.35s ease,
                         border-color 0.35s ease,
                         box-shadow 0.35s ease`,
        background:     dark ? '#141414' : '#ffffff',
        border:         `1px solid ${dark ? '#2a2a2a' : '#e5e7eb'}`,
        borderRadius:   '16px',
        padding:        '28px 26px 24px',
        display:        'flex',
        flexDirection:  'column',
        justifyContent: 'space-between',
        minHeight:      '220px',
        cursor:         'pointer',
        boxShadow:      dark
          ? '0 12px 40px rgba(0,0,0,0.25)'
          : '0 2px 8px rgba(0,0,0,0.04)',
      }}
    >
      {/* Circle rings only on dark card/state */}
      {dark && <CircleRings />}

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Top line */}
        <div style={{
          width:        '36px',
          height:       '1.5px',
          background:   dark ? 'rgba(255,255,255,0.2)' : '#d1d5db',
          marginBottom: '20px',
          borderRadius: '2px',
          transition:   'background 0.35s ease',
        }} />

        {/* Title */}
        <h3 style={{
          fontSize:      '18px',
          fontWeight:    700,
          color:         dark ? '#ffffff' : '#111827',
          marginBottom:  '10px',
          fontFamily:    FONT,
          letterSpacing: '-0.02em',
          lineHeight:    1.3,
          transition:    'color 0.35s ease',
        }}>
          {svc.title}
        </h3>

        {/* Description */}
        <p style={{
          fontSize:   '13px',
          color:      dark ? '#8a8a8a' : '#6b7280',
          lineHeight: 1.7,
          fontFamily: FONT,
          fontWeight: 400,
          transition: 'color 0.35s ease',
        }}>
          {svc.desc}
        </p>
      </div>

      {/* Arrow */}
      <div style={{
        position:   'relative',
        zIndex:     1,
        display:    'flex',
        justifyContent: 'flex-end',
        marginTop:  '20px',
        fontSize:   '18px',
        color:      dark ? '#ffffff' : '#9ca3af',
        transition: 'color 0.35s ease',
        lineHeight: 1,
        fontFamily: FONT,
      }}>
        {svc.featured ? '↗' : '→'}
      </div>
    </div>
  );
}

export default function Services() {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.08 });
  const sectionRef = useRef(null);
  const [stickyTop, setStickyTop] = useState(0);

  // If the section is taller than the screen, pin it once its bottom reaches the
  // bottom of the viewport (negative top), so all of it is seen before being covered.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const update = () => setStickyTop(Math.min(0, window.innerHeight - el.offsetHeight));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener('resize', update);
    return () => { ro.disconnect(); window.removeEventListener('resize', update); };
  }, []);

  const setRefs = node => { ref(node); sectionRef.current = node; };

  return (
    <section
      id="services"
      ref={setRefs}
      style={{
        background: '#f9fafb',
        padding:    '80px 24px',
        position:   'sticky',
        top:        `${stickyTop}px`,
        zIndex:     0,
      }}
    >
      <div style={{ maxWidth: '1020px', margin: '0 auto' }}>
        <div
          style={{
            display:     'flex',
            gap:         '60px',
            alignItems:  'flex-start',
          }}
          className="flex-col-mobile"
        >

          {/* ── LEFT ──────────────────────────────────── */}
          <div
            style={{
              width:      '300px',
              flexShrink: 0,
              opacity:    inView ? 1 : 0,
              transform:  inView ? 'none' : 'translateY(24px)',
              transition: 'all 0.6s ease',
            }}
          >
            {/* Badge */}
            <div style={{
              display:      'inline-flex',
              alignItems:   'center',
              border:       '1px solid #d1d5db',
              borderRadius: '999px',
              padding:      '5px 16px',
              fontSize:     '13px',
              color:        '#374151',
              fontFamily:   FONT,
              fontWeight:   500,
              marginBottom: '20px',
            }}>
              Services
            </div>

            {/* Heading */}
            <h2 style={{
              fontSize:      '36px',
              fontWeight:    800,
              color:         '#0f172a',
              lineHeight:    1.18,
              marginBottom:  '16px',
              fontFamily:    FONT,
              letterSpacing: '-0.03em',
            }}>
              A Comprehensive look at what we offer and how we deliver
            </h2>

            {/* Sub */}
            <p style={{
              fontSize:     '14px',
              color:        '#6b7280',
              lineHeight:   1.7,
              marginBottom: '32px',
              fontFamily:   FONT,
              fontWeight:   400,
            }}>
              A comprehensive look at our services and how we deliver them.
            </p>

            {/* CTA */}
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              style={{
                background:    '#0f172a',
                color:         '#ffffff',
                border:        'none',
                borderRadius:  '8px',
                padding:       '12px 24px',
                fontSize:      '14px',
                fontWeight:    600,
                cursor:        'pointer',
                fontFamily:    FONT,
                letterSpacing: '-0.01em',
                transition:    'background 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#1e293b'}
              onMouseLeave={e => e.currentTarget.style.background = '#0f172a'}
            >
              Hire Me
            </button>
          </div>

          {/* ── RIGHT: 2×2 grid ───────────────────────── */}
          <div style={{
            flex:                1,
            display:             'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap:                 '14px',
          }}>
            {services.map((svc, i) => (
              <ServiceCard key={i} svc={svc} i={i} inView={inView} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
