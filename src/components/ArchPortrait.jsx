import { useRef } from 'react';
import { motion, useAnimationFrame, useReducedMotion } from 'framer-motion';
import {
  SiReact, SiFastapi, SiPython, SiPostgresql, SiJavascript, SiTailwindcss, SiNodedotjs, SiAngular,
} from 'react-icons/si';

const EASE = [0.22, 1, 0.36, 1];

// Background-removed portrait (head to knee, transparent WebP in /public)
const PORTRAIT = '/akash-cutout.webp';

/* Skill logos that orbit the head (official brand colours) */
const ORBIT = [
  { name: 'React',      Icon: SiReact,       color: '#61DAFB' },
  { name: 'FastAPI',    Icon: SiFastapi,     color: '#009688' },
  { name: 'Python',     Icon: SiPython,      color: '#FFD43B' },
  { name: 'PostgreSQL', Icon: SiPostgresql,  color: '#4169E1' },
  { name: 'JavaScript', Icon: SiJavascript,  color: '#F7DF1E' },
  { name: 'Tailwind',   Icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'Node.js',    Icon: SiNodedotjs,   color: '#5FA04E' },
  { name: 'Angular',    Icon: SiAngular,     color: '#DD0031' },
];
const ORBIT_SECONDS = 16;

/*
 * A tilted ring around the head (slanting up to the right). Each logo travels the
 * ellipse: on the far side it passes BEHIND the head (smaller, dimmer), on the near
 * side IN FRONT of it (larger). Driven per-frame with transforms only — no re-renders.
 */
function HeadOrbit({ ready }) {
  const ringRef   = useRef(null);
  const backRefs  = useRef([]);
  const frontRefs = useRef([]);
  const reduce = useReducedMotion();

  useAnimationFrame(time => {
    const ring = ringRef.current;
    if (!ring) return;
    const rx = ring.offsetWidth / 2;
    const ry = ring.offsetHeight / 2;
    const t = reduce ? 0.12 : time / 1000 / ORBIT_SECONDS;
    ORBIT.forEach((_, i) => {
      const a = (t + i / ORBIT.length) * Math.PI * 2;
      const x = Math.cos(a) * rx;
      const y = Math.sin(a) * ry;
      const depth = Math.sin(a);                 // +1 nearest the viewer, -1 farthest
      const scale = 0.72 + 0.38 * ((depth + 1) / 2);
      const tf = `translate(${x}px, ${y}px) scale(${scale})`;
      const front = depth > 0;
      const b = backRefs.current[i];
      const f = frontRefs.current[i];
      if (b) { b.style.transform = tf; b.style.opacity = front ? 0 : 0.55 + 0.25 * (depth + 1); }
      if (f) { f.style.transform = tf; f.style.opacity = front ? 1 : 0; }
    });
  });

  const chip = (s, i, refs) => (
    <span key={s.name} ref={el => { refs.current[i] = el; }} className="hero-orbit-chip" title={s.name}>
      <span className="hero-orbit-chip-inner">
        <s.Icon size={14} color={s.color} aria-hidden="true" />
      </span>
    </span>
  );

  // Two sibling layers so the portrait can sit between them (back z:1, front z:4)
  const layer = (cls, z, arc, refs, ringR) => (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
      transition={{ duration: 1, ease: EASE, delay: 1.3 }}
      className={`hero-orbit ${cls}`}
      style={{ zIndex: z }}
    >
      <div ref={ringR} className="hero-orbit-ring">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d={arc} vectorEffect="non-scaling-stroke" />
        </svg>
        {ORBIT.map((s, i) => chip(s, i, refs))}
      </div>
    </motion.div>
  );

  return (
    <>
      {/* far half of the ring + far logos — behind the portrait */}
      {layer('hero-orbit-back', 1, 'M0,50 A50,50 0 0 1 100,50', backRefs, ringRef)}
      {/* near half of the ring + near logos — in front of the portrait */}
      {layer('hero-orbit-front', 4, 'M0,50 A50,50 0 0 0 100,50', frontRefs, null)}
    </>
  );
}

/*
 * The dark arch with the cut-out portrait standing in it (head breaking out over the top)
 * and the skill-logo halo. Used by the Home hero and the About page.
 * Must sit inside an element that defines the --arch size and is position: relative.
 */
export default function ArchPortrait({ ready, alt, priority = false }) {
  return (
    <>
      {/* Dark arch backdrop — opens upward */}
      <motion.div
        initial={{ clipPath: 'inset(100% 0% 0% 0% round 999px 999px 32px 32px)' }}
        animate={{ clipPath: ready
          ? 'inset(0% 0% 0% 0% round 999px 999px 32px 32px)'
          : 'inset(100% 0% 0% 0% round 999px 999px 32px 32px)' }}
        transition={{ duration: 1.2, ease: EASE, delay: 0.25 }}
        className="hero2-arch"
      >
        <div aria-hidden="true" className="hero2-arch-glow" />
        <svg aria-hidden="true" viewBox="0 0 200 200" fill="none" className="hero2-arch-rings">
          {[34, 56, 76, 96].map((r, i) => (
            <circle key={r} cx="100" cy="100" r={r} stroke="white" strokeWidth={0.9 - i * 0.15} />
          ))}
        </svg>
      </motion.div>

      {/* Cut-out portrait: inside the arch at the bottom, breaking out over its top */}
      <div className="hero2-person-clip">
        <motion.img
          src={PORTRAIT}
          alt={alt}
          className="hero2-person"
          style={{ x: '-50%' }}
          // no opacity fade: often the page's largest element, and Google only times it once visible
          fetchpriority={priority ? 'high' : undefined}
          decoding="async"
          initial={{ y: '18%' }}
          animate={ready ? { y: '0%' } : { y: '18%' }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.75 }}
        />
      </div>

      {/* Skill logos orbiting the head on a tilted 3D ring */}
      <HeadOrbit ready={ready} />
    </>
  );
}
