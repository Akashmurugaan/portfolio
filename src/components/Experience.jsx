import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import L7_LOGO from '../assets/l_7softtech_private_limited_logo.jpg';
import ParallaxRings from './ParallaxRings';

const FONT = '"Plus Jakarta Sans", sans-serif';


const jobs = [
  {
    company:  'Constient Global Solutions Pvt Ltd',
    location: 'Chennai, India',
    role:     'Jr. Software Engineer',
    period:   'Jan 2026 – Present',
    current:  true,
    tags:     ['React.js', 'FastAPI'],
    shortDesc:'Building performant UIs & FastAPI backends in an agile team.',
    desc:     'From building high-performance React.js UIs to engineering FastAPI backends, every sprint sharpened my instinct for clean, scalable code.',
    color:    'linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)',
    logo:     'https://www.constient.com/wp-content/uploads/2015/11/logo-light.png',
    emoji:    '⚡',
    points: [
      'Engineered responsive UI components in React.js → 30% faster task completion & 25% fewer support tickets',
      'Built RESTful APIs with FastAPI handling 200+ daily requests at 99.9% uptime',
      'Optimized state management via hooks & Context API → 40% fewer re-renders',
      'Delivered 8+ features ahead of schedule across 3 sprints in an agile team of 5+',
      'Code splitting & lazy loading → 35% reduction in initial bundle size',
    ],
  },
  {
    company:  'L-7 Softtech Private Limited',
    location: 'Chennai, India',
    role:     'Software Developer',
    period:   'Mar 2025 – Dec 2025',
    current:  false,
    tags:     ['React.js', 'E-Commerce'],
    shortDesc:'Built an e-commerce platform serving 500+ daily users.',
    desc:     'Built the ClickNShop platform with React.js, Tailwind CSS and Framer Motion — achieving 4.8/5 satisfaction and 15% MoM growth.',
    color:    'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
    logo:        L7_LOGO,
    logoOnLight: true,
    emoji:       '💻',
    points: [
      'Built ClickNShop e-commerce platform → 500+ daily users, 15% month-over-month growth',
      'Architected frontend with React.js, Tailwind CSS, Framer Motion → 4.8/5 satisfaction',
      'Integrated Swagger APIs, reducing API latency by 30% across React–Node.js bridge',
      'Admin Dashboard cut administrative task time by 50% for 3+ staff members',
      'Cross-browser compatible across Chrome, Firefox, Safari & mobile (100% feature parity)',
    ],
  },
  {
    company:  'Self-Employed',
    location: 'Remote',
    role:     'Freelance Frontend Developer',
    period:   'Sep 2024 – Jan 2025',
    current:  false,
    tags:     ['React.js', 'Freelance'],
    shortDesc:'Delivered 5+ custom web apps with 98% client approval.',
    desc:     'Managed full project lifecycles across e-commerce, healthcare & education — from requirements to deployment with 98% approval rate.',
    color:    'linear-gradient(135deg, #0d1117 0%, #21262d 100%)',
    emoji:    '🌐',
    points: [
      'Delivered 5+ custom web apps across e-commerce, healthcare & education sectors',
      '98% client approval rate using React.js + Tailwind CSS — modern, responsive UIs',
      'Managed end-to-end project lifecycle — requirements to deployment, $500–$3000/project',
      '100% on-time delivery securing 3 repeat clients and 2 referral projects',
    ],
  },
];

function Tag({ label }) {
  return (
    <span style={{
      background:   'rgba(255,255,255,0.06)',
      color:        '#d1d5db',
      border:       '1px solid #2a2a2a',
      borderRadius: '999px',
      padding:      '3px 12px',
      fontSize:     '11px',
      fontWeight:   600,
      fontFamily:   FONT,
      whiteSpace:   'nowrap',
    }}>
      {label}
    </span>
  );
}

function ExperienceRow({ job, index, isOpen, onToggle, inView }) {
  return (
    <div style={{
      opacity:      inView ? 1 : 0,
      transform:    inView ? 'none' : 'translateY(14px)',
      transition:   `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`,
      borderBottom: '1px solid #262626',
    }}>

      {/* ── Collapsed row (clickable) ── */}
      <div
        onClick={onToggle}
        style={{
          display:        'flex',
          alignItems:     'center',
          padding:        '20px 0',
          cursor:         'pointer',
          gap:            '16px',
        }}
      >
        {/* Company + date */}
        <div style={{ flex: '0 0 220px', minWidth: 0 }}>
          <div style={{
            fontSize:      '14px',
            fontWeight:    700,
            color:         '#ffffff',
            fontFamily:    FONT,
            letterSpacing: '-0.01em',
            marginBottom:  '4px',
          }}>
            {job.company}
          </div>
          <div style={{ fontSize: '12px', color: '#8a8a8a', fontFamily: FONT }}>
            {job.location}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '3px' }}>
            <span style={{ fontSize: '12px', color: '#8a8a8a', fontFamily: FONT }}>{job.period}</span>
            {job.current && (
              <span style={{
                background: 'rgba(34,197,94,0.15)', color: '#4ade80',
                borderRadius: '999px', padding: '1px 7px',
                fontSize: '10px', fontWeight: 600, fontFamily: FONT,
              }}>
                Present
              </span>
            )}
          </div>
        </div>

        {/* Short desc + role */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontSize:     '13px',
            color:        '#e5e7eb',
            fontFamily:   FONT,
            fontWeight:   500,
            marginBottom: '3px',
            overflow:     'hidden',
            textOverflow: 'ellipsis',
            whiteSpace:   'nowrap',
          }}>
            {job.shortDesc}
          </div>
          <div style={{ fontSize: '12px', color: '#8a8a8a', fontFamily: FONT }}>
            {job.role}
          </div>
        </div>

        {/* Tags + toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
          {job.tags.map(t => <Tag key={t} label={t} />)}
          <div style={{
            width:          '30px',
            height:         '30px',
            borderRadius:   '50%',
            background:     isOpen ? '#ffffff' : 'rgba(255,255,255,0.08)',
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'center',
            transition:     'background 0.25s, transform 0.25s',
            transform:      isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
            flexShrink:     0,
            marginLeft:     '4px',
          }}>
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M5 1v8M1 5h8" stroke={isOpen ? '#111' : '#e5e7eb'} strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
          </div>
        </div>
      </div>

      {/* ── Expanded panel ── */}
      <div style={{
        maxHeight:  isOpen ? '600px' : '0px',
        overflow:   'hidden',
        transition: 'max-height 0.5s cubic-bezier(0.4,0,0.2,1)',
      }}>
        <div style={{
          display:      'flex',
          gap:          '20px',
          background:   'rgba(255,255,255,0.04)',
          border:       '1px solid #2a2a2a',
          backdropFilter: 'blur(4px)',
          borderRadius: '16px',
          padding:      '22px',
          marginBottom: '20px',
          alignItems:   'flex-start',
        }}>

          {/* Visual */}
          <div style={{
            width:          '110px',
            height:         '110px',
            borderRadius:   '14px',
            background:     job.logoOnLight ? 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)' : job.color,
            flexShrink:     0,
            display:        'flex',
            flexDirection:  'column',
            alignItems:     'center',
            justifyContent: 'center',
            gap:            '8px',
            overflow:       'hidden',
            padding:        job.logo ? '12px' : '0',
            border:         job.logoOnLight ? '1px solid #e5e7eb' : 'none',
          }}>
            {job.logo ? (
              <>
                <img
                  src={job.logo}
                  alt={job.company}
                  style={{
                    width:     '100%',
                    maxHeight: '54px',
                    objectFit: 'contain',
                    filter:    job.logoOnLight ? 'none' : 'brightness(0) invert(1)',
                  }}
                />
                <span style={{
                  fontSize: '7.5px',
                  color:    job.logoOnLight ? '#64748b' : 'rgba(255,255,255,0.5)',
                  fontFamily: FONT, letterSpacing: '0.06em', fontWeight: 600,
                  textAlign: 'center',
                }}>
                  {job.period}
                </span>
              </>
            ) : (
              <>
                <span style={{ fontSize: '30px', lineHeight: 1 }}>{job.emoji}</span>
                <span style={{
                  fontSize: '8px', color: 'rgba(255,255,255,0.6)',
                  fontFamily: FONT, letterSpacing: '1px', fontWeight: 600,
                  textAlign: 'center', padding: '0 8px',
                }}>
                  {job.period}
                </span>
              </>
            )}
          </div>

          {/* Bullet points */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              fontSize: '11px', fontWeight: 700, color: '#8a8a8a',
              fontFamily: FONT, marginBottom: '10px',
              letterSpacing: '0.06em', textTransform: 'uppercase',
            }}>
              {job.role} · {job.company}
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {job.points.map((pt, i) => (
                <li key={i} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                  <span style={{ color: '#ffffff', fontWeight: 700, fontSize: '12px', marginTop: '2px', flexShrink: 0 }}>→</span>
                  <span style={{ fontSize: '13px', color: '#c9c9c9', lineHeight: 1.6, fontFamily: FONT }}>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Arrow */}
          <div style={{ flexShrink: 0 }}>
            <div style={{
              width: '44px', height: '44px', borderRadius: '50%',
              background: '#ffffff', display: 'flex', alignItems: 'center',
              justifyContent: 'center', color: '#111', fontSize: '18px', cursor: 'pointer',
            }}>
              →
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  const [openIndex, setOpenIndex] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.05 });

  const toggle = i => setOpenIndex(prev => (prev === i ? null : i));

  return (
    <section id="experience" ref={ref} data-nav-theme="dark" style={{ padding: '80px 24px', background: '#141414', position: 'relative', overflow: 'hidden',
      zIndex: 1, borderRadius: '32px 32px 0 0', boxShadow: '0 -24px 60px rgba(0,0,0,0.18)' }}>
      <ParallaxRings />
      <div style={{ maxWidth: '1020px', margin: '0 auto', position: 'relative', zIndex: 1 }}>

        {/* ── TOP: heading left | desc + CTA right ── */}
        <div
          style={{
            display:       'flex',
            gap:           '48px',
            marginBottom:  '48px',
            alignItems:    'flex-start',
            opacity:       inView ? 1 : 0,
            transform:     inView ? 'none' : 'translateY(20px)',
            transition:    'all 0.6s ease',
          }}
          className="flex-col-mobile"
        >
          {/* Left: badge + heading */}
          <div style={{ flex: '0 0 auto', maxWidth: '380px' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              fontSize: '12px', color: '#8a8a8a', fontFamily: FONT,
              fontWeight: 500, marginBottom: '14px',
            }}>
              <span style={{ color: '#ffffff', fontSize: '14px' }}>•</span> Experience
            </div>
            <h2 style={{
              fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800,
              color: '#ffffff', lineHeight: 1.15, fontFamily: FONT,
              letterSpacing: '-0.03em', margin: 0,
            }}>
              Explore My Career Journey
            </h2>
          </div>

          {/* Right: description + CTA */}
          <div style={{ flex: 1 }}>
            <p style={{
              fontSize: '14px', color: '#8a8a8a', lineHeight: 1.75,
              marginBottom: '20px', fontFamily: FONT, fontWeight: 400, margin: '0 0 20px 0',
            }}>
              Over the past year, I've had the opportunity to work on a wide range of web projects — collaborating with teams and clients to bring ideas to life through clean, performant code.
            </p>
            <a
              href="mailto:www.akashmurugan@gmail.com"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                fontSize: '14px', fontWeight: 600, color: '#ffffff',
                fontFamily: FONT, textDecoration: 'none',
                borderBottom: '1.5px solid #ffffff', paddingBottom: '2px',
              }}
            >
              Book A Call <span style={{ fontSize: '16px' }}>↗</span>
            </a>
          </div>
        </div>

        {/* ── BOTTOM: full-width accordion ── */}
        <div>
          {jobs.map((job, i) => (
            <ExperienceRow
              key={i}
              job={job}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
              inView={inView}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
