// Start Smart wordmark (prototype brand): a rising-steps mark + the name.
// `width` is the approximate overall width in px; `onDark` renders it white.
const BrandLogo = ({ width = 150, onDark = false, style }) => {
  const font = Math.max(14, Math.round(width / 7.2));
  const mark = Math.round(font * 1.45);
  return (
    <span
      role="img"
      aria-label="Start Smart"
      style={{ display: 'inline-flex', alignItems: 'center', gap: Math.round(font * 0.45), flexShrink: 0, lineHeight: 1, ...style }}
    >
      <svg width={mark} height={mark} viewBox="0 0 32 32" aria-hidden="true" style={{ flexShrink: 0 }}>
        <rect width="32" height="32" rx="9" fill={onDark ? '#ffffff' : 'var(--blue-700)'} />
        <path d="M8 22h5v-5h5v-5h6" fill="none" stroke={onDark ? 'var(--blue-700)' : '#ffffff'} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="24" cy="12" r="2.6" fill={onDark ? 'var(--blue-700)' : '#ffffff'} />
      </svg>
      <span style={{ fontSize: font, fontWeight: 800, letterSpacing: '-0.02em', color: onDark ? '#ffffff' : 'var(--blue-900)', whiteSpace: 'nowrap' }}>
        Start Smart
      </span>
    </span>
  );
};

export default BrandLogo;
