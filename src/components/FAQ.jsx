import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, AnimatePresence } from 'framer-motion';
import { FAQS } from '../lib/faq';

const FONT = '"Plus Jakarta Sans", sans-serif';

/* FAQPage structured data built from the same visible content */
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

function Item({ item, i, open, onToggle, inView }) {
  return (
    <div
      style={{
        borderBottom: '1px solid #e5e7eb',
        opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(14px)',
        transition: `opacity 0.5s ease ${i * 0.06}s, transform 0.5s ease ${i * 0.06}s`,
      }}
    >
      <h3 style={{ margin: 0 }}>
        <button
          onClick={onToggle}
          aria-expanded={open}
          style={{
            width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px',
            background: 'none', border: 'none', cursor: 'pointer', padding: '22px 0', textAlign: 'left',
            fontFamily: FONT, fontSize: '17px', fontWeight: 700, letterSpacing: '-0.02em', color: '#0f172a',
          }}
        >
          {item.q}
          <span
            aria-hidden="true"
            style={{
              flexShrink: 0, width: 34, height: 34, borderRadius: '50%',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              background: open ? '#0f172a' : '#f3f4f6', color: open ? '#ffffff' : '#0f172a',
              transform: open ? 'rotate(45deg)' : 'none', fontSize: '18px', lineHeight: 1,
              transition: 'background 0.25s, color 0.25s, transform 0.3s cubic-bezier(0.34,1.56,0.64,1)',
            }}
          >
            +
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <p style={{ margin: '0 0 22px', maxWidth: '640px', fontSize: '15px', lineHeight: 1.75, color: '#6b7280', fontFamily: FONT }}>
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="faq" ref={ref} style={{ background: '#ffffff', padding: '100px 24px' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="flex-col-mobile" style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', gap: '64px', alignItems: 'flex-start' }}>
        <div style={{
          flex: '0 0 340px', position: 'sticky', top: '110px', fontFamily: FONT,
          opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(20px)', transition: 'all 0.6s ease',
        }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', border: '1px solid #d1d5db', borderRadius: '999px',
            padding: '5px 16px', fontSize: '13px', color: '#374151', fontWeight: 500, marginBottom: '20px',
          }}>
            FAQ
          </div>
          <h2 style={{ margin: '0 0 16px', fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, color: '#0f172a', lineHeight: 1.15, letterSpacing: '-0.03em' }}>
            Questions people ask before hiring me
          </h2>
          <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.75, color: '#6b7280' }}>
            Hiring a React or full stack developer in Nagercoil, Chennai or anywhere in Tamil Nadu? Here are quick answers.
          </p>
        </div>

        <div style={{ flex: 1, borderTop: '1px solid #e5e7eb' }}>
          {FAQS.map((item, i) => (
            <Item
              key={item.q}
              item={item}
              i={i}
              open={open === i}
              onToggle={() => setOpen(o => (o === i ? -1 : i))}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
