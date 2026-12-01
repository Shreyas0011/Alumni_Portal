import { createContext, useContext, useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { api } from '../lib/api';
import { useAuth } from './AuthContext';
import {
  initialAchievements, initialPosts, initialPendingProfiles, initialAlumniList,
  initialBroadcasts, initialEvents, initialAutomationSettings, initialJobs,
  initialVolunteering, initialInterviews,
} from '../data/seedData';

const DataContext = createContext(null);

const CACHE_KEYS = {
  achievements: 'ac_achievements',
  posts: 'ac_posts',
  pendingProfiles: 'ac_pending_profiles',
  alumniList: 'ac_alumni_list',
  broadcasts: 'ac_broadcasts',
  events: 'ac_events',
  jobs: 'ac_jobs',
  volunteering: 'ac_volunteering',
  interviews: 'ac_interviews',
  notifications: 'ac_notifications',
  automationSettings: 'ac_birthday_automation_settings',
  birthdayLogs: 'ac_birthday_logs',
  wishedAlumni: 'ac_wished_alumni',
};

const readCache = (key, fallback, rejectIf) => {
  try {
    const saved = localStorage.getItem(key);
    if (!saved) return fallback;
    if (rejectIf && rejectIf(saved)) return fallback;
    const parsed = JSON.parse(saved);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
};

// Generate birthday poster text
const generateBirthdayPoster = (name) => {
  if (name.toLowerCase() === 'rohith') {
    return `🎉 Happy Birthday Rohith! Wishing you a fantastic day filled with success, laughter, and great achievements! 🎂`;
  }
  const wishes = [
    `🎂 Happy Birthday, ${name}! Wishing you success and joy in all your endeavors!`,
    `🎉 Many happy returns of the day, ${name}! The Alumni Connect family celebrates you today!`,
    `🌟 Happy Birthday, ${name}! May this year bring you closer to your dreams!`,
  ];
  return wishes[name.length % wishes.length];
};

export const DataProvider = ({ children }) => {
  const [achievements, setAchievements] = useState(() =>
    readCache(CACHE_KEYS.achievements, initialAchievements, (s) => s.includes('Hackathon'))
  );
  const [posts, setPosts] = useState(() =>
    readCache(CACHE_KEYS.posts, initialPosts, (s) => s.includes('Engineering'))
  );
  const [pendingProfiles, setPendingProfiles] = useState(() =>
    readCache(CACHE_KEYS.pendingProfiles, initialPendingProfiles, (s) => s.includes('Developer'))
  );
  const [alumniList, setAlumniList] = useState(() => {
    const parsed = readCache(CACHE_KEYS.alumniList, null);
    return Array.isArray(parsed) && parsed.length >= 20 ? parsed : initialAlumniList;
  });
  const [broadcasts, setBroadcasts] = useState(() => readCache(CACHE_KEYS.broadcasts, initialBroadcasts));
  const [events, setEvents] = useState(() => readCache(CACHE_KEYS.events, initialEvents));
  const [jobs, setJobs] = useState(() => readCache(CACHE_KEYS.jobs, initialJobs));
  const [volunteering, setVolunteering] = useState(() => readCache(CACHE_KEYS.volunteering, initialVolunteering));
  const [interviews, setInterviews] = useState(() => readCache(CACHE_KEYS.interviews, initialInterviews));
  const [notifications, setNotifications] = useState(() => readCache(CACHE_KEYS.notifications, []));
  const [automationSettings, setAutomationSettings] = useState(() =>
    readCache(CACHE_KEYS.automationSettings, initialAutomationSettings)
  );
  const [birthdayLogs, setBirthdayLogs] = useState(() => readCache(CACHE_KEYS.birthdayLogs, []));
  const [wishedAlumni, setWishedAlumni] = useState(() => readCache(CACHE_KEYS.wishedAlumni, {}));

  // Stable map of React state setters (React guarantees setState identities never change)
  const settersRef = useRef({
    achievements: setAchievements,
    posts: setPosts,
    pendingProfiles: setPendingProfiles,
    alumniList: setAlumniList,
    broadcasts: setBroadcasts,
    events: setEvents,
    jobs: setJobs,
    volunteering: setVolunteering,
    interviews: setInterviews,
    notifications: setNotifications,
    automationSettings: setAutomationSettings,
    birthdayLogs: setBirthdayLogs,
    wishedAlumni: setWishedAlumni,
  });

  const { user } = useAuth();
  const sessionKey = user ? `${user.id}:${user.role}` : null;
  const [dbStatus, setDbStatus] = useState('connecting'); // connecting | online | offline | signed-out
  const lastSynced = useRef({});
  const lastCached = useRef({});
  const postsRef = useRef(posts);
  const pendingProfilesRef = useRef(pendingProfiles);
  useEffect(() => { postsRef.current = posts; }, [posts]);
  useEffect(() => { pendingProfilesRef.current = pendingProfiles; }, [pendingProfiles]);

  // Replace one collection with the server's copy (after a rejected save,
  // or after an admin action that changed it on the server)
  const reloadCollection = useCallback((key) => api.get(`/api/data/${key}`)
    .then((value) => {
      const setter = settersRef.current[key];
      if (value === undefined || value === null || !setter) return;
      lastSynced.current[key] = JSON.stringify(value);
      setter(value);
    })
    .catch((err) => console.warn(`Could not reload ${key}:`, err.message)), []);

  // Load from MongoDB whenever a user signs in (the API only serves signed-in
  // users, and returns what that user's role may see)
  useEffect(() => {
    let cancelled = false;
    lastSynced.current = {};
    if (!sessionKey) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDbStatus('signed-out');
      // Pending profiles are other people's applications (admin-only): don't
      // leave them in this browser after the session ends
      setPendingProfiles([]);
      localStorage.removeItem(CACHE_KEYS.pendingProfiles);
      return undefined;
    }
    setDbStatus('connecting');
    api.get('/api/data')
      .then((data) => {
        if (cancelled) return;
        Object.entries(data).forEach(([key, value]) => {
          const setter = settersRef.current[key];
          if (setter && value !== undefined && value !== null) {
            lastSynced.current[key] = JSON.stringify(value);
            setter(value);
          }
        });
        setDbStatus('online');
      })
      .catch((err) => {
        console.warn('MongoDB API unreachable, using local cache:', err.message);
        if (!cancelled) setDbStatus('offline');
      });
    return () => { cancelled = true; };
  }, [sessionKey]);

  // Memoize serialization per slice so changing one collection doesn't re-stringify all 13
  const sAchievements = useMemo(() => JSON.stringify(achievements), [achievements]);
  const sPosts = useMemo(() => JSON.stringify(posts), [posts]);
  const sPendingProfiles = useMemo(() => JSON.stringify(pendingProfiles), [pendingProfiles]);
  const sAlumniList = useMemo(() => JSON.stringify(alumniList), [alumniList]);
  const sBroadcasts = useMemo(() => JSON.stringify(broadcasts), [broadcasts]);
  const sEvents = useMemo(() => JSON.stringify(events), [events]);
  const sJobs = useMemo(() => JSON.stringify(jobs), [jobs]);
  const sVolunteering = useMemo(() => JSON.stringify(volunteering), [volunteering]);
  const sInterviews = useMemo(() => JSON.stringify(interviews), [interviews]);
  const sNotifications = useMemo(() => JSON.stringify(notifications), [notifications]);
  const sAutomationSettings = useMemo(() => JSON.stringify(automationSettings), [automationSettings]);
  const sBirthdayLogs = useMemo(() => JSON.stringify(birthdayLogs), [birthdayLogs]);
  const sWishedAlumni = useMemo(() => JSON.stringify(wishedAlumni), [wishedAlumni]);

  const serialized = useMemo(() => ({
    achievements: sAchievements,
    posts: sPosts,
    pendingProfiles: sPendingProfiles,
    alumniList: sAlumniList,
    broadcasts: sBroadcasts,
    events: sEvents,
    jobs: sJobs,
    volunteering: sVolunteering,
    interviews: sInterviews,
    notifications: sNotifications,
    automationSettings: sAutomationSettings,
    birthdayLogs: sBirthdayLogs,
    wishedAlumni: sWishedAlumni,
  }), [
    sAchievements, sPosts, sPendingProfiles, sAlumniList, sBroadcasts, sEvents,
    sJobs, sVolunteering, sInterviews, sNotifications, sAutomationSettings,
    sBirthdayLogs, sWishedAlumni,
  ]);

  // Write only changed slices to localStorage and (debounced) back to MongoDB
  useEffect(() => {
    Object.entries(serialized).forEach(([k, json]) => {
      if (lastCached.current[k] !== json) {
        lastCached.current[k] = json;
        try { localStorage.setItem(CACHE_KEYS[k], json); } catch { /* quota */ }
      }
    });
    if (dbStatus !== 'online') return undefined;
    const timer = setTimeout(() => {
      Object.entries(serialized).forEach(([key, json]) => {
        if (lastSynced.current[key] === json) return;
        lastSynced.current[key] = json;
        api.put(`/api/data/${key}`, JSON.parse(json))
          .catch((err) => {
            console.error(`Failed to save ${key} to MongoDB:`, err.message);
            // Rejected (e.g. someone else changed the list): take the server's copy
            if (err.status === 403 || err.status === 400) reloadCollection(key);
          });
      });
    }, 400);
    return () => clearTimeout(timer);
  }, [serialized, dbStatus, reloadCollection]);

  // Jobs & referrals
  const addJob = useCallback((job) => {
    const newJob = { ...job, id: `job_${Date.now()}`, postedAt: new Date().toISOString(), requests: [] };
    setJobs((prev) => [newJob, ...prev]);
    return newJob;
  }, []);
  const removeJob = useCallback((id) => setJobs((prev) => prev.filter((j) => j.id !== id)), []);
  const requestReferral = useCallback((jobId, request) => {
    setJobs((prev) => prev.map((j) => (j.id === jobId
      ? { ...j, requests: [...(j.requests || []).filter((r) => r.userId !== request.userId), { ...request, status: 'pending', at: new Date().toISOString() }] }
      : j)));
  }, []);
  const withdrawReferral = useCallback((jobId, userId) => {
    setJobs((prev) => prev.map((j) => (j.id === jobId
      ? { ...j, requests: (j.requests || []).filter((r) => r.userId !== userId) }
      : j)));
  }, []);
  const setReferralStatus = useCallback((jobId, userId, status) => {
    setJobs((prev) => prev.map((j) => (j.id === jobId
      ? { ...j, requests: (j.requests || []).map((r) => (r.userId === userId ? { ...r, status } : r)) }
      : j)));
  }, []);

  // Volunteering requests (faculty post, alumni sign up)
  const addVolunteerRequest = useCallback((req) => {
    const item = { ...req, id: `vol_${Date.now()}`, postedAt: new Date().toISOString(), signups: [] };
    setVolunteering((prev) => [item, ...prev]);
    return item;
  }, []);
  const removeVolunteerRequest = useCallback((id) => setVolunteering((prev) => prev.filter((v) => v.id !== id)), []);
  const signUpToVolunteer = useCallback((id, entry) => setVolunteering((prev) => prev.map((v) => (v.id === id
    ? { ...v, signups: [...(v.signups || []).filter((x) => x.userId !== entry.userId), { ...entry, status: 'pending', at: new Date().toISOString() }] }
    : v))), []);
  const withdrawVolunteer = useCallback((id, userId) => setVolunteering((prev) => prev.map((v) => (v.id === id
    ? { ...v, signups: (v.signups || []).filter((x) => x.userId !== userId) } : v))), []);
  const setVolunteerStatus = useCallback((id, userId, status) => setVolunteering((prev) => prev.map((v) => (v.id === id
    ? { ...v, signups: (v.signups || []).map((x) => (x.userId === userId ? { ...x, status } : x)) } : v))), []);

  // Interview experiences (alumni write, everyone reads)
  const addInterview = useCallback((item) => {
    const entry = { ...item, id: `int_${Date.now()}`, createdAt: new Date().toISOString(), helpful: [] };
    setInterviews((prev) => [entry, ...prev]);
    return entry;
  }, []);
  const removeInterview = useCallback((id) => setInterviews((prev) => prev.filter((i) => i.id !== id)), []);
  const toggleHelpful = useCallback((id, uid) => setInterviews((prev) => prev.map((i) => (i.id === id
    ? { ...i, helpful: (i.helpful || []).includes(uid) ? i.helpful.filter((x) => x !== uid) : [...(i.helpful || []), uid] }
    : i))), []);

  // Achievement CRUD
  const addAchievement = useCallback((ach) => {
    const newAch = { ...ach, id: `ach_${Date.now()}`, createdAt: new Date().toISOString() };
    setAchievements((prev) => [newAch, ...prev]);
    return newAch;
  }, []);
  const removeAchievement = useCallback((id) => setAchievements((prev) => prev.filter((a) => a.id !== id)), []);

  // Notifications
  const addNotification = useCallback((notif) => {
    const newNotif = { ...notif, id: `notif_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, createdAt: new Date().toISOString(), read: false };
    setNotifications((prev) => [newNotif, ...prev]);
  }, []);

  // Post CRUD
  const addPost = useCallback((post) => {
    const newPost = { ...post, id: `post_${Date.now()}`, status: 'pending', createdAt: new Date().toISOString() };
    setPosts((prev) => [newPost, ...prev]);
    return newPost;
  }, []);
  const approvePost = useCallback((id) => {
    const target = postsRef.current.find((p) => p.id === id);
    if (target?.isAchievement) {
      addAchievement({
        title: target.title,
        description: `${target.authorName} (Batch ${target.authorBatch}): ${target.content}`,
        category: target.category || 'General',
        date: new Date().toISOString().split('T')[0],
        postedBy: target.authorName,
      });
    }
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, status: 'approved', approvedAt: new Date().toISOString() } : p)));
  }, [addAchievement]);
  const rejectPost = useCallback((id) => {
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, status: 'rejected' } : p)));
  }, []);

  // Profile approval
  // Passwords never live in client state: the server hashes them into the
  // users collection and stores the profile (without password) in MongoDB.
  const submitProfile = useCallback(async (profile) => {
    const { password, ...rest } = profile;
    const newProfile = { ...rest, id: `pp_${Date.now()}`, status: rest.status || 'pending', submittedAt: new Date().toISOString() };
    let saved = newProfile;
    if (password) {
      saved = await api.post('/api/auth/register', { profile: newProfile, password });
    } else if (user) {
      try {
        saved = await api.post('/api/auth/profile', { profile: newProfile });
      } catch (err) {
        console.error('Failed to save profile to MongoDB:', err.message);
      }
    }
    setPendingProfiles((prev) => {
      const next = [saved, ...prev];
      lastSynced.current.pendingProfiles = JSON.stringify(next);
      return next;
    });
    return saved;
  }, [user]);

  const approveProfile = useCallback((id) => {
    const profile = pendingProfilesRef.current.find((p) => p.id === id);
    if (profile) {
      setPendingProfiles((prev) => prev.map((p) => (p.id === id ? { ...p, status: 'approved' } : p)));
      setAlumniList((list) => (list.some((a) => a.id === profile.id)
        ? list
        : [...list, { ...profile, status: 'approved', approvedAt: new Date().toISOString() }]));
    }
  }, []);
  const rejectProfile = useCallback((id) => {
    setPendingProfiles((prev) => prev.map((p) => (p.id === id ? { ...p, status: 'rejected' } : p)));
  }, []);

  // Events
  const registerForEvent = useCallback((eventId, userId, userName) => {
    setEvents((prev) => prev.map((e) => (e.id === eventId
      ? { ...e, registrations: [...(e.registrations || []), { userId, userName, registeredAt: new Date().toISOString(), paymentStatus: 'completed' }] }
      : e)));
  }, []);
  const unregisterFromEvent = useCallback((eventId, userId) => {
    setEvents((prev) => prev.map((e) => (e.id === eventId
      ? { ...e, registrations: (e.registrations || []).filter((r) => r.userId !== userId) }
      : e)));
  }, []);

  // Broadcasts
  const addBroadcast = useCallback((bc) => {
    const newBc = { ...bc, id: `bc_${Date.now()}`, createdAt: new Date().toISOString() };
    setBroadcasts((prev) => [newBc, ...prev]);
    addNotification({ type: 'broadcast', title: bc.title, message: bc.message });
    return newBc;
  }, [addNotification]);

  // Birthday helpers
  const getTodayBirthdays = useCallback(() => {
    const today = new Date();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return alumniList
      .filter((a) => {
        if (!a.dob) return false;
        const dobParts = a.dob.split('-');
        return dobParts[1] === month && dobParts[2] === day;
      })
      .map((a) => ({ ...a, birthdayMessage: generateBirthdayPoster(a.name) }));
  }, [alumniList]);

  // Birthday wishes automation trigger
  useEffect(() => {
    if (!automationSettings.enabled || !sessionKey) return;

    const dateKey = new Date().toISOString().split('T')[0];
    const todayBirthdaysList = getTodayBirthdays();
    if (todayBirthdaysList.length === 0) return;

    const alreadyWishedList = wishedAlumni[dateKey] || [];
    const newWishes = todayBirthdaysList.filter((a) => !alreadyWishedList.includes(a.id));
    if (newWishes.length === 0) return;

    const newLogs = [];
    const updatedWishedList = [...alreadyWishedList];

    newWishes.forEach((alumnus) => {
      const replacePlaceholders = (text = '') => text
        .replace(/{name}/g, alumnus.name)
        .replace(/{profession}/g, alumnus.profession || 'Alumnus')
        .replace(/{company}/g, alumnus.company || 'N/A')
        .replace(/{batch}/g, alumnus.batch || 'N/A');

      const sentChannels = [];
      if (automationSettings.sendEmail) sentChannels.push('Email');
      if (automationSettings.sendWhatsapp) sentChannels.push('WhatsApp');

      newLogs.push({
        id: `blog_${Date.now()}_${alumnus.id}`,
        date: dateKey,
        timestamp: new Date().toISOString(),
        alumniId: alumnus.id,
        alumniName: alumnus.name,
        channels: sentChannels,
        emailSubject: replacePlaceholders(automationSettings.emailSubject),
        emailBody: replacePlaceholders(automationSettings.emailBody),
        whatsappText: replacePlaceholders(automationSettings.whatsappTemplate),
      });
      updatedWishedList.push(alumnus.id);
    });

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWishedAlumni((prev) => ({ ...prev, [dateKey]: updatedWishedList }));
    setBirthdayLogs((prevLogs) => [...newLogs, ...prevLogs]);
    newLogs.forEach((log) => {
      addNotification({
        type: 'birthday_auto',
        title: '🎂 Birthday Auto-Wished',
        message: `Sent automatic birthday wishes to ${log.alumniName} via ${log.channels.join(' & ')}.`,
      });
    });
  }, [
    sessionKey,
    wishedAlumni,
    getTodayBirthdays,
    addNotification,
    automationSettings.enabled,
    automationSettings.sendEmail,
    automationSettings.sendWhatsapp,
    automationSettings.emailSubject,
    automationSettings.emailBody,
    automationSettings.whatsappTemplate,
  ]);

  const value = useMemo(() => ({
    achievements, addAchievement, removeAchievement,
    posts, addPost, approvePost, rejectPost,
    pendingProfiles, submitProfile, approveProfile, rejectProfile,
    alumniList, setAlumniList,
    broadcasts, addBroadcast,
    events, registerForEvent, unregisterFromEvent,
    reloadCollection,
    jobs, addJob, removeJob, requestReferral, withdrawReferral, setReferralStatus,
    volunteering, addVolunteerRequest, removeVolunteerRequest, signUpToVolunteer, withdrawVolunteer, setVolunteerStatus,
    interviews, addInterview, removeInterview, toggleHelpful,
    notifications, addNotification, setNotifications,
    getTodayBirthdays,
    automationSettings, setAutomationSettings,
    birthdayLogs, setBirthdayLogs,
    wishedAlumni,
    dbStatus,
  }), [
    achievements, addAchievement, removeAchievement,
    posts, addPost, approvePost, rejectPost,
    pendingProfiles, submitProfile, approveProfile, rejectProfile,
    alumniList, broadcasts, addBroadcast,
    events, registerForEvent, unregisterFromEvent,
    reloadCollection,
    jobs, addJob, removeJob, requestReferral, withdrawReferral, setReferralStatus,
    volunteering, addVolunteerRequest, removeVolunteerRequest, signUpToVolunteer, withdrawVolunteer, setVolunteerStatus,
    interviews, addInterview, removeInterview, toggleHelpful,
    notifications, addNotification,
    getTodayBirthdays,
    automationSettings, birthdayLogs, wishedAlumni, dbStatus,
  ]);

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
