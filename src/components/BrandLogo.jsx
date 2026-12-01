// Start Smart brand lockup: SE emblem (/logo.jpg) + bold two-tone display wordmark.
// `width` is the approximate overall width in px; `onDark` renders text in white.
const BrandLogo = ({ width = 150, onDark = false, style }) => {
  const font = Math.max(15, Math.round(width / 6.9));
  const mark = Math.round(font * 1.68);

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: Math.round(font * 0.44),
        flexShrink: 0,
        lineHeight: 1,
        userSelect: 'none',
        ...style,
      }}
    >
      <img
        src="/logo.jpg"
        alt="Start Smart SE logo"
        width={mark}
        height={mark}
        decoding="async"
        style={{
          width: mark,
          height: mark,
          borderRadius: Math.round(mark * 0.26),
          objectFit: 'cover',
          flexShrink: 0,
          display: 'block',
          border: onDark
            ? '1px solid rgba(255, 255, 255, 0.35)'
            : '1px solid rgba(11, 42, 107, 0.12)',
          boxShadow: onDark
            ? '0 4px 12px rgba(0, 0, 0, 0.25)'
            : '0 6px 16px -4px rgba(11, 42, 107, 0.22), 0 1px 2px rgba(0, 0, 0, 0.06)',
        }}
      />
      <span
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: font,
          fontWeight: 800,
          letterSpacing: '-0.038em',
          whiteSpace: 'nowrap',
          display: 'inline-flex',
          alignItems: 'baseline',
          gap: '0.2em',
        }}
      >
        <span style={{ color: onDark ? '#ffffff' : '#0b1c3e' }}>Start</span>
        <span
          style={
            onDark
              ? { color: '#bfdbfe' }
              : {
                  background: 'linear-gradient(135deg, #1d5fe6 0%, #3b82f6 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }
          }
        >
          Smart
        </span>
      </span>
    </span>
  );
};

export default BrandLogo;
