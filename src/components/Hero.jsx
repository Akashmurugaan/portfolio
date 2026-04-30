import { useState, useEffect } from 'react';
import { Mail, ArrowDown, ChevronRight, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { TerminalWindow } from './EditorWindow';

const roles = [
  'Software Developer',
  'React.js Developer',
  'Full-Stack Builder',
];

const termLines = [
  { delay: 300,  text: '$ whoami',                               type: 'cmd' },
  { delay: 800,  text: 'akash_m',                                type: 'out' },
  { delay: 1200, text: '$ cat profile.json',                     type: 'cmd' },
  { delay: 1700, text: '{',                                       type: 'json-b' },
  { delay: 1900, text: '  "name"       : "Akash M",',            type: 'json' },
  { delay: 2200, text: '  "role"       : "Software Developer",', type: 'json' },
  { delay: 2500, text: '  "experience" : "1+ year",',            type: 'json' },
  { delay: 2800, text: '  "stack"      : ["React", "FastAPI"],', type: 'json' },
  { delay: 3100, text: '  "location"   : "Nagercoil, TN",',     type: 'json' },
  { delay: 3400, text: '  "available"  : true',                  type: 'json' },
  { delay: 3700, text: '}',                                       type: 'json-b' },
  { delay: 4000, text: '$ _',                                     type: 'cmd' },
];

const techStack = [
  { label: 'React.js',    color: '#9cdcfe' },
  { label: 'FastAPI',     color: '#4ec9b0' },
  { label: 'Python',      color: '#dcdcaa' },
  { label: 'PostgreSQL',  color: '#c586c0' },
  { label: 'Tailwind',    color: '#ce9178' },
];

const stats = [
  { value: '1+',   label: 'Year Exp',    color: '#9cdcfe' },
  { value: '5+',   label: 'Projects',    color: '#4ec9b0' },
  { value: '98%',  label: 'Satisfaction',color: '#dcdcaa' },
];

function RoleCycler() {
  const [idx, setIdx]     = useState(0);
  const [shown, setShown] = useState('');
  const [phase, setPhase] = useState('typing');

  useEffect(() => {
    const role = roles[idx];
    let t;
    if (phase === 'typing') {
      if (shown.length < role.length) {
        t = setTimeout(() => setShown(role.slice(0, shown.length + 1)), 65);
      } else {
        t = setTimeout(() => setPhase('pause'), 1800);
      }
    } else if (phase === 'pause') {
      t = setTimeout(() => setPhase('deleting'), 400);
    } else {
      if (shown.length > 0) {
        t = setTimeout(() => setShown(s => s.slice(0, -1)), 32);
      } else {
        setIdx(i => (i + 1) % roles.length);
        setPhase('typing');
      }
    }
    return () => clearTimeout(t);
  }, [shown, phase, idx]);

  return (
    <span>
      <span className="c-str">{shown}</span>
      <span className="cursor" />
    </span>
  );
}

function TermLine({ text, type, visible }) {
  const [shown, setShown] = useState('');
  useEffect(() => {
    if (!visible) { setShown(''); return; }
    let i = 0;
    const t = setInterval(() => {
      if (i < text.length) setShown(text.slice(0, ++i));
      else clearInterval(t);
    }, 38);
    return () => clearInterval(t);
  }, [visible, text]);

  if (!visible) return null;

  if (type === 'cmd') return (
    <div className="flex items-center gap-1.5 font-mono text-xs sm:text-sm leading-6">
      <span className="t-grn select-none">❯</span>
      <span className="t-ylw">{shown.replace('$ ', '')}</span>
    </div>
  );
  if (type === 'out') return (
    <div className="font-mono text-xs sm:text-sm leading-6 pl-4 t-wht">{shown}</div>
  );
  if (type === 'json-b') return (
    <div className="font-mono text-xs sm:text-sm leading-6 pl-4 t-wht">{shown}</div>
  );
  const key = shown.split('"')[1] || '';
  const val = shown.includes(':') ? shown.split(':').slice(1).join(':').trim() : '';
  return (
    <div className="font-mono text-xs sm:text-sm leading-6 pl-4">
      <span className="t-blu">"{key}"</span>
      <span className="t-wht"> : </span>
      <span className="t-org">{val.replace(',', '')}</span>
      {shown.endsWith(',') && <span className="t-wht">,</span>}
    </div>
  );
}

export default function Hero() {
  const [visible, setVisible] = useState([]);
  const [loaded, setLoaded]   = useState(false);
  const stackVisible = visible.length >= termLines.length - 2;

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80);
    const timers = termLines.map((l, i) =>
      setTimeout(() => setVisible(v => [...v, i]), l.delay)
    );
    return () => { clearTimeout(t); timers.forEach(clearTimeout); };
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center px-4 sm:px-6 pt-14 overflow-hidden">

      {/* Background grid */}
      <div className="absolute inset-0 hero-grid pointer-events-none" />

      {/* Soft glow blobs */}
      <div className="absolute top-10 right-10 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,102,204,0.06) 0%, transparent 70%)' }} />
      <div className="absolute bottom-20 left-0 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(78,201,176,0.06) 0%, transparent 70%)' }} />

      <div className="relative w-full max-w-5xl mx-auto py-10">
        <div className="grid lg:grid-cols-[1fr_400px] gap-10 lg:gap-16 items-center">

          {/* ── LEFT: Text content ─────────────────────────────── */}
          <div style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'none' : 'translateY(24px)',
            transition: 'all 0.65s ease 0.05s',
          }}>

            {/* Status badge */}
            {/* <div className="mb-5 inline-flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-xs font-mono px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              Available for opportunities
            </div> */}

            {/* Comment greeting */}
            <div className="font-mono text-xs text-gray-400 mb-3 c-cmt">
              // hello, world — welcome to my portfolio
            </div>

            {/* Name */}
            <h1 className="font-mono font-bold leading-none mb-4">
              <span className="block text-4xl sm:text-5xl lg:text-6xl text-gray-900 tracking-tight">
                Akash<span style={{ color: '#0066cc' }}>.</span>M
              </span>
            </h1>

            {/* Role cycler */}
            <div className="font-mono text-sm sm:text-base lg:text-lg mb-5 flex items-center gap-1.5 flex-wrap">
              <span className="c-kw">const</span>
              <span className="c-var">role</span>
              <span className="text-gray-400">=</span>
              <span className="c-str">"</span>
              <RoleCycler />
              <span className="c-str">"</span>
              <span className="text-gray-400">;</span>
            </div>

            {/* Description */}
            <p className="font-sans text-sm text-gray-500 leading-relaxed mb-6 max-w-[420px]">
              Building performant, responsive web apps with{' '}
              <span className="font-semibold text-gray-700">React.js</span> &{' '}
              <span className="font-semibold text-gray-700">FastAPI</span>.
              1+ year delivering real-world solutions to real users.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-2.5 mb-7">
              {stats.map((s, i) => (
                <div key={i} className="editor-window px-3.5 py-2.5 text-center min-w-[80px]"
                  style={{ transitionDelay: `${i * 0.08 + 0.4}s`, opacity: loaded ? 1 : 0, transform: loaded ? 'none' : 'translateY(10px)', transition: 'all 0.4s ease' }}>
                  <div className="font-mono text-base font-bold" style={{ color: s.color }}>{s.value}</div>
                  <div className="font-mono text-xs text-gray-400 mt-0.5">{s.label}</div>
                </div>
              ))}
              <div className="editor-window px-3.5 py-2.5 flex items-center gap-1.5"
                style={{ opacity: loaded ? 1 : 0, transform: loaded ? 'none' : 'translateY(10px)', transition: 'all 0.4s ease 0.64s' }}>
                <MapPin size={11} className="text-gray-400" />
                <span className="font-mono text-xs text-gray-500">Nagercoil, TN</span>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3 mb-6">
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-2 bg-blue-600 text-white font-mono text-xs px-5 py-2.5 rounded hover:bg-blue-700 active:scale-95 transition-all shadow-sm">
                <ChevronRight size={13} />
                view_projects()
              </button>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-2 border border-gray-300 text-gray-700 font-mono text-xs px-5 py-2.5 rounded hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50 active:scale-95 transition-all">
                <Mail size={13} />
                hire_me()
              </button>
            </div>

            {/* Social links */}
            <div className="flex flex-wrap gap-2">
              {[
                { icon: <GithubIcon size={14} />,   label: 'github',   href: 'https://github.com/akashmurugaan' },
                { icon: <LinkedinIcon size={14} />, label: 'linkedin', href: 'https://www.linkedin.com/in/akashmurugan03/' },
                { icon: <Mail size={14} />,         label: 'email',    href: 'mailto:www.akashmurugan@gmail.com' },
              ].map((link, i) => (
                <a key={i} href={link.href} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 font-mono text-xs text-gray-500 hover:text-blue-600 px-2.5 py-1.5 rounded border border-transparent hover:border-blue-200 hover:bg-blue-50 transition-all">
                  {link.icon}
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Terminal ─────────────────────────────────── */}
          <div style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'none' : 'translateY(24px)',
            transition: 'all 0.65s ease 0.25s',
          }}>
            <TerminalWindow title="~/akash — bash">
              <div className="space-y-0.5 min-h-[240px] sm:min-h-[270px]">
                {termLines.map((l, i) => (
                  <TermLine key={i} {...l} visible={visible.includes(i)} />
                ))}
                {visible.length >= termLines.length && (
                  <div className="flex items-center gap-1.5 font-mono text-xs sm:text-sm mt-1">
                    <span className="t-grn">❯</span>
                    <span className="cursor" />
                  </div>
                )}
              </div>
            </TerminalWindow>

            {/* Tech stack chips — appear after terminal finishes */}
            <div className="mt-3 px-1">
              <div className="font-mono text-xs text-gray-400 mb-2 c-cmt">// stack</div>
              <div className="flex flex-wrap gap-1.5">
                {techStack.map((t, i) => (
                  <span key={i}
                    className="font-mono text-xs px-2.5 py-1 rounded border"
                    style={{
                      color:        t.color,
                      background:   t.color + '18',
                      borderColor:  t.color + '44',
                      opacity:      stackVisible ? 1 : 0,
                      transform:    stackVisible ? 'none' : 'translateY(8px)',
                      transition:   `all 0.35s ease ${i * 0.07}s`,
                    }}>
                    {t.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Prompt hint */}
            <div className="mt-4 px-1 font-mono text-xs text-gray-400 flex items-center gap-1.5"
              style={{ opacity: stackVisible ? 1 : 0, transition: 'opacity 0.5s ease 0.5s' }}>
              <span className="t-grn">❯</span>
              <span className="t-dim">scroll to explore</span>
              <span className="t-grn animate-bounce ml-0.5">↓</span>
            </div>
          </div>
        </div>

        {/* Bottom scroll indicator */}
        <div className="mt-14 flex justify-center">
          <ArrowDown size={15} className="text-gray-300 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
