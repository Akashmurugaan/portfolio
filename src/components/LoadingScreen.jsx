const FONT = '"Plus Jakarta Sans", sans-serif';

export default function LoadingScreen({ fading }) {
  return (
    <div style={{
      position:       'fixed',
      inset:          0,
      zIndex:         99999,
      background:     '#040507',
      display:        'flex',
      flexDirection:  'column',
      alignItems:     'center',
      justifyContent: 'center',
      gap:            '40px',
      opacity:        fading ? 0 : 1,
      transition:     'opacity 0.5s ease',
      pointerEvents:  fading ? 'none' : 'all',
    }}>

      {/* Animated squares loader */}
      <div className="loader">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="loader-square" />
        ))}
      </div>

      {/* Logo text */}
      <div style={{ textAlign: 'center' }}>
        <div style={{
          fontSize:      '22px',
          fontWeight:    900,
          fontFamily:    FONT,
          letterSpacing: '-0.04em',
          color:         '#eeeeee',
          WebkitTextStroke: '1.5px rgba(255,255,255,0.2)',
          lineHeight:    1,
          marginBottom:  '6px',
        }}>
          code - with  - passion <span style={{
            WebkitTextStroke: 'none',
            background: 'linear-gradient(135deg, #38bdf8, #2563eb)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}> *</span>
        </div>
        <div style={{
          fontSize:      '11px',
          color:         '#eeeeee',
          fontFamily:    FONT,
          fontWeight:    700,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
        }}>
          Loading Portfolio…
        </div>
      </div>
    </div>
  );
}
