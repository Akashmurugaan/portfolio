import { useInView } from 'react-intersection-observer';

const FONT = '"Plus Jakarta Sans", sans-serif';

const stats = [
  { value: '< 30s', label: 'to book an appointment' },
  { value: '4.9★',  label: 'average doctor rating'  },
  { value: 'AI',    label: 'symptom-to-doctor match' },
];

const featureList = [
  { num: '01', title: 'AI Symptom Analysis',    desc: 'Describe symptoms to the chatbot — AI maps them to probable conditions instantly.' },
  { num: '02', title: 'Smart Doctor Match',      desc: 'Nearest specialists ranked by rating, experience & availability.' },
  { num: '03', title: 'One-Tap Slot Booking',    desc: 'Choose a time slot and confirm. Premium plan unlocks full AI care platform.' },
  { num: '04', title: 'Search Your Way',         desc: 'Browse by doctor name, specialty, or browse by hospital.' },
];

const stack = ['React.js', 'FastAPI', 'PostgreSQL', 'AI / NLP', 'Maps API'];

const ticker = ['AI-Powered', 'Doctor Discovery', 'React.js', 'FastAPI', 'Slot Booking', 'Hospital Search', 'Nearest Match', '2026 Concept'];

function PhoneUI() {
  return (
    <div style={{
      width: '220px', height: '450px',
      background: '#0a0a0c',
      borderRadius: '38px',
      border: '1.5px solid #1c1c22',
      overflow: 'hidden',
      position: 'relative',
      boxShadow: '0 48px 96px rgba(0,0,0,0.8), 0 0 0 1px #111118, inset 0 1px 0 rgba(255,255,255,0.04)',
    }}>
      {/* Notch bar */}
      <div style={{ height: '32px', background: '#070709', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 18px' }}>
        <span style={{ fontSize: '8px', color: '#3a3a4a', fontFamily: FONT, fontWeight: 600 }}>9:41</span>
        <div style={{ width: '56px', height: '14px', background: '#111116', borderRadius: '999px', border: '1px solid #1c1c22' }} />
        <div style={{ display: 'flex', gap: '2px', alignItems: 'flex-end' }}>
          {[3, 4, 5].map(h => <div key={h} style={{ width: '2.5px', height: `${h}px`, background: '#2e2e3e', borderRadius: '1px' }} />)}
        </div>
      </div>

      {/* Screen */}
      <div style={{ padding: '14px 12px 0', height: 'calc(100% - 32px)', display: 'flex', flexDirection: 'column', gap: '9px' }}>

        {/* App header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{
              fontSize: '13px', fontWeight: 800, fontFamily: FONT, letterSpacing: '-0.03em',
              background: 'linear-gradient(135deg, #38bdf8, #0ea5e9)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>MediRoute</div>
            <div style={{ fontSize: '7px', color: '#2a2a3a', fontFamily: FONT, marginTop: '1px' }}>AI Doctor Finder</div>
          </div>
          <div style={{ width: '26px', height: '26px', borderRadius: '50%', background: '#111118', border: '1px solid #1c1c22', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' }}>👤</div>
        </div>

        {/* AI Chat */}
        <div style={{ background: '#0e0e16', borderRadius: '12px', padding: '10px 11px', border: '1px solid #1a1a28' }}>
          <div style={{ fontSize: '7.5px', color: '#2e2e42', fontFamily: FONT, marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ color: '#0ea5e9' }}>●</span> AI Assistant
          </div>
          <div style={{ fontSize: '7.5px', color: '#3a3a5a', fontFamily: FONT, marginBottom: '5px' }}>
            "I have a headache and mild fever…"
          </div>
          <div style={{ fontSize: '7px', color: '#0ea5e9', fontFamily: FONT, lineHeight: 1.6 }}>
            Possible: <b style={{ color: '#38bdf8' }}>Viral Flu</b><br />
            Showing General Physicians near you →
          </div>
        </div>

        {/* Section label */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '7px', fontWeight: 700, color: '#1e1e2e', fontFamily: FONT, letterSpacing: '0.08em', textTransform: 'uppercase' }}>3 Doctors Nearby</span>
          <span style={{ fontSize: '7px', color: '#0ea5e9', fontFamily: FONT }}>View all →</span>
        </div>

        {/* Doctor cards */}
        {[
          { name: 'Dr. Ramesh K.',  spec: 'General Physician',  rating: '4.9', dist: '0.8 km', slots: 3, avail: true  },
          { name: 'Dr. Priya S.',   spec: 'Internal Medicine',   rating: '4.7', dist: '1.2 km', slots: 1, avail: true  },
          { name: 'Dr. Arjun M.',   spec: 'Family Medicine',     rating: '4.5', dist: '2.1 km', slots: 0, avail: false },
        ].map((doc, i) => (
          <div key={i} style={{
            background: '#0e0e16', borderRadius: '10px', padding: '9px 10px',
            border: `1px solid ${i === 0 ? 'rgba(14,165,233,0.2)' : '#14141e'}`,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <div>
                <div style={{ fontSize: '8.5px', fontWeight: 700, color: '#c8c8e0', fontFamily: FONT }}>{doc.name}</div>
                <div style={{ fontSize: '6.5px', color: '#2a2a3e', fontFamily: FONT, marginTop: '1px' }}>{doc.spec}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '7.5px', color: '#fbbf24', fontFamily: FONT, fontWeight: 700 }}>★ {doc.rating}</div>
                <div style={{ fontSize: '6px', color: '#1e1e2e', fontFamily: FONT, marginTop: '1px' }}>📍 {doc.dist}</div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '6.5px', color: doc.avail ? '#14532d' : '#1c1c1c', fontFamily: FONT }}>
                {doc.avail ? `${doc.slots} slot${doc.slots > 1 ? 's' : ''} left` : 'Fully booked'}
              </span>
              <div style={{
                background: doc.avail ? 'linear-gradient(135deg, #0ea5e9, #2563eb)' : '#111118',
                borderRadius: '5px', padding: '3px 10px',
                fontSize: '7px', fontWeight: 700,
                color: doc.avail ? '#fff' : '#1e1e2e', fontFamily: FONT,
              }}>
                {doc.avail ? 'Book Now' : 'Full'}
              </div>
            </div>
          </div>
        ))}

        {/* Bottom nav */}
        <div style={{ marginTop: 'auto', background: '#070709', padding: '8px 0 10px', display: 'flex', justifyContent: 'space-around', borderTop: '1px solid #111118' }}>
          {[['🏠','Home'],['🔍','Find'],['📅','Slots'],['🏥','Near']].map(([icon, lbl], i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', opacity: i === 0 ? 1 : 0.25 }}>
              <span style={{ fontSize: '12px' }}>{icon}</span>
              <span style={{ fontSize: '5.5px', color: i === 0 ? '#0ea5e9' : '#2a2a3a', fontFamily: FONT, fontWeight: 600 }}>{lbl}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProductIdea() {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.05 });

  return (
    <section
      id="product"
      ref={ref}
      style={{
        background: '#EEEEEE',
        padding: '88px 24px 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Dot grid */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(rgba(255,255,255,0.035) 1px, transparent 1px)',
        backgroundSize: '30px 30px',
      }} />

      {/* Ambient glow top-right */}
      <div style={{
        position: 'absolute', top: '-100px', right: '-80px',
        width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(14,165,233,0.07) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1060px', margin: '0 auto', position: 'relative', zIndex: 1 }}>

        {/* ── META ROW ── */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          marginBottom: '48px',
          opacity: inView ? 1 : 0,
          transform: inView ? 'none' : 'translateY(16px)',
          transition: 'all 0.6s ease',
        }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            // background: 'rgba(14,165,233,0.06)', border: '1px solid rgba(14,165,233,0.14)',
            borderRadius: '999px', padding: '7px 18px',
          }}>
            <span style={{ fontSize: '26px' }}>•</span>
            <span style={{ fontSize: '13px', color: '#000', fontFamily: FONT, fontWeight: 700, letterSpacing: '0.02em' }}>Product Idea</span>
          </div>
          <span style={{ fontSize: '10px', color: '#141420', fontFamily: FONT, fontWeight: 700, letterSpacing: '0.14em' }}>2026 / CONCEPT</span>
        </div>

        {/* ── DISPLAY HEADLINE ── */}
        <div style={{
          marginBottom: '64px',
          opacity: inView ? 1 : 0,
          transform: inView ? 'none' : 'translateY(22px)',
          transition: 'all 0.7s ease 0.08s',
        }}>
          {/* Giant product name */}
          <div style={{ display: 'flex', alignItems: 'baseline', flexWrap: 'wrap', lineHeight: 0.88, marginBottom: '18px' }}>
            <span style={{
              fontSize: 'clamp(68px, 11vw, 120px)',
              fontWeight: 900, fontFamily: FONT,
              letterSpacing: '-0.045em',
              color: 'black',
              WebkitTextStroke: '1.5px rgba(255,255,255,0.12)',
              lineHeight: 0.88,
              userSelect: 'none',
            }}>
              Medi
            </span>
            <span style={{
              fontSize: 'clamp(68px, 11vw, 120px)',
              fontWeight: 900, fontFamily: FONT,
              letterSpacing: '-0.045em',
              background: 'linear-gradient(130deg, #7dd3fc 0%, #38bdf8 30%, #0ea5e9 65%, #2563eb 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              lineHeight: 0.88,
            }}>
              Route
            </span>
          </div>

          {/* Subtitle row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '28px', height: '1.5px', background: 'rgba(14,165,233,0.4)', borderRadius: '2px' }} />
            <span style={{
              fontSize: '12px', color: '#1e2030', fontFamily: FONT,
              fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase',
            }}>
              AI-Powered Doctor Discovery Platform
            </span>
          </div>
        </div>

        {/* ── MAIN CONTENT ── */}
        <div
          style={{
            display: 'flex', gap: '64px', alignItems: 'flex-start',
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(28px)',
            transition: 'all 0.75s ease 0.18s',
          }}
          className="flex-col-mobile"
        >

          {/* LEFT */}
          <div style={{ flex: 1, minWidth: 0 }}>

            {/* Description */}
            <p style={{
              fontSize: '15px', color: '#2a2a3e', fontFamily: FONT,
              fontWeight: 400, lineHeight: 1.85,
              borderLeft: '2px solid rgba(14,165,233,0.25)',
              paddingLeft: '18px',
              marginBottom: '44px',
            }}>
              Describe your symptoms to the AI, get a probable diagnosis, then instantly find the nearest top-rated specialist. Book a slot in one tap —
              {' '}<span style={{ color: '#475569', fontWeight: 500 }}>no more browsing random clinic websites.</span>
            </p>

            {/* Stats row */}
            <div style={{ display: 'flex', gap: '32px', marginBottom: '44px', flexWrap: 'wrap' }}>
              {stats.map((s, i) => (
                <div key={i} style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '14px' }}>
                  <div style={{
                    fontSize: 'clamp(26px, 3.5vw, 36px)', fontWeight: 800, fontFamily: FONT,
                    background: 'linear-gradient(135deg, #c8d8f0 0%, #6a8db0 100%)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                    letterSpacing: '-0.035em', lineHeight: 1.05,
                  }}>
                    {s.value}
                  </div>
                  <div style={{ fontSize: '10px', color: '#1e2030', fontFamily: FONT, fontWeight: 600, marginTop: '5px', lineHeight: 1.4 }}>{s.label}</div>
                </div>
              ))}
            </div> 

            {/* Numbered features */}
            <div style={{ marginBottom: '36px' }}>
              {featureList.map((f, i) => (
                <div key={i} style={{
                  display: 'flex', gap: '18px',
                  padding: '16px 0',
                  borderBottom: i < featureList.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                  alignItems: 'flex-start',
                }}>
                  <span style={{
                    fontSize: '10px', fontWeight: 800, color: '#0ea5e9',
                    fontFamily: FONT, letterSpacing: '0.04em',
                    flexShrink: 0, paddingTop: '3px', width: '22px',
                  }}>
                    {f.num}
                  </span>
                  <div>
                    <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#c8c8e0', fontFamily: FONT, marginBottom: '3px', letterSpacing: '-0.01em' }}>{f.title}</div>
                    <div style={{ fontSize: '12px', color: '#1e2030', fontFamily: FONT, lineHeight: 1.65 }}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Tech stack */}
            <div>
              <div style={{ fontSize: '9px', fontWeight: 800, color: '#12121e', fontFamily: FONT, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '11px' }}>Planned Stack</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
                {stack.map(t => (
                  <span key={t} style={{
                    background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: '7px', padding: '5px 13px',
                    fontSize: '11px', color: '#2e3050', fontFamily: FONT, fontWeight: 600,
                  }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Phone */}
          <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}>
            {/* Floating badge */}
            <div style={{
              // background: 'rgba(14,165,233,0.08)', border: '1px solid rgba(14,165,233,0.18)',
              borderRadius: '999px', padding: '7px 16px',
              display: 'flex', alignItems: 'center', gap: '7px',
              fontSize: '11px', color: '#38bdf8', fontFamily: FONT, fontWeight: 700,
            }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#0ea5e9' }} />
              Live AI Analysis
            </div>

            {/* Phone + glow */}
            <div style={{ position: 'relative' }}>
              <div style={{
                position: 'absolute', bottom: '-30px', left: '50%', transform: 'translateX(-50%)',
                width: '160px', height: '50px',
                background: 'rgba(14,165,233,0.18)',
                borderRadius: '50%', filter: 'blur(24px)',
                pointerEvents: 'none',
              }} />
              <div style={{
                position: 'absolute', inset: '-24px',
                background: 'radial-gradient(ellipse, rgba(14,165,233,0.08) 0%, transparent 70%)',
                pointerEvents: 'none',
              }} />
              <PhoneUI />
            </div>

            <div style={{ fontSize: '9px', color: '#12121e', fontFamily: FONT, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Concept UI · Not Live
            </div>
          </div>

        </div>
      </div>

      {/* ── TICKER STRIP ── */}
      <div style={{
        marginTop:  '72px',
        borderTop:  '1px solid rgba(255,255,255,0.04)',
        padding:    '18px 0',
        background: '#030406',
        overflow:   'hidden',
        opacity:    inView ? 1 : 0,
        transition: 'all 0.6s ease 0.3s',
      }}>
        {/* inner div scrolls — 2 copies so -50% loops seamlessly */}
        <div style={{
          display:   'flex',
          width:     'max-content',
          animation: 'marquee 22s linear infinite',
        }}>
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i} style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0 }}>
              <span style={{
                fontSize: '10px', color: '#bcbcbc', fontFamily: FONT,
                fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase',
                padding: '0 20px', whiteSpace: 'nowrap',
              }}>{t}</span>
              <span style={{ color: '#0ea5e9', fontSize: '6px', opacity: 0.5 }}>◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
