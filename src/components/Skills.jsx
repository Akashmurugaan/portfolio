import { useState, useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, animate } from 'framer-motion';
import {
  SiReact, SiJavascript, SiHtml5, SiCss, SiTailwindcss, SiFramer, SiRedux,
  SiAngular, SiNodedotjs,
  SiFastapi, SiPython, SiPostgresql, SiSwagger, SiGithub, SiPostman, SiGooglechrome, SiJira, SiGit,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { TbApi, TbSql } from 'react-icons/tb';
import { RefreshCcw, Puzzle, MessageCircle, Users, BookOpen, Clock } from 'lucide-react';

const FONT = '"Plus Jakarta Sans", sans-serif';

/* Official brand logos + colours (Simple Icons). Generic concepts use neutral icons. */
const groups = [
  {
    key: 'frontend',
    label: 'Frontend',
    blurb: 'React, Angular & the UI layer — interfaces that feel fast and look sharp.',
    skills: [
      { name: 'React.js',      type: 'UI Library',      level: 90, Icon: SiReact,       color: '#61DAFB' },
      { name: 'Angular',       type: 'Web Framework',   level: 75, Icon: SiAngular,     color: '#DD0031' },
      { name: 'JavaScript',    type: 'Language',        level: 88, Icon: SiJavascript,  color: '#F7DF1E' },
      { name: 'HTML5',         type: 'Markup',          level: 92, Icon: SiHtml5,       color: '#E34F26' },
      { name: 'CSS3',          type: 'Styling',         level: 88, Icon: SiCss,         color: '#2965F1' },
      { name: 'Tailwind CSS',  type: 'CSS Framework',   level: 90, Icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'Framer Motion', type: 'Animation',       level: 78, Icon: SiFramer,      color: '#FFFFFF' },
      { name: 'Redux',         type: 'State Management', level: 75, Icon: SiRedux,      color: '#764ABC' },
      { name: 'Context API',   type: 'React State',     level: 85, Icon: SiReact,       color: '#61DAFB' },
    ],
  },
  {
    key: 'backend',
    label: 'Backend',
    blurb: 'Server, data & API layer — secure endpoints and well-shaped data.',
    skills: [
      { name: 'FastAPI',      type: 'Web Framework',  level: 75, Icon: SiFastapi,    color: '#009688' },
      { name: 'Python',       type: 'Language',       level: 78, Icon: SiPython,     color: '#FFD43B' },
      { name: 'Node.js',      type: 'JS Runtime',     level: 75, Icon: SiNodedotjs,  color: '#5FA04E' },
      { name: 'PostgreSQL',   type: 'Database',       level: 72, Icon: SiPostgresql, color: '#4169E1' },
      { name: 'RESTful APIs', type: 'Architecture',   level: 85, Icon: TbApi,        color: '#FFFFFF' },
      { name: 'SQL',          type: 'Query Language', level: 74, Icon: TbSql,        color: '#FFFFFF' },
      { name: 'Swagger API',  type: 'API Docs',       level: 78, Icon: SiSwagger,    color: '#85EA2D' },
    ],
  },
  {
    key: 'tools',
    label: 'Tools',
    blurb: 'Dev tools & workflow — shipping in small, reviewable, tested steps.',
    skills: [
      { name: 'Git & GitHub',    type: 'Version Control', level: 88, Icon: SiGithub,       color: '#FFFFFF' },
      { name: 'VS Code',         type: 'Code Editor',     level: 95, Icon: VscVscode,      color: '#22A6F2' },
      { name: 'Postman',         type: 'API Testing',     level: 82, Icon: SiPostman,      color: '#FF6C37' },
      { name: 'Chrome DevTools', type: 'Debugging',       level: 85, Icon: SiGooglechrome, color: '#4285F4' },
      { name: 'JIRA',            type: 'Project Tracking', level: 75, Icon: SiJira,        color: '#2684FF' },
      { name: 'Agile / Scrum',   type: 'Methodology',     level: 80, Icon: RefreshCcw,     color: '#FFFFFF' },
    ],
  },
  {
    key: 'soft',
    label: 'Soft Skills',
    blurb: 'People & process — the part that turns code into a shipped product.',
    skills: [
      { name: 'Problem-Solving',    type: 'Mindset',  level: 90, Icon: Puzzle,        color: '#FFFFFF' },
      { name: 'Communication',      type: 'People',   level: 85, Icon: MessageCircle, color: '#FFFFFF' },
      { name: 'Team Collaboration', type: 'People',   level: 88, Icon: Users,         color: '#FFFFFF' },
      { name: 'Self-Learning',      type: 'Growth',   level: 92, Icon: BookOpen,      color: '#FFFFFF' },
      { name: 'Time Management',    type: 'Process',  level: 85, Icon: Clock,         color: '#FFFFFF' },
    ],
  },
];

const coreStack = [
  { name: 'React.js',      Icon: SiReact,       color: '#61DAFB' },
  { name: 'FastAPI',       Icon: SiFastapi,     color: '#009688' },
  { name: 'Python',        Icon: SiPython,      color: '#FFD43B' },
  { name: 'JavaScript',    Icon: SiJavascript,  color: '#F7DF1E' },
  { name: 'PostgreSQL',    Icon: SiPostgresql,  color: '#4169E1' },
  { name: 'Tailwind CSS',  Icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'Framer Motion', Icon: SiFramer,      color: '#FFFFFF' },
  { name: 'Git',           Icon: SiGit,         color: '#F05032' },
];

const total = groups.reduce((n, g) => n + g.skills.length, 0);

/* HD backdrop per category (Unsplash photos, stored in /public/skills) */
const backdrops = {
  frontend: '/skills/frontend.webp',
  backend:  '/skills/backend.webp',
  tools:    '/skills/tools.webp',
  soft:     '/skills/soft.webp',
};

/* Glow colour of the letter outline for each category */
const accents = { frontend: '#61DAFB', backend: '#4F8CFF', tools: '#FF4FD8', soft: '#FFB547' };

const REVEAL_TIME = 1.5;
const LETTER_FONT = '"Plus Jakarta Sans", sans-serif';
const SPARKS = Array.from({ length: 14 }, (_, i) => ({
  angle: (i / 14) * Math.PI * 2 + (i % 3) * 0.21,
  dist: 120 + ((i * 53) % 200),
  size: 3 + (i % 4) * 2,
  delay: (i % 5) * 0.03,
}));

/* Preload the photos once so the canvas can draw them instantly */
const photoCache = {};
function getPhoto(key) {
  if (!photoCache[key]) {
    const img = new Image();
    img.src = backdrops[key];
    photoCache[key] = img;
  }
  return photoCache[key];
}

/*
 * Find the thickest point of a letter's stroke (centre of the largest circle that fits
 * inside the ink), using a quick distance transform on a small offscreen render.
 * Zooming around this point guarantees the stroke covers the whole screen.
 * Returned in em units relative to the glyph origin/baseline.
 */
const inkCache = {};
function inkCentre(letter) {
  if (inkCache[letter]) return inkCache[letter];
  const F = 200, PAD = 40, W = 260, H = 300;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.font = `800 ${F}px ${LETTER_FONT}`;
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#000';
  ctx.fillText(letter, PAD, H - PAD - 20);
  const data = ctx.getImageData(0, 0, W, H).data;

  // two-pass chamfer distance transform (distance to the nearest non-ink pixel)
  const INF = 1e9;
  const d = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) d[i] = data[i * 4 + 3] > 128 ? INF : 0;
  const D1 = 1, D2 = Math.SQRT2;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x; if (!d[i]) continue;
    if (x > 0) d[i] = Math.min(d[i], d[i - 1] + D1);
    if (y > 0) {
      d[i] = Math.min(d[i], d[i - W] + D1);
      if (x > 0) d[i] = Math.min(d[i], d[i - W - 1] + D2);
      if (x < W - 1) d[i] = Math.min(d[i], d[i - W + 1] + D2);
    }
  }
  let best = 0, bx = W / 2, by = H / 2;
  for (let y = H - 1; y >= 0; y--) for (let x = W - 1; x >= 0; x--) {
    const i = y * W + x; if (!d[i]) continue;
    if (x < W - 1) d[i] = Math.min(d[i], d[i + 1] + D1);
    if (y < H - 1) {
      d[i] = Math.min(d[i], d[i + W] + D1);
      if (x < W - 1) d[i] = Math.min(d[i], d[i + W + 1] + D2);
      if (x > 0) d[i] = Math.min(d[i], d[i + W - 1] + D2);
    }
    if (d[i] > best) { best = d[i]; bx = x; by = y; }
  }
  const res = { dx: (bx - PAD) / F, dy: (by - (H - PAD - 20)) / F, r: best / F };
  inkCache[letter] = res;
  return res;
}

/* Exact screen geometry of the first letter of a category name */
function measureLetter(key) {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const el = document.querySelector(`[data-skill-key="${key}"]`);
  const node = el && [...el.childNodes].find(n => n.nodeType === 3 && n.textContent.trim());
  const letter = (node?.textContent.trim()[0] || key[0]).toUpperCase();
  const fs = el ? parseFloat(getComputedStyle(el).fontSize) : 80;

  // glyph origin (x) and baseline (y) on screen
  let x = w * 0.1, baseline = h * 0.5;
  if (node) {
    const range = document.createRange();
    const start = node.textContent.indexOf(node.textContent.trim()[0]);
    range.setStart(node, start);
    range.setEnd(node, start + 1);
    const r = range.getBoundingClientRect();
    const m = document.createElement('canvas').getContext('2d');
    m.font = `800 ${fs}px ${LETTER_FONT}`;
    const tm = m.measureText(letter);
    const asc = tm.fontBoundingBoxAscent ?? fs * 0.9;
    const desc = tm.fontBoundingBoxDescent ?? fs * 0.25;
    x = r.left;
    baseline = r.top + (r.height - (asc + desc)) / 2 + asc;
  }

  const ink = inkCentre(letter);
  const ox = x + ink.dx * fs;
  const oy = baseline + ink.dy * fs;
  const far = Math.hypot(Math.max(ox, w - ox), Math.max(oy, h - oy));
  const S = Math.max((far / Math.max(ink.r * fs, 1)) * 1.08, 20);

  return { key, letter, fs, x, baseline, ox, oy, S, w, h, id: `${key}-${Date.now()}` };
}

/* Draw an image like CSS object-fit: cover into a rect */
function drawCover(ctx, img, x, y, w, h) {
  const ir = img.naturalWidth / img.naturalHeight;
  const r = w / h;
  let sw = img.naturalWidth, sh = img.naturalHeight, sx = 0, sy = 0;
  if (ir > r) { sw = sh * r; sx = (img.naturalWidth - sw) / 2; }
  else { sh = sw / r; sy = (img.naturalHeight - sh) / 2; }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

/* Full-screen photo layer (only transform/opacity ever animate) */
function Photo({ src, drift }) {
  return (
    <motion.div style={{ y: drift, position: 'absolute', left: 0, right: 0, top: '-9%', height: '118%' }}>
      <img src={src} alt="" className="skills-kenburns" loading="lazy" decoding="async" />
    </motion.div>
  );
}

/*
 * "Letter zoom-through" transition, drawn on a canvas for smoothness:
 * the first letter of the new category zooms in exactly where it sits in the name,
 * acting as a window onto the new photo (outlined in the category colour, with a
 * flash and sparks), until its stroke fills the screen. The old photo eases back and dims.
 */
function Backdrop({ active, label, drift }) {
  const [base, setBase]     = useState(active);
  const [reveal, setReveal] = useState(null);
  const canvasRef = useRef(null);

  // Warm the photo cache only when the Skills section is getting close, so these large
  // photos never compete with the hero image on first load
  useEffect(() => {
    const el = document.getElementById('skills');
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { Object.keys(backdrops).forEach(getPhoto); io.disconnect(); }
    }, { rootMargin: '150% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (active === (reveal?.key ?? base)) return;
    if (reveal) setBase(reveal.key); // interrupted: settle the previous one instantly
    setReveal(measureLetter(active));
  }, [active]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!reveal) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { w, h, ox, oy, S, fs, x, baseline, letter, key } = reveal;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext('2d');
    const img = getPhoto(key);
    const accent = accents[key];
    const font = `800 ${fs}px ${LETTER_FONT}`;

    const draw = p => {
      const s = Math.pow(S, p);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, w, h);

      // 1. the letter shape, zoomed about its thickest point
      ctx.save();
      ctx.translate(ox, oy); ctx.scale(s, s); ctx.translate(-ox, -oy);
      ctx.font = font; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = '#fff';
      ctx.fillText(letter, x, baseline);
      ctx.restore();

      // 2. the new photo, painted only inside the letter (fixed framing = a window)
      if (img.complete && img.naturalWidth) {
        ctx.globalCompositeOperation = 'source-in';
        drawCover(ctx, img, 0, -h * 0.09 + drift.get(), w, h * 1.18);
        ctx.globalCompositeOperation = 'source-over';
      }

      // 3. glowing outline that rides the edge, fading as it grows
      const a = p < 0.5 ? 1 : Math.max(0, 1 - (p - 0.5) / 0.35);
      if (a > 0) {
        ctx.save();
        ctx.globalAlpha = a;
        ctx.translate(ox, oy); ctx.scale(s, s); ctx.translate(-ox, -oy);
        ctx.font = font; ctx.lineWidth = 2.5 / s; ctx.strokeStyle = accent;
        ctx.shadowColor = accent; ctx.shadowBlur = s < 6 ? 18 : 0;
        ctx.strokeText(letter, x, baseline);
        ctx.restore();
      }
    };

    draw(0);
    const controls = animate(0, 1, {
      duration: REVEAL_TIME,
      ease: [0.55, 0, 0.35, 1],
      onUpdate: draw,
      onComplete: () => { setBase(key); setReveal(null); },
    });
    return () => controls.stop();
  }, [reveal, drift]);

  const accent = reveal ? accents[reveal.key] : accents[base];

  return (
    <div className="skills-backdrop" aria-hidden="true">
      {/* Current photo — eases back and dims while the next one opens through the letter */}
      <motion.div
        key={`base-${base}`}
        className="skills-layer"
        animate={reveal ? { scale: 1.12, opacity: 0.35 } : { scale: 1, opacity: 1 }}
        transition={reveal ? { duration: REVEAL_TIME, ease: [0.55, 0, 0.35, 1] } : { duration: 0 }}
        style={{ transformOrigin: reveal ? `${reveal.ox}px ${reveal.oy}px` : '50% 50%' }}
      >
        <Photo src={backdrops[base]} drift={drift} />
      </motion.div>

      {reveal && (
        <>
          <canvas
            key={`cv-${reveal.id}`}
            ref={canvasRef}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 2 }}
          />

          {/* Flash + sparks from the letter */}
          <div
            key={`fx-${reveal.id}`}
            style={{ position: 'absolute', left: reveal.ox, top: reveal.oy, width: 0, height: 0, zIndex: 3 }}
          >
            <motion.span
              initial={{ scale: 0, opacity: 0.9 }}
              animate={{ scale: 5, opacity: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              style={{
                position: 'absolute', left: -40, top: -40, width: 80, height: 80, borderRadius: '50%',
                background: `radial-gradient(circle, #ffffff 0%, ${accent} 35%, transparent 70%)`,
                willChange: 'transform, opacity',
              }}
            />
            {SPARKS.map((s, i) => (
              <motion.span
                key={i}
                initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                animate={{ x: Math.cos(s.angle) * s.dist, y: Math.sin(s.angle) * s.dist, scale: 0, opacity: 0 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: s.delay }}
                style={{
                  position: 'absolute', left: -s.size / 2, top: -s.size / 2, width: s.size, height: s.size,
                  borderRadius: '50%', background: accent, willChange: 'transform, opacity',
                }}
              />
            ))}
          </div>
        </>
      )}

      {/* Readability overlays — kept light so the photo stays vivid:
          darker only behind the names on the left, a soft vignette, and fades into black top & bottom */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(90deg, rgba(10,10,10,0.78) 0%, rgba(10,10,10,0.42) 38%, rgba(10,10,10,0.12) 70%, rgba(10,10,10,0.3) 100%)',
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 65% 50%, transparent 35%, rgba(10,10,10,0.55) 100%)',
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(180deg, #0a0a0a 0%, transparent 14%, transparent 86%, #0a0a0a 100%)',
      }} />

      {/* Giant ghost word of the active category */}
      <AnimatePresence mode="wait">
        <motion.span
          key={label}
          initial={{ y: '40%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-40%', opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="skills-ghost"
        >
          {label}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

function SkillTile({ skill, i, show }) {
  const [hovered, setHovered] = useState(false);
  const light = hovered;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      animate={show ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 220, damping: 22, delay: 0.04 + i * 0.06 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative', overflow: 'hidden',
        // Flips to solid white on hover
        // Translucent dark card (no live backdrop blur — that re-renders every frame over a moving photo)
        background: light ? '#ffffff' : 'rgba(16,16,16,0.62)',
        border: `1px solid ${light ? '#ffffff' : 'rgba(255,255,255,0.14)'}`,
        borderRadius: '20px', padding: '22px',
        display: 'flex', flexDirection: 'column', gap: '22px',
        cursor: 'default',
        boxShadow: light ? '0 24px 60px rgba(0,0,0,0.45)' : '0 10px 30px rgba(0,0,0,0.25)',
        transition: 'background 0.35s, border-color 0.35s, box-shadow 0.35s',
      }}
    >
      {/* Big real logo on a dark tile; glows in its brand colour on hover */}
      <span style={{
        width: 80, height: 80, borderRadius: '22px', flexShrink: 0,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        background: '#141414', border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: light ? `0 0 40px ${skill.color}77` : '0 8px 20px rgba(0,0,0,0.35)',
        transform: light ? 'rotate(-6deg) scale(1.06)' : 'none',
        transition: 'box-shadow 0.35s, transform 0.4s cubic-bezier(0.34,1.56,0.64,1)',
      }}>
        <skill.Icon size={46} color={skill.color} aria-hidden="true" />
      </span>
      <div>
        <div style={{
          fontSize: '17px', fontWeight: 700, fontFamily: FONT, letterSpacing: '-0.02em',
          color: light ? '#0f172a' : '#ffffff', marginBottom: '3px', transition: 'color 0.35s',
        }}>
          {skill.name}
        </div>
        <div style={{ fontSize: '13px', fontFamily: FONT, color: light ? '#6b7280' : '#a3a3a3', transition: 'color 0.35s' }}>
          {skill.type}
        </div>
      </div>
    </motion.div>
  );
}

/* One category on the right: two columns that scroll at different speeds */
function GroupBlock({ group, index }) {
  const blockRef = useRef(null);
  const { ref: viewRef, inView } = useInView({ triggerOnce: false, threshold: 0.12 });
  const { scrollYProgress } = useScroll({ target: blockRef, offset: ['start end', 'end start'] });
  const slow = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const fast = useTransform(scrollYProgress, [0, 1], [120, -120]);

  const left  = group.skills.filter((_, i) => i % 2 === 0);
  const right = group.skills.filter((_, i) => i % 2 === 1);
  const setRefs = node => { blockRef.current = node; viewRef(node); };

  return (
    <div ref={setRefs} id={`skills-${group.key}`} data-group={group.key} className="skills-group">
      <div className="skills-group-head">
        <span style={{ fontSize: '13px', fontWeight: 700, color: '#6b7280', fontFamily: FONT }}>
          {String(index + 1).padStart(2, '0')}
        </span>
        <span style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.16)' }} />
        <span style={{ fontSize: '13px', fontWeight: 600, color: '#a3a3a3', fontFamily: FONT }}>
          {group.skills.length} skills
        </span>
      </div>
      <p className="skills-group-blurb" style={{ fontFamily: FONT }}>{group.blurb}</p>

      <div className="skills-cols">
        <motion.div className="skills-col" style={{ y: slow }}>
          {left.map((s, i) => <SkillTile key={s.name} skill={s} i={i * 2} show={inView} />)}
        </motion.div>
        <motion.div className="skills-col skills-col-offset" style={{ y: fast }}>
          {right.map((s, i) => <SkillTile key={s.name} skill={s} i={i * 2 + 1} show={inView} />)}
        </motion.div>
      </div>
    </div>
  );
}

export default function Skills() {
  const [active, setActive] = useState(groups[0].key);
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.05 });
  const rightRef = useRef(null);

  // Progress line beside the big category names
  const { scrollYProgress } = useScroll({ target: rightRef, offset: ['start 60%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 24 });

  // Which category is crossing the middle of the screen
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.dataset.group); }),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    rightRef.current?.querySelectorAll('[data-group]').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const jump = key => {
    const el = document.getElementById(`skills-${key}`);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 140, behavior: 'smooth' });
  };

  const current = groups.find(g => g.key === active);

  // Backdrop photo drifts slowly as you scroll through the stage
  const stageRef = useRef(null);
  const { scrollYProgress: stageProgress } = useScroll({ target: stageRef, offset: ['start end', 'end start'] });
  const drift = useTransform(stageProgress, [0, 1], [-60, 60]);

  return (
    <section id="skills" ref={ref} data-nav-theme="dark" style={{ background: '#0a0a0a', padding: '100px 24px 80px' }}>
      <div style={{ maxWidth: '1180px', margin: '0 auto' }}>

        {/* ── Intro ── */}
        <div
          className="flex-col-mobile"
          style={{
            display: 'flex', gap: '48px', alignItems: 'flex-end', marginBottom: '64px',
            opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(20px)', transition: 'all 0.6s ease',
          }}
        >
          <div style={{ flex: '0 0 auto', maxWidth: '440px' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', border: '1px solid #3a3a3a', borderRadius: '999px',
              padding: '5px 16px', fontSize: '13px', color: '#d1d5db', fontFamily: FONT, fontWeight: 500, marginBottom: '20px',
            }}>
              Skills
            </div>
            <h2 style={{
              fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, color: '#ffffff', lineHeight: 1.15,
              fontFamily: FONT, letterSpacing: '-0.03em', margin: 0,
            }}>
              The Toolkit Behind Every Build
            </h2>
          </div>
          <p style={{ flex: 1, fontSize: '14px', color: '#a3a3a3', lineHeight: 1.75, fontFamily: FONT, margin: 0 }}>
            {total} languages, frameworks, tools and habits I reach for daily — sharpened on real products, not just tutorials.
            Scroll to explore each area.
          </p>
        </div>

        {/* ── Pinned names | scrolling skills, over a full-screen photo backdrop ── */}
        <div ref={stageRef} className="skills-stage">
        <Backdrop active={active} label={current.label} drift={drift} />
        <div className="skills-scroll">
          <aside className="skills-left">
            <div style={{ display: 'flex', gap: '22px' }}>
              {/* Progress track */}
              <div className="skills-track" aria-hidden="true">
                <motion.span style={{ scaleY: progress }} />
              </div>

              <nav aria-label="Skill categories" className="skills-names">
                {groups.map((g, i) => {
                  const on = g.key === active;
                  return (
                    <button
                      key={g.key}
                      onClick={() => jump(g.key)}
                      aria-current={on ? 'true' : undefined}
                      className="skills-name"
                      data-skill-key={g.key}
                      style={{
                        color: on ? '#ffffff' : 'transparent',
                        WebkitTextStroke: on ? '0px #ffffff' : '1.5px rgba(255,255,255,0.38)',
                        transform: on ? 'translateX(14px)' : 'none',
                        textShadow: on ? '0 10px 40px rgba(0,0,0,0.5)' : 'none',
                      }}
                    >
                      <sup style={{
                        fontSize: '13px', fontWeight: 700, color: on ? '#ffffff' : 'rgba(255,255,255,0.38)', WebkitTextStroke: 0,
                        marginRight: '10px', verticalAlign: 'top', letterSpacing: 0,
                      }}>
                        {String(i + 1).padStart(2, '0')}
                      </sup>
                      {g.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Live caption for the active group */}
            <div className="skills-caption">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.key}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}
                >
                  {current.skills.slice(0, 6).map(s => (
                    <span key={s.name} title={s.name} style={{
                      width: 38, height: 38, borderRadius: '11px', background: 'rgba(20,20,20,0.85)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <s.Icon size={20} color={s.color} aria-hidden="true" />
                    </span>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </aside>

          <div ref={rightRef} className="skills-right">
            {groups.map((g, i) => <GroupBlock key={g.key} group={g} index={i} />)}
          </div>
        </div>
        </div>

        {/* ── Core stack marquee ── */}
        <div
          style={{
            // Full-bleed: break out of the centred container to span the whole viewport
            width: '100vw', marginLeft: 'calc(50% - 50vw)',
            marginTop: '72px', background: '#141414', overflow: 'hidden',
            borderTop: '1px solid #222', borderBottom: '1px solid #222',
            padding: '22px 0', position: 'relative',
          }}
        >
          <div className="skills-marquee" style={{ display: 'flex', width: 'max-content' }}>
            {[...coreStack, ...coreStack].map(({ name, Icon, color }, i) => (
              <span key={i} style={{
                display: 'inline-flex', alignItems: 'center', gap: '28px', paddingRight: '28px',
                fontSize: '18px', fontWeight: 700, fontFamily: FONT, letterSpacing: '-0.02em',
                color: '#ffffff', whiteSpace: 'nowrap',
              }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                  <Icon size={22} color={color} aria-hidden="true" />
                  {name}
                </span>
                <span style={{ color: '#4a4a4a', fontSize: '14px' }}>✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
