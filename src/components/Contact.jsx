import { useState, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Loader, AlertCircle, Copy, Check } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import emailjs from '@emailjs/browser';

// ── EmailJS config ──────────────────────────────────────────────
// 1. Sign up free at https://www.emailjs.com
// 2. Add a Gmail service  → copy Service ID  → paste below
// 3. Create a template    → copy Template ID → paste below
//    Template variables needed: {{from_name}}, {{from_email}}, {{message}}
// 4. Go to Account → API Keys → copy Public Key → paste below
const EMAILJS_SERVICE_ID  = 'service_m7tjq1q';
const EMAILJS_TEMPLATE_ID = 'template_0p7szkl';
const EMAILJS_PUBLIC_KEY  = 'GQN9etJmn94TGrCBZ';
// ────────────────────────────────────────────────────────────────

const FONT  = '"Plus Jakarta Sans", sans-serif';
const EMAIL = 'www.akashmurugan@gmail.com';

const words  = ['great.', 'scalable.', 'beautiful.', 'useful.'];
const topics = ['Freelance project', 'Full-time role', 'Collaboration', 'Just saying hi'];

const contacts = [
  { Icon: Mail,         label: 'Email',    value: EMAIL,                       href: `mailto:${EMAIL}`, copy: true },
  { Icon: Phone,        label: 'Phone',    value: '+91 6381227712',            href: 'tel:+916381227712' },
  { Icon: GithubIcon,   label: 'GitHub',   value: 'github.com/akashmurugaan',  href: 'https://github.com/akashmurugaan' },
  { Icon: LinkedinIcon, label: 'LinkedIn', value: 'linkedin/akashmurugan-dev', href: 'https://www.linkedin.com/in/akashmurugan-dev/' },
  { Icon: MapPin,       label: 'Based in', value: 'Nagercoil, Tamil Nadu',     href: null },
];

function Rings() {
  return (
    <svg width="620" height="620" viewBox="0 0 200 200" fill="none" style={{ display: 'block' }}>
      <circle cx="100" cy="100" r="34" stroke="white" strokeWidth="0.8" />
      <circle cx="100" cy="100" r="56" stroke="white" strokeWidth="0.65" />
      <circle cx="100" cy="100" r="76" stroke="white" strokeWidth="0.5" />
      <circle cx="100" cy="100" r="96" stroke="white" strokeWidth="0.4" />
    </svg>
  );
}

/* Local time in India, ticking every 30s */
function useIndiaTime() {
  const fmt = () => new Date().toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true,
  });
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 30000);
    return () => clearInterval(id);
  }, []);
  return t;
}

/* Input with a label that floats up on focus or when filled */
function Field({ label, value, onChange, type = 'text', textarea = false }) {
  const [focus, setFocus] = useState(false);
  const up = focus || value.length > 0;
  const Tag = textarea ? 'textarea' : 'input';
  return (
    <label style={{ position: 'relative', display: 'block', paddingTop: '18px' }}>
      <span style={{
        position: 'absolute', left: 0, top: up ? 0 : '28px',
        fontSize: up ? '11px' : '14px', fontWeight: up ? 600 : 400,
        letterSpacing: up ? '0.04em' : 0, textTransform: up ? 'uppercase' : 'none',
        color: focus ? '#111827' : '#9ca3af', fontFamily: FONT, pointerEvents: 'none',
        transition: 'all 0.25s cubic-bezier(0.22,1,0.36,1)',
      }}>
        {label}
      </span>
      <Tag
        type={textarea ? undefined : type}
        required
        rows={textarea ? 3 : undefined}
        value={value}
        onChange={e => onChange(e.target.value)}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        style={{
          width: '100%', border: 'none', outline: 'none', background: 'transparent', resize: 'none',
          padding: '8px 0 10px', fontSize: '14px', color: '#111827', fontFamily: FONT,
        }}
      />
      {/* Underline that grows from the left on focus */}
      <span style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '1px', background: '#e5e7eb' }} />
      <span style={{
        position: 'absolute', left: 0, bottom: 0, height: '1.5px', background: '#111827',
        width: focus ? '100%' : '0%', transition: 'width 0.35s cubic-bezier(0.22,1,0.36,1)',
      }} />
    </label>
  );
}

function ContactRow({ c, i, inView }) {
  const [hover, setHover]   = useState(false);
  const [copied, setCopied] = useState(false);
  const { Icon } = c;

  const copy = e => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard?.writeText(c.value).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    });
  };

  const Wrap = c.href ? 'a' : 'div';
  return (
    <Wrap
      href={c.href || undefined}
      target={c.href?.startsWith('http') ? '_blank' : undefined}
      rel={c.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 0',
        borderBottom: '1px solid #262626', textDecoration: 'none', cursor: c.href ? 'pointer' : 'default',
        opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateX(-14px)',
        transition: `opacity 0.5s ease ${0.25 + i * 0.07}s, transform 0.5s ease ${0.25 + i * 0.07}s`,
      }}
    >
      <span style={{
        width: 38, height: 38, borderRadius: '12px', flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: hover && c.href ? '#ffffff' : 'rgba(255,255,255,0.06)',
        color: hover && c.href ? '#141414' : '#d1d5db',
        border: '1px solid #2a2a2a', transition: 'all 0.3s',
      }}>
        <Icon size={15} />
      </span>
      <span style={{ flex: 1, minWidth: 0, fontFamily: FONT }}>
        <span style={{ display: 'block', fontSize: '11px', color: '#6b7280', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          {c.label}
        </span>
        <span style={{
          display: 'block', fontSize: '15px', fontWeight: 600, color: '#ffffff', letterSpacing: '-0.01em',
          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          transform: hover && c.href ? 'translateX(4px)' : 'none', transition: 'transform 0.3s',
        }}>
          {c.value}
        </span>
      </span>
      {c.copy && (
        <button
          onClick={copy}
          aria-label="Copy email"
          style={{
            border: '1px solid #2a2a2a', background: 'transparent', color: copied ? '#4ade80' : '#8a8a8a',
            borderRadius: '999px', padding: '5px 10px', fontSize: '11px', fontWeight: 600, fontFamily: FONT,
            display: 'inline-flex', alignItems: 'center', gap: '5px', cursor: 'pointer', flexShrink: 0,
          }}
        >
          {copied ? <Check size={12} /> : <Copy size={12} />} {copied ? 'Copied' : 'Copy'}
        </button>
      )}
      {c.href && (
        <span style={{
          color: '#ffffff', fontSize: '16px', flexShrink: 0,
          opacity: hover ? 1 : 0.25, transform: hover ? 'translate(2px,-2px)' : 'none', transition: 'all 0.3s',
        }}>
          ↗
        </span>
      )}
    </Wrap>
  );
}

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.1 });
  const time = useIndiaTime();
  const [wordIdx, setWordIdx] = useState(0);
  const [form, setForm]       = useState({ name: '', email: '', message: '' });
  const [topic, setTopic]     = useState(topics[0]);
  const [status, setStatus]   = useState('idle'); // idle | sending | success | error
  const [errMsg, setErrMsg]   = useState('');

  useEffect(() => {
    const id = setInterval(() => setWordIdx(i => (i + 1) % words.length), 2200);
    return () => clearInterval(id);
  }, []);

  const handleSubmit = async e => {
    e.preventDefault();
    setStatus('sending');
    setErrMsg('');
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:  form.name,
          from_email: form.email,
          message:    `[${topic}]\n\n${form.message}`,
          to_email:   EMAIL,
        },
        EMAILJS_PUBLIC_KEY
      );
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      console.error('EmailJS error:', err);
      setErrMsg(err?.text || err?.message || JSON.stringify(err));
      setStatus('error');
    }
  };

  return (
    <section id="contact" ref={ref} style={{ background: '#ffffff', padding: '80px 24px' }}>
      <div
        className="contact-panel"
        style={{
          maxWidth: '1100px', margin: '0 auto', position: 'relative', overflow: 'hidden',
          background: '#141414', borderRadius: '32px', fontFamily: FONT,
          boxShadow: '0 30px 80px rgba(0,0,0,0.2)',
          opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(30px) scale(0.98)',
          transition: 'opacity 0.7s ease, transform 0.7s cubic-bezier(0.22,1,0.36,1)',
        }}
      >
        {/* Slowly rotating rings */}
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
          style={{ position: 'absolute', left: '-240px', bottom: '-260px', opacity: 0.12, pointerEvents: 'none' }}
        >
          <Rings />
        </motion.div>

        <div className="contact-grid">
          {/* ── LEFT ── */}
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '26px' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', border: '1px solid #3a3a3a', borderRadius: '999px',
                padding: '5px 16px', fontSize: '13px', color: '#d1d5db', fontWeight: 500,
              }}>
                Contact
              </span>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px', borderRadius: '999px',
                padding: '5px 14px', fontSize: '12px', color: '#4ade80', background: 'rgba(34,197,94,0.1)', fontWeight: 600,
              }}>
                <span className="contact-pulse" />
                Available for work
              </span>
            </div>

            <h2 style={{
              fontSize: 'clamp(32px, 5vw, 54px)', fontWeight: 800, color: '#ffffff', lineHeight: 1.05,
              letterSpacing: '-0.04em', margin: '0 0 18px',
            }}>
              Let&apos;s build<br />something{' '}
              <span style={{ display: 'inline-block', position: 'relative', verticalAlign: 'bottom', overflow: 'hidden', paddingBottom: '0.08em' }}>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={words[wordIdx]}
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    style={{ display: 'inline-block', color: 'transparent', WebkitTextStroke: '1.5px #ffffff' }}
                  >
                    {words[wordIdx]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </h2>

            <p style={{ fontSize: '14px', color: '#8a8a8a', lineHeight: 1.75, margin: '0 0 10px', maxWidth: '420px' }}>
              Have an idea, a role or a problem worth solving? Drop a message — I usually reply within a day.
            </p>
            <p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 28px' }}>
              It&apos;s <span style={{ color: '#ffffff', fontWeight: 600 }}>{time}</span> in India right now.
            </p>

            <div style={{ borderTop: '1px solid #262626' }}>
              {contacts.map((c, i) => <ContactRow key={c.label} c={c} i={i} inView={inView} />)}
            </div>
          </div>

          {/* ── RIGHT: form card ── */}
          <div
            style={{
              position: 'relative', zIndex: 1, background: '#ffffff', borderRadius: '24px', padding: '30px 28px',
              boxShadow: '0 30px 60px rgba(0,0,0,0.35)', alignSelf: 'start',
              opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(40px) rotate(1.5deg)',
              transition: 'opacity 0.7s ease 0.25s, transform 0.8s cubic-bezier(0.34,1.56,0.64,1) 0.25s',
            }}
          >
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ minHeight: '420px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: '14px' }}
                >
                  <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
                    <motion.circle cx="36" cy="36" r="33" stroke="#141414" strokeWidth="2"
                      initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
                    <motion.path d="M23 37l9 9 17-19" stroke="#141414" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                      initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.5 }} />
                  </svg>
                  <div style={{ fontSize: '22px', fontWeight: 800, color: '#111827', letterSpacing: '-0.02em' }}>Message sent!</div>
                  <div style={{ fontSize: '14px', color: '#6b7280' }}>Thanks for reaching out — I&apos;ll get back to you soon.</div>
                  <button
                    onClick={() => setStatus('idle')}
                    style={{
                      marginTop: '8px', border: '1px solid #e5e7eb', background: '#ffffff', borderRadius: '999px',
                      padding: '9px 18px', fontSize: '13px', fontWeight: 600, color: '#111827', cursor: 'pointer', fontFamily: FONT,
                    }}
                  >
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}
                >
                  <div>
                    <div style={{ fontSize: '20px', fontWeight: 800, color: '#111827', letterSpacing: '-0.02em', marginBottom: '4px' }}>
                      Start a conversation
                    </div>
                    <div style={{ fontSize: '13px', color: '#9ca3af' }}>What&apos;s it about?</div>
                  </div>

                  {/* Topic chips */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {topics.map(t => {
                      const on = t === topic;
                      return (
                        <button
                          type="button"
                          key={t}
                          onClick={() => setTopic(t)}
                          style={{
                            border: `1px solid ${on ? '#141414' : '#e5e7eb'}`, background: on ? '#141414' : '#ffffff',
                            color: on ? '#ffffff' : '#374151', borderRadius: '999px', padding: '7px 14px',
                            fontSize: '12px', fontWeight: 600, cursor: 'pointer', fontFamily: FONT,
                            transition: 'all 0.25s', transform: on ? 'scale(1.03)' : 'none',
                          }}
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>

                  <Field label="Your name"  value={form.name}    onChange={v => setForm(p => ({ ...p, name: v }))} />
                  <Field label="Your email" value={form.email}   onChange={v => setForm(p => ({ ...p, email: v }))} type="email" />
                  <Field label="Tell me about it" value={form.message} onChange={v => setForm(p => ({ ...p, message: v }))} textarea />

                  {status === 'error' && (
                    <div style={{
                      display: 'flex', gap: '8px', alignItems: 'flex-start', fontSize: '12px', color: '#b91c1c',
                      background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '10px 12px',
                    }}>
                      <AlertCircle size={14} style={{ flexShrink: 0, marginTop: '1px' }} />
                      <span style={{ wordBreak: 'break-all' }}>Send failed{errMsg ? ` — ${errMsg}` : ''}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="contact-submit"
                    style={{
                      marginTop: '6px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      background: '#141414', color: '#ffffff', border: 'none', borderRadius: '999px',
                      padding: '8px 8px 8px 24px', fontSize: '14px', fontWeight: 600, fontFamily: FONT,
                      cursor: status === 'sending' ? 'wait' : 'pointer', opacity: status === 'sending' ? 0.8 : 1,
                    }}
                  >
                    <span>{status === 'sending' ? 'Sending…' : 'Send message'}</span>
                    <span className="contact-submit-icon" style={{
                      width: 40, height: 40, borderRadius: '50%', background: '#ffffff', color: '#141414',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px',
                    }}>
                      {status === 'sending' ? <Loader size={15} className="animate-spin" /> : '↗'}
                    </span>
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
