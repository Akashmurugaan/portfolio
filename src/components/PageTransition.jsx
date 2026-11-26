import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const FONT = '"Plus Jakarta Sans", sans-serif';
const EASE = [0.76, 0, 0.24, 1];
const SWEEP = 0.75;   // seconds for a panel to cross the screen
const Z = 100000;     // above everything, including the floating chat button

/*
 * Full-screen "curtain" between pages.
 * phase 'cover'  → grey then black panels sweep up from the bottom (curved leading edge),
 *                  the destination name rises in letter by letter → onCovered()
 * phase 'reveal' → panels sweep off the top (curved trailing edge) → onRevealed()
 */
export default function PageTransition({ phase, label, onCovered, onRevealed }) {
  const reduce = useReducedMotion();
  const active = phase !== 'idle';
  const covering = phase === 'cover';

  // reduced motion: a plain quick fade
  if (reduce) {
    return (
      <AnimatePresence>
        {active && (
          <motion.div
            key="fade"
            initial={{ opacity: 0 }}
            animate={{ opacity: covering ? 1 : 0 }}
            transition={{ duration: 0.25 }}
            onAnimationComplete={() => (covering ? onCovered() : onRevealed())}
            style={{ position: 'fixed', inset: 0, zIndex: Z, background: '#0a0a0a' }}
          />
        )}
      </AnimatePresence>
    );
  }

  const panelY = covering ? '0%' : '-100%';

  return (
    <div
      aria-hidden={!active}
      style={{ position: 'fixed', inset: 0, zIndex: Z, pointerEvents: active ? 'all' : 'none' }}
    >
      {active && (
        <>
          {/* Accent panel — leads in, trails out */}
          <motion.div
            key={`accent-${label.title}`}
            initial={{ y: '100%' }}
            animate={{ y: panelY }}
            transition={{ duration: SWEEP, ease: EASE, delay: covering ? 0 : 0.12 }}
            style={{ position: 'absolute', inset: 0, background: '#e5e7eb' }}
          />

          {/* Main black panel */}
          <motion.div
            key={`main-${label.title}`}
            initial={{ y: '100%' }}
            animate={{ y: panelY }}
            transition={{ duration: SWEEP, ease: EASE, delay: covering ? 0.1 : 0 }}
            onAnimationComplete={() => {
              if (covering) setTimeout(onCovered, 380);   // hold so the title can be read
              else onRevealed();
            }}
            style={{ position: 'absolute', inset: 0, background: '#0a0a0a', fontFamily: FONT }}
          >
            {/* Curved leading edge on the way in, flattens as it lands */}
            <motion.div
              initial={{ scaleY: 1 }}
              animate={{ scaleY: 0 }}
              transition={{ duration: SWEEP, ease: EASE, delay: 0.1 }}
              style={{
                position: 'absolute', left: '-10%', right: '-10%', bottom: '100%', height: '14vh',
                background: '#0a0a0a', borderRadius: '50% 50% 0 0 / 100% 100% 0 0', transformOrigin: 'bottom',
              }}
            />
            {/* Curved trailing edge on the way out */}
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: covering ? 0 : 1 }}
              transition={{ duration: SWEEP, ease: EASE }}
              style={{
                position: 'absolute', left: '-10%', right: '-10%', top: '100%', height: '14vh',
                background: '#0a0a0a', borderRadius: '0 0 50% 50% / 0 0 100% 100%', transformOrigin: 'top',
              }}
            />

            {/* Slowly turning rings */}
            <motion.svg
              viewBox="0 0 200 200" fill="none"
              animate={{ rotate: covering ? 25 : 60 }}
              transition={{ duration: 2.2, ease: 'easeOut' }}
              style={{
                position: 'absolute', left: '50%', top: '50%', width: 'min(120vw, 1100px)', aspectRatio: '1',
                x: '-50%', y: '-50%', opacity: 0.08,
              }}
            >
              {[34, 56, 76, 96].map((r, i) => (
                <circle key={r} cx="100" cy="100" r={r} stroke="#ffffff" strokeWidth={0.8 - i * 0.12} />
              ))}
            </motion.svg>

            {/* Destination title */}
            <div style={{
              position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: '18px', color: '#ffffff',
            }}>
              <div style={{ overflow: 'hidden' }}>
                <motion.div
                  initial={{ y: '110%' }}
                  animate={{ y: covering ? '0%' : '-110%' }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: covering ? 0.45 : 0 }}
                  style={{
                    display: 'flex', gap: '14px', alignItems: 'center',
                    fontSize: '13px', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8a8a8a',
                  }}
                >
                  <span style={{ color: '#ffffff' }}>{label.index}</span>
                  <span style={{ width: 32, height: 1, background: '#3a3a3a' }} />
                  {label.caption}
                </motion.div>
              </div>

              <h2 aria-label={label.title} style={{
                margin: 0, display: 'flex', overflow: 'hidden', paddingBottom: '0.06em',
                fontSize: 'clamp(72px, 15vw, 230px)', fontWeight: 800, letterSpacing: '-0.06em', lineHeight: 0.9,
              }}>
                {label.title.split('').map((ch, i) => (
                  <motion.span
                    key={i}
                    initial={{ y: '110%' }}
                    animate={{ y: covering ? '0%' : '-110%' }}
                    transition={{
                      duration: 0.7, ease: [0.22, 1, 0.36, 1],
                      delay: covering ? 0.4 + i * 0.05 : i * 0.03,
                    }}
                    style={{
                      display: 'inline-block',
                      // last letter outlined, like the rest of the site's headings
                      ...(i === label.title.length - 1 ? { color: 'transparent', WebkitTextStroke: '2px #ffffff' } : {}),
                    }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </h2>
            </div>
          </motion.div>
        </>
      )}
    </div>
  );
}
