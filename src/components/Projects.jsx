import { useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Cpu, ShoppingCart, Building2 } from 'lucide-react';

const FONT = '"Plus Jakarta Sans", sans-serif';
const MONO = '"JetBrains Mono", "Fira Code", monospace';

const projects = [
  {
    file:   'healthcare-ai.jsx',
    Icon:   Cpu,
    title:  'AI-Powered Healthcare Assistant',
    type:   'Product Concept',
    badge:  'Innovation',
    description: 'Conceptualized an innovative healthcare platform using AI to analyze symptoms and recommend specialist doctors.',
    features: ['Symptom analysis engine', 'Nearby specialist recommendations', 'Appointment booking system', 'User-centric design approach'],
    stack: ['React.js', 'FastAPI', 'AI/ML', 'PostgreSQL'],
    lines: [
      'const HealthcareAI = () => {',
      '  const [symptoms, setSymptoms] = useState([]);',
      '  const diagnosis = useAI(symptoms);',
      '  return <DoctorRecommendation data={diagnosis} />;',
      '};',
    ],
  },
  {
    file:   'clicknshop.jsx',
    Icon:   ShoppingCart,
    title:  'ClickNShop — E-Commerce Platform',
    type:   'Full-Stack Web App',
    badge:  'Live Product',
    description: 'Full-stack e-commerce platform with product management, shopping cart and order processing, serving 500+ daily active users.',
    features: ['Product & cart management', 'Admin dashboard (50% faster ops)', 'Swagger API integration', '100% cross-browser compatibility'],
    stack: ['React.js', 'Tailwind CSS', 'Framer Motion', 'FastAPI', 'PostgreSQL'],
    lines: [
      'const ClickNShop = () => {',
      '  const { cart, products } = useStore();',
      '  // 500+ daily users • 15% MoM growth',
      '  return <ShoppingExperience />;',
      '};',
    ],
  },
  {
    file:   'erp-system.ts',
    Icon:   Building2,
    title:  'ERP Software System',
    type:   'Enterprise Solution',
    badge:  'Enterprise',
    description: 'Enterprise resource planning solution with inventory management, employee tracking and sales reporting modules.',
    features: ['Inventory management module', 'Employee tracking system', 'Sales reporting dashboard', '60% reduction in manual data entry'],
    stack: ['React.js', 'FastAPI', 'PostgreSQL', 'Tailwind CSS'],
    lines: [
      'interface ERPModule {',
      '  inventory: InventoryService;',
      '  employees: HRService;',
      '  // 60% less manual data entry',
      '}',
    ],
  },
];

const stats = [
  { value: '5+',   label: 'Projects delivered' },
  { value: '98%',  label: 'Client satisfaction' },
  { value: '100%', label: 'On-time delivery' },
];

/* Same concentric-ring motif used across the site */
function Rings({ color }) {
  return (
    <svg width="520" height="520" viewBox="0 0 200 200" fill="none" style={{ display: 'block' }}>
      <circle cx="100" cy="100" r="34" stroke={color} strokeWidth="0.9" />
      <circle cx="100" cy="100" r="56" stroke={color} strokeWidth="0.7" />
      <circle cx="100" cy="100" r="76" stroke={color} strokeWidth="0.55" />
      <circle cx="100" cy="100" r="96" stroke={color} strokeWidth="0.4" />
    </svg>
  );
}

/* Minimal browser window showing the project's code snippet */
function CodeWindow({ project, dark }) {
  const line = (l) => {
    if (l.includes('//')) return dark ? '#6b7280' : '#9ca3af';
    if (/^\s*(const|interface)/.test(l)) return dark ? '#ffffff' : '#111827';
    return dark ? '#a3a3a3' : '#4b5563';
  };
  return (
    <div style={{
      position: 'relative', zIndex: 1, width: '100%',
      background: dark ? 'rgba(255,255,255,0.04)' : '#ffffff',
      border: `1px solid ${dark ? '#2a2a2a' : '#e5e7eb'}`,
      borderRadius: '14px', overflow: 'hidden',
      boxShadow: dark ? '0 20px 50px rgba(0,0,0,0.35)' : '0 20px 50px rgba(15,23,42,0.08)',
      backdropFilter: 'blur(6px)',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: '6px', padding: '11px 14px',
        borderBottom: `1px solid ${dark ? '#2a2a2a' : '#f0f0f0'}`,
      }}>
        {[0, 1, 2].map(d => (
          <span key={d} style={{ width: 8, height: 8, borderRadius: '50%', background: dark ? '#3a3a3a' : '#e5e7eb' }} />
        ))}
        <span style={{
          marginLeft: '10px', fontSize: '11px', fontFamily: MONO, color: dark ? '#8a8a8a' : '#9ca3af',
          background: dark ? 'rgba(255,255,255,0.05)' : '#f3f4f6', padding: '3px 10px', borderRadius: '999px',
        }}>
          {project.file}
        </span>
      </div>
      <div style={{ padding: '16px 14px', overflowX: 'auto' }}>
        {project.lines.map((l, i) => (
          <div key={i} style={{ display: 'flex', gap: '14px', fontFamily: MONO, fontSize: '12px', lineHeight: '22px', whiteSpace: 'pre' }}>
            <span style={{ color: dark ? '#3f3f3f' : '#d1d5db', width: '12px', textAlign: 'right', flexShrink: 0 }}>{i + 1}</span>
            <span style={{ color: line(l) }}>{l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project, i, total, progress }) {
  const dark = i % 2 === 0;
  const { Icon } = project;

  // As later cards slide over this one, it shrinks and dims slightly
  const start = i / total;
  const targetScale = 1 - (total - 1 - i) * 0.05;
  const scale  = useTransform(progress, [start, 1], [1, targetScale]);
  const dim    = useTransform(progress, [start, 1], [0, (total - 1 - i) * 0.12]);

  const fg    = dark ? '#ffffff' : '#111827';
  const muted = dark ? '#8a8a8a' : '#6b7280';
  const line  = dark ? '#2a2a2a' : '#e5e7eb';

  return (
    <div className="project-sticky" style={{ position: 'sticky', top: `${88 + i * 22}px`, marginBottom: '28px' }}>
      <motion.article
        style={{
          scale, transformOrigin: 'top center',
          position: 'relative', overflow: 'hidden',
          background: dark ? '#141414' : '#f9fafb',
          border: `1px solid ${line}`,
          borderRadius: '24px',
          boxShadow: dark ? '0 24px 60px rgba(0,0,0,0.25)' : '0 24px 60px rgba(15,23,42,0.08)',
          fontFamily: FONT,
        }}
      >
        {/* Ghost index number */}
        <span aria-hidden="true" style={{
          position: 'absolute', right: '28px', top: '-26px', fontSize: '180px', fontWeight: 800,
          letterSpacing: '-0.06em', lineHeight: 1, color: 'transparent',
          WebkitTextStroke: `1px ${dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.07)'}`,
          pointerEvents: 'none', userSelect: 'none',
        }}>
          {String(i + 1).padStart(2, '0')}
        </span>

        <div className="project-grid">
          {/* ── Left: details ── */}
          <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '22px', flexWrap: 'wrap' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 34, height: 34,
                borderRadius: '10px', background: dark ? 'rgba(255,255,255,0.08)' : '#ffffff',
                border: `1px solid ${line}`, color: fg,
              }}>
                <Icon size={16} />
              </span>
              <span style={{
                fontSize: '12px', fontWeight: 600, color: fg, border: `1px solid ${dark ? '#3a3a3a' : '#d1d5db'}`,
                borderRadius: '999px', padding: '4px 12px',
              }}>
                {project.badge}
              </span>
              <span style={{ fontSize: '12px', color: muted }}>{project.type}</span>
            </div>

            <h3 style={{
              fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 800, letterSpacing: '-0.03em',
              lineHeight: 1.15, color: fg, margin: '0 0 12px',
            }}>
              {project.title}
            </h3>
            <p style={{ fontSize: '14px', lineHeight: 1.7, color: muted, margin: '0 0 22px', maxWidth: '440px' }}>
              {project.description}
            </p>

            <ul style={{
              listStyle: 'none', padding: 0, margin: '0 0 24px',
              display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 18px',
            }} className="project-features">
              {project.features.map(f => (
                <li key={f} style={{ display: 'flex', gap: '8px', fontSize: '13px', lineHeight: 1.5, color: dark ? '#c9c9c9' : '#374151' }}>
                  <span style={{ color: fg, fontWeight: 700 }}>→</span>{f}
                </li>
              ))}
            </ul>

            <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {project.stack.map(s => (
                  <span key={s} style={{
                    fontSize: '11px', fontWeight: 600, padding: '4px 11px', borderRadius: '999px',
                    background: dark ? 'rgba(255,255,255,0.06)' : '#ffffff', color: dark ? '#d1d5db' : '#374151',
                    border: `1px solid ${line}`,
                  }}>
                    {s}
                  </span>
                ))}
              </div>
              <span
                className="project-arrow"
                style={{
                  flexShrink: 0, width: 46, height: 46, borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px',
                  background: dark ? '#ffffff' : '#141414', color: dark ? '#141414' : '#ffffff',
                }}
              >
                ↗
              </span>
            </div>
          </div>

          {/* ── Right: visual ── */}
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '260px' }}>
            <div aria-hidden="true" style={{
              position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)',
              opacity: dark ? 0.14 : 0.5, pointerEvents: 'none',
            }}>
              <Rings color={dark ? '#ffffff' : '#d1d5db'} />
            </div>
            <CodeWindow project={project} dark={dark} />
          </div>
        </div>

        {/* Dims the card as the next one covers it */}
        <motion.div aria-hidden="true" style={{
          position: 'absolute', inset: 0, background: '#000', opacity: dim, pointerEvents: 'none', zIndex: 2,
        }} />
      </motion.article>
    </div>
  );
}

export default function Projects() {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.05 });
  const stackRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ['start start', 'end end'] });

  return (
    <section id="projects" ref={ref} style={{ background: '#ffffff', padding: '80px 24px 60px' }}>
      <div style={{ maxWidth: '1020px', margin: '0 auto' }}>

        {/* ── Header ── */}
        <div
          className="flex-col-mobile"
          style={{
            display: 'flex', gap: '48px', alignItems: 'flex-end', marginBottom: '48px',
            opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(20px)', transition: 'all 0.6s ease',
          }}
        >
          <div style={{ flex: '0 0 auto', maxWidth: '420px' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', border: '1px solid #d1d5db', borderRadius: '999px',
              padding: '5px 16px', fontSize: '13px', color: '#374151', fontFamily: FONT, fontWeight: 500, marginBottom: '20px',
            }}>
              Projects
            </div>
            <h2 style={{
              fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, color: '#0f172a', lineHeight: 1.15,
              fontFamily: FONT, letterSpacing: '-0.03em', margin: 0,
            }}>
              Selected Work, Built for Real Users
            </h2>
          </div>

          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '14px', color: '#6b7280', lineHeight: 1.75, fontFamily: FONT, margin: '0 0 22px' }}>
              From product concepts to platforms in production — each one built to solve a real-world problem.
            </p>
            <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
              {stats.map(s => (
                <div key={s.label} style={{ fontFamily: FONT }}>
                  <div style={{ fontSize: '30px', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.04em', lineHeight: 1 }}>
                    {s.value}
                  </div>
                  <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '6px' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Stacking cards ── */}
        <div ref={stackRef} style={{ position: 'relative' }}>
          {projects.map((p, i) => (
            <ProjectCard key={p.file} project={p} i={i} total={projects.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
