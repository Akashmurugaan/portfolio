import { useState } from 'react';
import { X, Send, Loader, MessageCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

const EMAILJS_SERVICE_ID  = 'service_m7tjq1q';
const EMAILJS_TEMPLATE_ID = 'template_0p7szkl';
const EMAILJS_PUBLIC_KEY  = 'GQN9etJmn94TGrCBZ';

const FONT = '"Plus Jakarta Sans", sans-serif';

export default function FloatingChat() {
  const [open, setOpen]     = useState(false);
  const [form, setForm]     = useState({ name: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const toggle = () => {
    setOpen(p => !p);
    if (open) { setStatus('idle'); setForm({ name: '', message: '' }); }
  };

  const send = async e => {
    e.preventDefault();
    setStatus('sending');
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:  form.name,
          from_email: 'portfolio-chat@noreply.com',
          message:    `[Quick Message via Portfolio Chat]\n\n${form.message}`,
          to_email:   'www.akashmurugan@gmail.com',
        },
        EMAILJS_PUBLIC_KEY
      );
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const reset = () => { setStatus('idle'); setForm({ name: '', message: '' }); };

  return (
    <>
      {/* ── Popup card ── */}
      {open && (
        <div style={{
          position:     'fixed',
          bottom:       '88px',
          right:        '24px',
          width:        '320px',
          background:   '#ffffff',
          borderRadius: '20px',
          border:       '1px solid #e5e7eb',
          boxShadow:    '0 28px 80px rgba(0,0,0,0.16), 0 4px 20px rgba(0,0,0,0.07)',
          zIndex:       9999,
          overflow:     'hidden',
          animation:    'chatSlideUp 0.28s cubic-bezier(0.34,1.56,0.64,1)',
        }}>

          {/* Header */}
          <div style={{
            background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)',
            padding:    '16px 18px',
            display:    'flex', alignItems: 'center', gap: '12px',
          }}>
            <div style={{
              width: '42px', height: '42px', borderRadius: '50%',
              background:   'rgba(255,255,255,0.1)',
              border:       '1.5px solid rgba(255,255,255,0.15)',
              overflow:     'hidden',
              flexShrink:   0,
            }}>
              <img src="/akash.jpg" alt="Akash M" loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff', fontFamily: FONT, letterSpacing: '-0.01em' }}>
                Akash M
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '2px' }}>
                <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#22c55e', flexShrink: 0 }} />
                <span style={{ fontSize: '11px', color: '#94a3b8', fontFamily: FONT }}>Replies within a day</span>
              </div>
            </div>
            <button
              onClick={toggle}
              style={{
                background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px', color: '#94a3b8', cursor: 'pointer',
                padding: '5px', display: 'flex', transition: 'background 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
            >
              <X size={14} />
            </button>
          </div>

          {/* Intro bubble */}
          <div style={{ padding: '14px 18px 0' }}>
            <div style={{
              background: '#f1f5f9', borderRadius: '0 12px 12px 12px',
              padding: '10px 13px', display: 'inline-block', maxWidth: '100%',
            }}>
              <p style={{ fontSize: '12.5px', color: '#374151', fontFamily: FONT, lineHeight: 1.6, margin: 0 }}>
                Hi there! 👋 Drop me a message and I'll get back to you.
              </p>
            </div>
          </div>

          {/* Form / success */}
          <div style={{ padding: '14px 18px 18px' }}>
            {status === 'success' ? (
              <div style={{ textAlign: 'center', padding: '16px 0' }}>
                <div style={{
                  width: '56px', height: '56px', borderRadius: '50%',
                  background: '#f0fdf4', border: '2px solid #bbf7d0',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 14px',
                }}>
                  <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
                    <circle cx="13" cy="13" r="13" fill="#22c55e" />
                    <path d="M7.5 13.5l4 4 7-8" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a', fontFamily: FONT, marginBottom: '5px' }}>Message Sent!</div>
                <div style={{ fontSize: '12px', color: '#6b7280', fontFamily: FONT, lineHeight: 1.6 }}>
                  I'll get back to you soon.
                </div>
                <button
                  onClick={reset}
                  style={{ marginTop: '14px', fontSize: '12px', color: '#0ea5e9', fontFamily: FONT, fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  Send another →
                </button>
              </div>
            ) : (
              <form onSubmit={send} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>

                {/* Name */}
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#374151', fontFamily: FONT, display: 'block', marginBottom: '5px', letterSpacing: '0.02em' }}>
                    Your Name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                    onFocus={e  => e.target.style.borderColor = '#0ea5e9'}
                    onBlur={e   => e.target.style.borderColor = '#e5e7eb'}
                    style={{
                      width: '100%', padding: '9px 12px',
                      border: '1.5px solid #e5e7eb', borderRadius: '10px',
                      fontSize: '13px', fontFamily: FONT, color: '#111827',
                      outline: 'none', background: '#f9fafb',
                      boxSizing: 'border-box', transition: 'border-color 0.2s',
                    }}
                  />
                </div>

                {/* Message */}
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#374151', fontFamily: FONT, display: 'block', marginBottom: '5px', letterSpacing: '0.02em' }}>
                    Message
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Hi Akash, I'd like to discuss a project…"
                    value={form.message}
                    onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                    onFocus={e  => e.target.style.borderColor = '#0ea5e9'}
                    onBlur={e   => e.target.style.borderColor = '#e5e7eb'}
                    style={{
                      width: '100%', padding: '9px 12px',
                      border: '1.5px solid #e5e7eb', borderRadius: '10px',
                      fontSize: '13px', fontFamily: FONT, color: '#111827',
                      outline: 'none', background: '#f9fafb',
                      boxSizing: 'border-box', resize: 'none',
                      transition: 'border-color 0.2s',
                    }}
                  />
                </div>

                {/* Error */}
                {status === 'error' && (
                  <div style={{ fontSize: '11px', color: '#ef4444', fontFamily: FONT, background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '8px 12px' }}>
                    Failed to send. Please try again.
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  style={{
                    background:     'linear-gradient(135deg, #0ea5e9, #2563eb)',
                    color:          '#fff', border: 'none', borderRadius: '10px',
                    padding:        '11px 16px', fontSize: '13px', fontWeight: 700,
                    fontFamily:     FONT, cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                    display:        'flex', alignItems: 'center', justifyContent: 'center', gap: '7px',
                    opacity:        status === 'sending' ? 0.75 : 1,
                    transition:     'opacity 0.2s, transform 0.15s',
                    letterSpacing:  '-0.01em',
                  }}
                  onMouseEnter={e => { if (status !== 'sending') e.currentTarget.style.transform = 'translateY(-1px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'none'; }}
                >
                  {status === 'sending'
                    ? <><Loader size={13} className="animate-spin" /> Sending…</>
                    : <><Send size={13} /> Send Message</>
                  }
                </button>

                <p style={{ fontSize: '10px', color: '#9ca3af', fontFamily: FONT, textAlign: 'center', margin: 0 }}>
                  No login needed · Goes directly to my email
                </p>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ── Pulse ring ── */}
      {!open && (
        <div style={{
          position:     'fixed',
          bottom:       '24px',
          right:        '24px',
          width:        '56px',
          height:       '56px',
          borderRadius: '50%',
          border:       '2px solid rgba(14,165,233,0.45)',
          zIndex:       9997,
          pointerEvents:'none',
          animation:    'chatPulse 2.2s ease-out infinite',
        }} />
      )}

      {/* ── Floating button ── */}
      <button
        onClick={toggle}
        title="Send me a message"
        style={{
          position:     'fixed',
          bottom:       '24px',
          right:        '24px',
          width:        '56px',
          height:       '56px',
          borderRadius: '50%',
          background:   open
            ? 'linear-gradient(135deg, #1e293b, #0f172a)'
            : 'linear-gradient(135deg, #0ea5e9, #2563eb)',
          border:       'none',
          cursor:       'pointer',
          zIndex:       9998,
          display:      'flex',
          alignItems:   'center',
          justifyContent: 'center',
          boxShadow:    open
            ? '0 8px 24px rgba(0,0,0,0.3)'
            : '0 8px 32px rgba(14,165,233,0.45), 0 2px 8px rgba(0,0,0,0.15)',
          transition:   'background 0.3s ease, box-shadow 0.3s ease, transform 0.2s ease',
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.08)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
      >
        {open
          ? <X size={20} color="#ffffff" />
          : <MessageCircle size={22} color="#ffffff" />
        }
      </button>
    </>
  );
}
