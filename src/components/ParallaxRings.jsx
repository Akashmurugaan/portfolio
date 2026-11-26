import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';

/* Concentric rings — same look as the featured Services card */
function Rings({ color, size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" fill="none" style={{ display: 'block' }}>
      <circle cx="200" cy="200" r="70"  stroke={color} strokeWidth="1.1" />
      <circle cx="200" cy="200" r="112" stroke={color} strokeWidth="1"   />
      <circle cx="200" cy="200" r="152" stroke={color} strokeWidth="0.8" />
      <circle cx="200" cy="200" r="190" stroke={color} strokeWidth="0.6" />
    </svg>
  );
}

/*
 * Place inside a `position: relative; overflow: hidden` section.
 * Rings slowly drift while the section scrolls through the viewport.
 */
export default function ParallaxRings({ color = '#ffffff', opacity = 0.16 }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const p = useSpring(scrollYProgress, { stiffness: 60, damping: 22, mass: 0.5 });

  const bigY    = useTransform(p, [0, 1], reduce ? [0, 0] : [160, -160]);
  const bigRot  = useTransform(p, [0, 1], reduce ? [0, 0] : [-8, 8]);
  const smallY  = useTransform(p, [0, 1], reduce ? [0, 0] : [-90, 140]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0, opacity }}
    >
      {/* Large set — right side, like the card */}
      <motion.div style={{ position: 'absolute', right: '-220px', top: '50%', marginTop: '-340px', y: bigY, rotate: bigRot }}>
        <Rings color={color} size={680} />
      </motion.div>
      {/* Smaller set — bottom left, moves the other way for depth */}
      <motion.div style={{ position: 'absolute', left: '-180px', bottom: '-60px', y: smallY, opacity: 0.6 }}>
        <Rings color={color} size={420} />
      </motion.div>
    </div>
  );
}
