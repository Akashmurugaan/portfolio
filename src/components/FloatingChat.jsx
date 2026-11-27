import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { X, Loader } from 'lucide-react';
import emailjs from '@emailjs/browser';

const EMAILJS_SERVICE_ID  = 'service_m7tjq1q';
const EMAILJS_TEMPLATE_ID = 'template_0p7szkl';
const EMAILJS_PUBLIC_KEY  = 'GQN9etJmn94TGrCBZ';

const FONT   = '"Plus Jakarta Sans", sans-serif';
const EASE   = [0.22, 1, 0.36, 1];
const AVATAR = '/akash-avatar.webp';

const TOPICS = [
  { id: 'project', emoji: '💼', label: 'Hire me for a project' },
  { id: 'job',     emoji: '🧑‍💻', label: 'Job opportunity' },
  { id: 'hi',      emoji: '👋', label: 'Just saying hi' },
];

/* Round avatar on a warm glow (same portrait as the hero) */
function Avatar({ size, online = false, ring = false }) {
  return (
    <span className={ring ? 'chat-avatar chat-avatar-ring' : 'chat-avatar'} style={{ width: size, height: size }}>
      <img src={AVATAR} alt="" width={size} height={size} decoding="async" />
      {online && <span className="chat-online" />}
    </span>
  );
}

function Bubble({ from = 'me', children, delay = 0 }) {
  const mine = from === 'me';   // "me" = Akash
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: EASE, delay }}
      style={{ display: 'flex', justifyContent: mine ? 'flex-start' : 'flex-end', gap: '8px', alignItems: 'flex-end' }}
    >
      {mine && <Avatar size={26} />}
      <div className={mine ? 'chat-bubble chat-bubble-me' : 'chat-bubble chat-bubble-them'}>{children}</div>
    </motion.div>
  );
}

function Typing() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
      style={{ display: 'flex', gap: '8px', alignItems: 'flex-end' }}
    >
      <Avatar size={26} />
      <div className="chat-bubble chat-bubble-me chat-typing" aria-label="Akash is typing">
        <span /><span /><span />
      </div>
    </motion.div>
  );
}

export default function FloatingChat() {
  const [open, setOpen]       = useState(false);
  const [greet, setGreet]     = useState(false);   // little "Hi!" bubble beside the launcher
  const [typing, setTyping]   = useState(true);
  const [topic, setTopic]     = useState(null);
  const [form, setForm]       = useState({ name: '', email: '', message: '' });
  const [status, setStatus]   = useState('idle');  // idle | sending | success | error
  const scrollRef = useRef(null);

  // Greeting bubble once per browser session, a few seconds after arriving
  useEffect(() => {
    let seen = false;
    try { seen = !!sessionStorage.getItem('am-chat-greeted'); } catch { /* ignore */ }
    if (seen) return;
    const t = setTimeout(() => setGreet(true), 4500);
    return () => clearTimeout(t);
  }, []);
  const dismissGreet = () => {
    setGreet(false);
    try { sessionStorage.setItem('am-chat-greeted', '1'); } catch { /* ignore */ }
  };

  // Opening: show "typing…" briefly, then the first message
  useEffect(() => {
    if (!open) return;
    dismissGreet();
    setTyping(true);
    const t = setTimeout(() => setTyping(false), 900);
    return () => clearTimeout(t);
  }, [open]);

  // Keep the newest message in view
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [typing, topic, status]);

  const reset = () => { setTopic(null); setStatus('idle'); setForm({ name: '', email: '', message: '' }); };
  const toggle = () => {
    if (open && status === 'success') reset();
    setOpen(o => !o);
  };

  const chosen = TOPICS.find(t => t.id === topic);

  const send = async e => {
    e.preventDefault();
    setStatus('sending');
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:  form.name,
          from_email: form.email,
          message:    `[Portfolio chat · ${chosen?.label || 'Message'}]\n\n${form.message}`,
          to_email:   'www.akashmurugan@gmail.com',
        },
        EMAILJS_PUBLIC_KEY
      );
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const set = key => e => setForm(p => ({ ...p, [key]: e.target.value }));

  return (
    <MotionConfig reducedMotion="user">
      {/* ── Greeting bubble ── */}
      <AnimatePresence>
        {greet && !open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="chat-greet"
          >
            <button className="chat-greet-body" onClick={() => setOpen(true)}>
              <strong>Hi! I&apos;m Akash 👋</strong>
              <span>Got a project or role in mind? Let&apos;s chat.</span>
            </button>
            <button className="chat-greet-close" onClick={dismissGreet} aria-label="Dismiss">
              <X size={12} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Chat panel ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Chat with Akash M"
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95, transition: { duration: 0.2 } }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className="chat-panel"
            style={{ fontFamily: FONT }}
          >
            {/* Header */}
            <div className="chat-head">
              <svg aria-hidden="true" viewBox="0 0 200 200" fill="none" className="chat-head-rings">
                {[34, 56, 76, 96].map((r, i) => (
                  <circle key={r} cx="100" cy="100" r={r} stroke="white" strokeWidth={0.9 - i * 0.15} />
                ))}
              </svg>
              <Avatar size={48} online />
              <div style={{ flex: 1, minWidth: 0, position: 'relative' }}>
                <div style={{ fontSize: '16px', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em' }}>Akash M</div>
                <div style={{ fontSize: '12px', color: '#a3a3a3' }}>Full Stack Developer · Nagercoil</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px', fontSize: '11px', color: '#4ade80', fontWeight: 600 }}>
                  <span className="contact-pulse" /> Online · replies within a day
                </div>
              </div>
              <button onClick={toggle} aria-label="Close chat" className="chat-close"><X size={15} /></button>
            </div>

            {/* Conversation */}
            <div ref={scrollRef} className="chat-body">
              <AnimatePresence mode="wait">
                {typing ? (
                  <Typing key="typing" />
                ) : (
                  <motion.div key="convo" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <Bubble>Hi there! 👋 I&apos;m Akash — a full stack &amp; React developer. What brings you here?</Bubble>

                    {!topic && (
                      <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}
                        style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'flex-end' }}
                      >
                        {TOPICS.map((t, i) => (
                          <motion.button
                            key={t.id}
                            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 + i * 0.07 }}
                            onClick={() => setTopic(t.id)}
                            className="chat-chip"
                          >
                            <span aria-hidden="true">{t.emoji}</span> {t.label}
                          </motion.button>
                        ))}
                      </motion.div>
                    )}

                    {topic && (
                      <>
                        <Bubble from="them">{chosen.emoji} {chosen.label}</Bubble>
                        {status !== 'success' && (
                          <Bubble delay={0.25}>
                            {topic === 'hi'
                              ? 'Love that! Leave your name and email — I’ll write back.'
                              : 'Great! Leave your name, email and a few details — it goes straight to my inbox.'}
                          </Bubble>
                        )}
                      </>
                    )}

                    {status === 'success' && (
                      <>
                        <Bubble from="them">{form.message.length > 90 ? `${form.message.slice(0, 90)}…` : form.message}</Bubble>
                        <Bubble delay={0.3}>
                          Got it, {form.name.split(' ')[0]}! 🙌 I&apos;ll reply to <strong>{form.email}</strong> within a day.
                        </Bubble>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Composer */}
            {!typing && topic && status !== 'success' && (
              <motion.form
                onSubmit={send}
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: EASE, delay: 0.35 }}
                className="chat-form"
              >
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input required className="chat-input" placeholder="Your name" value={form.name} onChange={set('name')} autoComplete="name" />
                  <input required type="email" className="chat-input" placeholder="Email" value={form.email} onChange={set('email')} autoComplete="email" />
                </div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-end' }}>
                  <textarea
                    required rows={2} className="chat-input" style={{ resize: 'none' }}
                    placeholder={topic === 'job' ? 'Role, company and a link…' : topic === 'hi' ? 'Say hello…' : 'Tell me about your project…'}
                    value={form.message} onChange={set('message')}
                  />
                  <button type="submit" disabled={status === 'sending'} className="chat-send" aria-label="Send message">
                    {status === 'sending' ? <Loader size={16} className="animate-spin" /> : '↗'}
                  </button>
                </div>
                {status === 'error' && (
                  <div style={{ fontSize: '12px', color: '#b91c1c' }}>Couldn&apos;t send — please try again.</div>
                )}
                <div style={{ fontSize: '10.5px', color: '#9ca3af', textAlign: 'center' }}>No login needed · goes straight to my inbox</div>
              </motion.form>
            )}

            {status === 'success' && (
              <div className="chat-form" style={{ alignItems: 'center' }}>
                <button onClick={reset} className="chat-chip" style={{ alignSelf: 'center' }}>Send another message</button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Launcher ── */}
      <button onClick={toggle} className="chat-launcher" aria-label={open ? 'Close chat' : 'Chat with Akash'} aria-expanded={open}>
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, scale: 0.6, opacity: 0 }} animate={{ rotate: 0, scale: 1, opacity: 1 }} exit={{ rotate: 90, scale: 0.6, opacity: 0 }} transition={{ duration: 0.2 }} style={{ display: 'flex' }}>
              <X size={22} color="#ffffff" />
            </motion.span>
          ) : (
            <motion.span key="avatar" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} transition={{ duration: 0.2 }} style={{ display: 'flex' }}>
              <Avatar size={52} online ring />
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </MotionConfig>
  );
}
