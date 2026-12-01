import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { api, TOKEN_KEY, USER_KEY, session } from '../lib/api';

const AuthContext = createContext(null);

const PROFILE_FIELDS = {
  name: 'Full Name',
  email: 'Email Address',
  phone: 'Phone Number',
  batch: 'Pass out Batch',
  branch: 'Specialization/Branch',
  bio: 'Professional Bio',
  company: 'Current Organization',
  profession: 'Job Role / Designation',
  linkedin: 'LinkedIn URL',
};

const readInitialUser = () => {
  const savedUser = session.getItem(USER_KEY);
  const savedToken = session.getItem(TOKEN_KEY);
  let parsed;
  try { parsed = savedUser ? JSON.parse(savedUser) : null; } catch { parsed = null; }
  if (parsed && typeof parsed === 'object' && parsed.role && savedToken) {
    const next = { ...parsed, lastLogin: new Date().toISOString() };
    session.setItem(USER_KEY, JSON.stringify(next));
    return next;
  }
  if (savedUser || savedToken) {
    session.removeItem(USER_KEY);
    session.removeItem(TOKEN_KEY);
  }
  return null;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(readInitialUser);
  const loading = false;

  useEffect(() => {
    const savedToken = session.getItem(TOKEN_KEY);
    if (savedToken) {
      // The role comes from the database, not from what this browser saved.
      // A 401 here ends the session (see onExpired); if the API can't be
      // reached, keep the saved session so the offline cache still works.
      api.get('/api/auth/me')
        .then(({ user: fresh, token }) => {
          if (token) session.setItem(TOKEN_KEY, token);
          setUser((prev) => {
            if (!prev) return prev;
            const next = { ...prev, id: fresh.id, email: fresh.email, role: fresh.role, profileStatus: fresh.profileStatus };
            session.setItem(USER_KEY, JSON.stringify(next));
            return next;
          });
        })
        .catch(() => { /* handled by auth:expired, or offline */ });
    }

    // The API reports an expired/invalid token → end the session
    const onExpired = () => {
      setUser(null);
      session.removeItem(USER_KEY);
      session.removeItem(TOKEN_KEY);
    };
    window.addEventListener('auth:expired', onExpired);
    return () => window.removeEventListener('auth:expired', onExpired);
  }, []);

  const login = useCallback((userData, token) => {
    if (token) session.setItem(TOKEN_KEY, token);
    const enrichedUser = {
      ...userData,
      lastLogin: new Date().toISOString(),
      lastProfileUpdate: userData.lastProfileUpdate || null,
      profileStatus: userData.profileStatus || 'incomplete', // incomplete | pending | approved | rejected
      dob: userData.dob || null,
    };
    setUser(enrichedUser);
    session.setItem(USER_KEY, JSON.stringify(enrichedUser));
  }, []);

  const updateProfile = useCallback((profileData) => {
    setUser((prev) => {
      const changes = [];
      if (prev) {
        Object.keys(PROFILE_FIELDS).forEach((key) => {
          const oldValue = prev[key];
          const newValue = profileData[key];
          if (newValue !== undefined && String(newValue).trim() !== String(oldValue || '').trim()) {
            changes.push({
              field: PROFILE_FIELDS[key],
              from: oldValue || 'Not set',
              to: newValue || 'Cleared',
              timestamp: new Date().toISOString(),
            });
          }
        });
      }

      const existingHistory = prev?.profileUpdatesHistory || [];
      const updated = {
        ...prev,
        ...profileData,
        lastProfileUpdate: new Date().toISOString(),
        profileStatus: prev?.profileStatus || 'approved',
        profileUpdatesHistory: [...changes, ...existingHistory],
      };
      session.setItem(USER_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    session.removeItem(USER_KEY);
    session.removeItem(TOKEN_KEY);
  }, []);

  const value = useMemo(
    () => ({ user, login, logout, updateProfile, loading }),
    [user, login, logout, updateProfile, loading]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
