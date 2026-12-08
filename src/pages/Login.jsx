import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Mail, Lock, Eye, EyeOff, ArrowRight, XCircle, Info,
  Zap, GraduationCap, Landmark, Shield, ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import { homeFor } from '../lib/roles';
import BrandLogo from '../components/BrandLogo';
import './Login.css';

const QUICK_ROLES = [
  {
    role: 'alumni',
    label: 'Alumni',
    email: 'priya@goldman.com',
    icon: Landmark,
    tone: 'alumni',
  },
  {
    role: 'student',
    label: 'Student',
    email: 'student@startsmart.edu',
    icon: GraduationCap,
    tone: 'student',
  },
  {
    role: 'admin',
    label: 'Admin',
    email: 'admin@startsmart.edu',
    icon: Shield,
    tone: 'admin',
  },
  {
    role: 'superadmin',
    label: 'Super Admin',
    email: 'superadmin@startsmart.edu',
    icon: ShieldCheck,
    tone: 'superadmin',
  },
];

const Logo = () => (
  <span className="o360-logo-wrap">
    <BrandLogo width={226} />
  </span>
);

const friendlyError = (err) => {
  if (!err.status || [502, 503, 504].includes(err.status)) {
    return import.meta.env.DEV
      ? 'Can’t reach the local backend API (port 5000). Start it with `npm run server` or `npm run dev:all`.'
      : 'The backend server is waking up or temporarily unreachable. Please wait a few seconds and try again.';
  }
  return err.message;
};

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null); // { tone: 'error' | 'info', text }
  const [busy, setBusy] = useState(false);
  const [quickRole, setQuickRole] = useState(null);

  // The hosted API sleeps when idle; the first request after that can take
  // up to a minute while it starts. Wake it as soon as this page opens, so it
  // is usually ready by the time the visitor has typed their password.
  const [waking, setWaking] = useState(false);
  const slowTimer = useRef(null);
  useEffect(() => {
    api.get('/api/health').catch(() => {});
    return () => clearTimeout(slowTimer.current);
  }, []);
  // If a sign-in is still waiting after a few seconds, say why instead of
  // leaving a spinner that looks stuck
  const watchSlow = () => {
    clearTimeout(slowTimer.current);
    setWaking(false);
    slowTimer.current = setTimeout(() => setWaking(true), 4000);
  };
  const stopWatch = () => {
    clearTimeout(slowTimer.current);
    setWaking(false);
  };

  const { login } = useAuth();
  const navigate = useNavigate();

  const performSignIn = async (identifier, pw, roleKey = null) => {
    setError(null);
    setBusy(true);
    setQuickRole(roleKey);
    watchSlow();
    try {
      // The server identifies the role from the account (RBAC) and returns a session token
      const { user, token } = await api.post('/api/auth/login', { identifier: identifier.trim(), password: pw });
      stopWatch();
      login(user, token);
      navigate(homeFor(user), { replace: true });
    } catch (err) {
      stopWatch();
      setError({ tone: err.code === 'pending' ? 'info' : 'error', text: friendlyError(err) });
      setBusy(false);
      setQuickRole(null);
    }
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError({ tone: 'error', text: 'Enter your email and password.' });
      return;
    }
    await performSignIn(email, password);
  };

  const handleQuickLogin = async (acct) => {
    if (busy) return;
    setError(null);
    setBusy(true);
    setQuickRole(acct.role);
    setEmail(acct.email);
    watchSlow();
    try {
      const { user, token } = await api.post('/api/auth/quick-login', { role: acct.role });
      stopWatch();
      login(user, token);
      navigate(homeFor(user), { replace: true });
    } catch (err) {
      stopWatch();
      setError({ tone: err.code === 'pending' ? 'info' : 'error', text: friendlyError(err) });
      setBusy(false);
      setQuickRole(null);
    }
  };

  return (
    <div className="o360-page">
      <Logo />

      <motion.div
        className="o360-card-wrap"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      >
        <main className="o360-card">
        <header className="o360-head">
          <h1>Sign in to Alumni Portal</h1>
          <p>Connect with your alumni community, events, and careers</p>
        </header>

        {busy && waking && !error && (
          <div className="o360-alert o360-alert--info" role="status">
            <Info size={16} />
            <span>Starting up the server after a quiet spell. This first sign-in can take up to a minute; after that it’s quick.</span>
          </div>
        )}

        {error && (
          <div className={`o360-alert ${error.tone === 'info' ? 'o360-alert--info' : ''}`} role="alert">
            {error.tone === 'info' ? <Info size={16} /> : <XCircle size={16} />}
            <span>{error.text}</span>
          </div>
        )}

        <form className="o360-form" onSubmit={handleSignIn} noValidate>
          <div>
            <label className="o360-label" htmlFor="o360-email">Email Address</label>
            <div className="o360-input">
              <Mail className="o360-input-icon" strokeWidth={1.85} aria-hidden="true" />
              <input
                id="o360-email"
                type="email"
                inputMode="email"
                autoComplete="username"
                autoCapitalize="none"
                spellCheck="false"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="o360-label" htmlFor="o360-pw">Password</label>
            <div className="o360-input">
              <Lock className="o360-input-icon" strokeWidth={1.85} aria-hidden="true" />
              <input
                id="o360-pw"
                className="has-toggle"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="o360-eye"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                aria-pressed={showPassword}
              >
                {showPassword ? <EyeOff size={18} strokeWidth={1.85} /> : <Eye size={18} strokeWidth={1.85} />}
              </button>
            </div>
          </div>

          <button type="submit" className="o360-primary" disabled={busy}>
            {busy && !quickRole ? (
              <><span className="o360-spinner" aria-hidden="true" /> Signing in…</>
            ) : (
              <>Sign In to Campus Workspace <ArrowRight size={17} strokeWidth={2.25} /></>
            )}
          </button>
        </form>

        {/* Quick Login by Role */}
        <div className="o360-divider">
          <span className="o360-divider-label">
            <Zap size={13} aria-hidden="true" /> Quick Login
          </span>
        </div>

        <div className="o360-quick-grid" role="group" aria-label="Quick login by role">
          {QUICK_ROLES.map((acct) => {
            const Icon = acct.icon;
            const isLoading = busy && quickRole === acct.role;
            return (
              <button
                key={acct.role}
                type="button"
                className={`o360-quick-btn o360-quick-btn--${acct.tone}`}
                onClick={() => handleQuickLogin(acct)}
                disabled={busy}
              >
                <span className="o360-quick-icon" aria-hidden="true">
                  {isLoading ? <span className="o360-spinner o360-spinner--dark" /> : <Icon size={16} strokeWidth={2.1} />}
                </span>
                <span className="o360-quick-text">
                  <span className="o360-quick-role">{acct.label}</span>
                  <span className="o360-quick-email">{acct.email}</span>
                </span>
              </button>
            );
          })}
        </div>
        </main>
      </motion.div>

      <p className="o360-foot">
        Alumni without an account? <Link to="/request-access">Request access</Link>
      </p>
    </div>
  );
};

export default Login;
