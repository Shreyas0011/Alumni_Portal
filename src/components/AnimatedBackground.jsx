import { memo } from 'react';

/* Seamless pure Blue & White ambient light canvas for Apple Liquid Glass refraction */
const AnimatedBackground = memo(() => (
  <div
    aria-hidden="true"
    style={{
      position: 'fixed',
      inset: 0,
      width: '100%',
      height: '100%',
      zIndex: -1,
      overflow: 'hidden',
      pointerEvents: 'none',
      backgroundColor: '#f5f9ff',
      backgroundImage:
        'linear-gradient(rgba(29, 95, 230, 0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(29, 95, 230, 0.055) 1px, transparent 1px), linear-gradient(180deg, #ffffff 0%, #f5f9ff 52%, #edf4ff 100%)',
      backgroundSize: '44px 44px, 44px 44px, 100% 100%',
    }}
  >
    {/* Royal Blue Soft Light Pool */}
    <div style={{
      position: 'absolute',
      top: '-10%',
      left: '2%',
      width: '560px',
      height: '560px',
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(29, 95, 230, 0.13) 0%, rgba(59, 130, 246, 0.04) 55%, transparent 74%)',
      filter: 'blur(76px)',
      animation: 'drift-one 28s infinite ease-in-out',
      willChange: 'transform',
    }} />

    {/* Sky Ice Blue Light Pool */}
    <div style={{
      position: 'absolute',
      bottom: '6%',
      right: '4%',
      width: '580px',
      height: '580px',
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(59, 130, 246, 0.12) 0%, rgba(147, 197, 253, 0.04) 55%, transparent 74%)',
      filter: 'blur(84px)',
      animation: 'drift-two 32s infinite ease-in-out',
      willChange: 'transform',
    }} />

    {/* Pale Glacier Highlight */}
    <div style={{
      position: 'absolute',
      top: '46%',
      left: '40%',
      width: '480px',
      height: '480px',
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(96, 165, 250, 0.10) 0%, rgba(191, 219, 254, 0.03) 55%, transparent 74%)',
      filter: 'blur(80px)',
      animation: 'drift-three 26s infinite ease-in-out',
      willChange: 'transform',
    }} />

    {/* Crisp Top-Right Azure Halo */}
    <div style={{
      position: 'absolute',
      top: '2%',
      right: '16%',
      width: '440px',
      height: '440px',
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(37, 99, 235, 0.09) 0%, rgba(147, 197, 253, 0.025) 55%, transparent 74%)',
      filter: 'blur(74px)',
      animation: 'drift-one 24s infinite ease-in-out 2s',
      willChange: 'transform',
    }} />
  </div>
));

AnimatedBackground.displayName = 'AnimatedBackground';

export default AnimatedBackground;
