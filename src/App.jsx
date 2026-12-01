import { lazy, Suspense, useState, useEffect, useCallback } from 'react';
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import AnimatedBackground from './components/AnimatedBackground';
import RequireRole from './components/RequireRole';
import ScrollToTop from './components/ScrollToTop';
import ErrorBoundary from './components/ErrorBoundary';
import './components/Landing.css';
import { useAuth } from './context/AuthContext';
import { PAGE_ACCESS, homeFor } from './lib/roles';

// Route-level code splitting: load each page on demand so the initial bundle stays small
const Login = lazy(() => import('./pages/Login'));
const RequestAccess = lazy(() => import('./pages/RequestAccess'));
const Registration = lazy(() => import('./pages/Registration'));
const Directory = lazy(() => import('./pages/Directory'));
const Mentorship = lazy(() => import('./pages/Mentorship'));
const Events = lazy(() => import('./pages/Events'));
const Jobs = lazy(() => import('./pages/Jobs'));
const ExploreCampus = lazy(() => import('./pages/ExploreCampus'));
const Messages = lazy(() => import('./pages/Messages'));
const CareerHub = lazy(() => import('./pages/CareerHub'));
const Yearbook = lazy(() => import('./pages/Yearbook'));
const ProfileCompletion = lazy(() => import('./pages/ProfileCompletion'));
const StudentDashboard = lazy(() => import('./pages/dashboards/StudentDashboard'));
const AlumniDashboard = lazy(() => import('./pages/dashboards/AlumniDashboard'));
const TeacherDashboard = lazy(() => import('./pages/dashboards/TeacherDashboard'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const SearchPalette = lazy(() => import('./components/SearchPalette'));

const PageLoader = () => (
  <div className="page-loader" role="status" aria-live="polite">
    <span className="page-loader-spinner" aria-hidden="true" />
    <span>Loading workspace…</span>
  </div>
);

// Only load and mount the global search palette once signed in
const AuthenticatedSearch = () => {
  const { user } = useAuth();
  if (!user) return null;
  return (
    <Suspense fallback={null}>
      <SearchPalette />
    </Suspense>
  );
};

const Layout = ({ children }) => {
  const { user } = useAuth();
  const themeClass = user ? `theme-${user.role}` : 'theme-guest';
  // Hide / show the sidebar (remembered in this browser)
  const [sidebarHidden, setSidebarHidden] = useState(() => localStorage.getItem('ac_sidebar_hidden') === '1');
  useEffect(() => { localStorage.setItem('ac_sidebar_hidden', sidebarHidden ? '1' : '0'); }, [sidebarHidden]);
  const toggleSidebar = useCallback(() => setSidebarHidden((h) => !h), []);

  return (
    <div className={`app-container ${themeClass} ${sidebarHidden ? 'sidebar-hidden' : ''}`} style={{ position: 'relative', zIndex: 1 }}>
      <Navbar hidden={sidebarHidden} />
      <button
        type="button"
        className="sidebar-toggle"
        style={{ left: sidebarHidden ? '0.75rem' : '245px' }}
        onClick={toggleSidebar}
        aria-label={sidebarHidden ? 'Show sidebar' : 'Hide sidebar'}
        title={sidebarHidden ? 'Show sidebar' : 'Hide sidebar'}
      >
        {sidebarHidden ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
      </button>
      <div className="main-wrapper">
        <main className="main-content">
          <Suspense fallback={<PageLoader />}>
            {children}
          </Suspense>
        </main>
      </div>
    </div>
  );
};

// Sign-in is the first page; signed-in users go straight to their own portal
const Gateway = () => {
  const { user, loading } = useAuth();
  if (loading) return <PageLoader />;
  return user ? <Navigate to={homeFor(user)} replace /> : <Login />;
};

// Page wrapped in the sidebar layout and guarded by role
const guarded = (path, page, { layout = true } = {}) => (
  <RequireRole roles={PAGE_ACCESS[path]}>
    {layout ? <Layout>{page}</Layout> : page}
  </RequireRole>
);

function App() {
  return (
    <ErrorBoundary>
      <ScrollToTop />
      <AuthenticatedSearch />
      <AnimatedBackground />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Sign-in gateway */}
          <Route path="/" element={<Gateway />} />
          <Route path="/login" element={<Navigate to="/" replace />} />
          <Route path="/login/:role" element={<Navigate to="/" replace />} />
          <Route path="/request-access" element={<RequestAccess />} />
          <Route path="/register" element={<Layout><Registration /></Layout>} />

          {/* Shared pages (role-checked) */}
          <Route path="/directory" element={guarded('/directory', <Directory />)} />
          <Route path="/mentorship" element={guarded('/mentorship', <Mentorship />)} />
          <Route path="/events" element={guarded('/events', <Events />)} />
          <Route path="/jobs" element={guarded('/jobs', <Jobs />)} />
          <Route path="/campus" element={guarded('/campus', <ExploreCampus />)} />
          <Route path="/messages" element={guarded('/messages', <Messages />)} />
          <Route path="/career" element={guarded('/career', <CareerHub />)} />
          <Route path="/yearbook" element={guarded('/yearbook', <Yearbook />)} />

          {/* Role portals */}
          <Route path="/profile/complete" element={guarded('/profile/complete', <ProfileCompletion />)} />
          <Route path="/student/dashboard" element={guarded('/student/dashboard', <StudentDashboard />)} />
          <Route path="/alumni/dashboard" element={guarded('/alumni/dashboard', <AlumniDashboard />)} />
          <Route path="/professor/dashboard" element={guarded('/professor/dashboard', <TeacherDashboard />)} />
          <Route path="/admin" element={guarded('/admin', <AdminDashboard />)} />

          {/* Anything else (including the removed About Platform page) */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}

export default App;
