import { useState, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import { useTypewriter } from '../hooks/useTypewriter';
import { TerminalWindow, Cursor } from './EditorWindow';
import { Mail, Phone, MapPin, Send, CheckCircle, Loader, AlertCircle } from 'lucide-react';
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

const shellLines = [
  '#!/bin/bash',
  '# contact.sh — Let\'s build something together',
  '',
  'send_message() {',
  '  local name="$1"',
  '  local email="$2"',
  '  local message="$3"',
  '',
  '  if [[ -n "$name" && -n "$email" ]]; then',
  '    echo "Message sent to akash! ✓"',
  '    return 0',
  '  fi',
  '}',
];

function renderShLine(line) {
  if (line.startsWith('#!')) return <span className="c-cmt">{line}</span>;
  if (line.startsWith('#'))  return <span className="c-cmt">{line}</span>;
  if (line === '') return null;
  if (line.includes('send_message()'))
    return <><span className="c-fn">send_message</span><span className="c-brk">()</span><span> {'{'}</span></>;
  if (line === '}') return <span className="c-brk">{'}'}</span>;
  if (line.includes('local')) {
    const m = line.trim().match(/local (\w+)="(\$\d+)"/);
    if (m) return <span className="pl-4"><span className="c-kw">local </span><span className="c-var">{m[1]}</span><span>="</span><span className="c-num">{m[2]}</span><span>"</span></span>;
  }
  if (line.includes('if'))
    return <span className="pl-4"><span className="c-kw">if </span><span className="c-brk">[[</span><span className="c-str"> -n "$name" &amp;&amp; -n "$email" </span><span className="c-brk">]]</span><span>; then</span></span>;
  if (line.includes('echo'))
    return <span className="pl-6"><span className="c-kw">echo </span><span className="c-str">"Message sent to akash! ✓"</span></span>;
  if (line.includes('return'))
    return <span className="pl-6"><span className="c-kw">return </span><span className="c-num">0</span></span>;
  if (line.includes('fi')) return <span className="pl-4 c-kw">fi</span>;
  return <span className="text-gray-400">{line}</span>;
}

const contacts = [
  { icon: <Mail size={13} />,       label: 'www.akashmurugan@gmail.com', href: 'mailto:www.akashmurugan@gmail.com', color: '#4ec9b0' },
  { icon: <Phone size={13} />,      label: '+91 6381227712',              href: 'tel:+916381227712',                 color: '#9cdcfe' },
  { icon: <MapPin size={13} />,     label: 'Nagercoil, Tamil Nadu',       href: null,                                color: '#dcdcaa' },
  { icon: <GithubIcon size={13} />, label: 'github.com/akashmurugaan',     href: 'https://github.com/akashmurugaan',  color: '#c586c0' },
  { icon: <LinkedinIcon size={13} />, label: 'linkedin/akashmurugan03',  href: 'https://www.linkedin.com/in/akashmurugan03/', color: '#ce9178' },
];

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.1 });
  const { displayed, done } = useTypewriter(shellLines, { speed: 22, enabled: inView });
  const formRef = useRef(null);
  const [form, setForm]           = useState({ name: '', email: '', message: '' });
  const [status, setStatus]       = useState('idle'); // idle | sending | success | error
  const [errMsg, setErrMsg]       = useState('');
  const [activeField, setActiveField] = useState(null);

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
          message:    form.message,
          to_email:   'www.akashmurugan@gmail.com',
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

  const inputCls = field =>
    `w-full bg-gray-900 text-gray-200 font-mono text-xs px-3 py-2 rounded border transition-colors outline-none ${
      activeField === field ? 'border-blue-500' : 'border-gray-700'
    }`;

  return (
    <section id="contact" ref={ref} className="py-16 sm:py-20 px-4 sm:px-6 bg-white/60">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 font-mono text-xs text-gray-400 flex items-center gap-2">
          <span className="c-cmt">// 06.</span>
          <span className="c-kw">contact</span>
          <span>.sh</span>
          <span className="flex-1 h-px bg-gray-200 ml-2" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Shell script panel + contact links */}
          <div className="space-y-5">
            <TerminalWindow title="contact.sh — bash">
              <div className="font-mono text-xs sm:text-sm leading-6 code-text">
                {shellLines.map((line, i) => (
                  <div key={i} className="flex items-start min-h-[1.5rem]">
                    <span className="line-num text-gray-600">{i + 1}</span>
                    <span className="flex-1 whitespace-pre-wrap">
                      {displayed[i] !== undefined ? (renderShLine(displayed[i]) ?? <span>&nbsp;</span>) : null}
                      {i === displayed.length - 1 && !done && <Cursor />}
                    </span>
                  </div>
                ))}
                {done && (
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="t-grn">❯</span>
                    <span className="t-wht font-mono text-xs">bash contact.sh</span>
                    <span className="cursor" />
                  </div>
                )}
              </div>
            </TerminalWindow>

            <div className="space-y-1">
              {contacts.map((c, i) => (
                <div key={i}
                  style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateX(-12px)', transition: `all 0.4s ease ${i * 0.08}s` }}>
                  {c.href ? (
                    <a href={c.href} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2.5 p-2 rounded border border-transparent hover:border-gray-200 hover:bg-white transition-all group">
                      <span style={{ color: c.color }}>{c.icon}</span>
                      <span className="font-mono text-xs text-gray-600 group-hover:text-gray-900 break-all">{c.label}</span>
                    </a>
                  ) : (
                    <div className="flex items-center gap-2.5 p-2">
                      <span style={{ color: c.color }}>{c.icon}</span>
                      <span className="font-mono text-xs text-gray-500">{c.label}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Terminal form */}
          <div style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(16px)', transition: 'all 0.5s ease 0.2s' }}>
            <TerminalWindow title="send_message.sh">
              {status === 'success' ? (
                <div className="py-10 flex flex-col items-center gap-3">
                  <CheckCircle size={28} style={{ color: '#4ec9b0' }} />
                  <div className="font-mono text-sm" style={{ color: '#4ec9b0' }}>Message sent successfully!</div>
                  <div className="font-mono text-xs text-gray-400">I'll get back to you soon.</div>
                  <div className="font-mono text-xs text-gray-500 mt-2">
                    <span style={{ color: '#4ec9b0' }}>❯</span> echo <span className="c-str">"exit 0"</span>
                  </div>
                  <button onClick={() => setStatus('idle')}
                    className="mt-2 font-mono text-xs text-blue-400 hover:text-blue-300 underline">
                    $ send_another()
                  </button>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-3">
                  {/* Name */}
                  <div>
                    <label className="font-mono text-xs text-gray-500 flex items-center gap-1 mb-1">
                      <span style={{ color: '#4ec9b0' }}>❯</span>
                      <span className="t-ylw">$NAME</span>
                      <span className="text-gray-400">=</span>
                    </label>
                    <input
                      type="text"
                      name="from_name"
                      required
                      placeholder="your name"
                      value={form.name}
                      onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                      onFocus={() => setActiveField('name')}
                      onBlur={() => setActiveField(null)}
                      className={inputCls('name')}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="font-mono text-xs text-gray-500 flex items-center gap-1 mb-1">
                      <span style={{ color: '#4ec9b0' }}>❯</span>
                      <span className="t-ylw">$EMAIL</span>
                      <span className="text-gray-400">=</span>
                    </label>
                    <input
                      type="email"
                      name="from_email"
                      required
                      placeholder="your email"
                      value={form.email}
                      onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                      onFocus={() => setActiveField('email')}
                      onBlur={() => setActiveField(null)}
                      className={inputCls('email')}
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="font-mono text-xs text-gray-500 flex items-center gap-1 mb-1">
                      <span style={{ color: '#4ec9b0' }}>❯</span>
                      <span className="t-ylw">$MESSAGE</span>
                      <span className="text-gray-400">=</span>
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      placeholder="your message..."
                      value={form.message}
                      onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                      onFocus={() => setActiveField('msg')}
                      onBlur={() => setActiveField(null)}
                      className={`${inputCls('msg')} resize-none`}
                    />
                  </div>

                  {/* Error state */}
                  {status === 'error' && (
                    <div className="flex flex-col gap-1 font-mono text-xs text-red-400 bg-red-950/30 border border-red-800/40 rounded px-3 py-2">
                      <div className="flex items-center gap-2">
                        <AlertCircle size={12} />
                        <span>Send failed — see error below</span>
                      </div>
                      {errMsg && <span className="text-red-300 pl-4 break-all">{errMsg}</span>}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-mono text-xs py-2.5 rounded transition-colors">
                    {status === 'sending' ? (
                      <><Loader size={12} className="animate-spin" /><span>$ sending...</span></>
                    ) : (
                      <><Send size={12} /><span>$ send_message()</span></>
                    )}
                  </button>
                </form>
              )}
            </TerminalWindow>
          </div>
        </div>
      </div>
    </section>
  );
}
