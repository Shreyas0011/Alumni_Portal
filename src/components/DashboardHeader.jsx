import { Search, Settings, Command } from 'lucide-react';
import NotificationBell from './NotificationBell';
import { openSearch } from '../lib/search';

const DashboardHeader = ({ title, subtitle }) => {
  return (
    <div
      className="dashboard-header"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem 1.5rem',
        marginBottom: '2.25rem',
        paddingBottom: '1.35rem',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div style={{ flex: '1 1 260px', minWidth: 0 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 4.2vw, 1.95rem)', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '0.25rem', textWrap: 'balance' }}>
          {title}
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', fontWeight: 500 }}>{subtitle}</p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flex: '1 1 280px', maxWidth: '420px', justifyContent: 'flex-end' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 0 }}>
          <Search size={16} style={{ position: 'absolute', left: '0.95rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)', pointerEvents: 'none' }} />
          <input
            type="text"
            readOnly
            onFocus={(e) => { e.target.blur(); openSearch(); }}
            onClick={() => openSearch()}
            aria-label="Search people, jobs and events"
            placeholder="Search people, jobs, events…"
            style={{
              padding: '0.62rem 3.2rem 0.62rem 2.55rem',
              background: 'rgba(255, 255, 255, 0.72)',
              WebkitBackdropFilter: 'blur(18px) saturate(180%)',
              backdropFilter: 'blur(18px) saturate(180%)',
              border: '1px solid rgba(255, 255, 255, 0.92)',
              boxShadow: '0 0 0 1px rgba(15, 23, 42, 0.07), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
              borderRadius: '999px',
              fontSize: '0.85rem',
              cursor: 'pointer',
            }}
          />
          <div style={{
            position: 'absolute',
            right: '0.65rem',
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            alignItems: 'center',
            gap: '2px',
            background: 'rgba(15, 23, 42, 0.05)',
            padding: '2px 7px',
            borderRadius: '999px',
            color: 'var(--text-muted)',
            fontSize: '0.66rem',
            fontWeight: 700,
            pointerEvents: 'none',
          }}>
            <Command size={10} /> K
          </div>
        </div>

        <NotificationBell />

        <button type="button" className="btn-icon btn-ghost" style={{ flexShrink: 0, borderRadius: '50%' }} aria-label="Settings">
          <Settings size={18} />
        </button>
      </div>
    </div>
  );
};

export default DashboardHeader;
