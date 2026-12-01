import { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Clock, ArrowRight, Check, CreditCard } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import useRazorpay from '../hooks/useRazorpay';
import EventCover from '../components/EventCover';
import { isRealPhoto } from '../lib/eventImage';
import './Events.css';

const formatDate = (d) => {
  if (!d) return '';
  return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

const Events = () => {
  const { events, registerForEvent, unregisterFromEvent } = useData();
  const openRazorpay = useRazorpay();
  const { user } = useAuth();
  const [toast, setToast] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [when, setWhen] = useState('upcoming');

  // Split by date so finished events can't be registered for
  const [today] = useState(() => new Date().toISOString().slice(0, 10));
  const isPast = useCallback((e) => Boolean(e.date) && e.date < today, [today]);

  const upcoming = useMemo(
    () => events.filter((e) => !isPast(e)).sort((a, b) => String(a.date).localeCompare(String(b.date))),
    [events, isPast]
  );
  const past = useMemo(
    () => events.filter(isPast).sort((a, b) => String(b.date).localeCompare(String(a.date))),
    [events, isPast]
  );
  const list = when === 'upcoming' ? upcoming : past;

  const categories = useMemo(() => ['All', ...new Set(list.map((e) => e.category))], [list]);
  const category = categories.includes(activeCategory) ? activeCategory : 'All';
  const filteredEvents = useMemo(
    () => (category === 'All' ? list : list.filter((e) => e.category === category)),
    [list, category]
  );

  // Feature the flagged event, or the next one coming up
  const featuredEvent = useMemo(
    () => (when === 'upcoming' && category === 'All' ? (upcoming.find((e) => e.featured) || upcoming[0]) : null),
    [when, category, upcoming]
  );

  const handleRegister = useCallback((event) => {
    const uid = user?.id || 'guest';
    const alreadyRegistered = event.registrations?.some((r) => r.userId === uid);
    if (alreadyRegistered) return;

    if (event.fee > 0) {
      openRazorpay({
        amount: event.fee,
        eventTitle: event.title,
        description: `Registration for ${event.title}`,
        user,
        onSuccess: () => {
          registerForEvent(event.id, uid, user?.name || 'Guest');
          setToast(`Payment successful! Registered for ${event.title} 🎉`);
          setTimeout(() => setToast(null), 4000);
        },
        onFailure: (msg) => {
          setToast(`Payment failed: ${msg}`);
          setTimeout(() => setToast(null), 4000);
        },
      });
    } else {
      registerForEvent(event.id, uid, user?.name || 'Guest');
      setToast(`Registered for ${event.title}!`);
      setTimeout(() => setToast(null), 3000);
    }
  }, [user, openRazorpay, registerForEvent]);

  const handleUnregister = useCallback((event) => {
    unregisterFromEvent(event.id, user?.id || 'guest');
    setToast(`Unregistered from ${event.title}`);
    setTimeout(() => setToast(null), 3000);
  }, [user, unregisterFromEvent]);

  const isRegistered = useCallback(
    (event) => event.registrations?.some((r) => r.userId === (user?.id || 'guest')),
    [user?.id]
  );

  return (
    <div className="page">

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -80, opacity: 0 }}
            style={{ position: 'fixed', top: '2rem', left: '50%', transform: 'translateX(-50%)', background: 'white', border: '1px solid var(--blue-100)', padding: '0.875rem 2rem', borderRadius: '16px', zIndex: 2000, color: 'var(--blue-700)', fontWeight: '700', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}
          >
            <Check size={18} /> {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <PageHeader
        title="Events"
        subtitle="Summits, workshops, reunions and networking nights for the Start Smart alumni network."
        actions={(
          <div className="seg" role="tablist" aria-label="When">
            <button role="tab" aria-selected={when === 'upcoming'} onClick={() => setWhen('upcoming')}>Upcoming <span className="count">{upcoming.length}</span></button>
            <button role="tab" aria-selected={when === 'past'} onClick={() => setWhen('past')}>Past <span className="count">{past.length}</span></button>
          </div>
        )}
      />
      <div>
        {/* Featured Event */}
        {featuredEvent && (
          <motion.div className="ev-featured" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 }}>
            <EventCover event={featuredEvent} className="ev-featured-img" />
            <div className="ev-featured-body" style={{ padding: '2.5rem', minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span className="badge" style={{ alignSelf: 'flex-start', marginBottom: '1rem' }}>{featuredEvent.featured ? 'Featured event' : 'Coming up next'}</span>
              <h2 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '1rem', lineHeight: 1.2 }}>{featuredEvent.title}</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  <Calendar size={16} style={{ color: 'var(--blue-500)' }} /> {formatDate(featuredEvent.date)} · {featuredEvent.time}
                </div>
                <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  <MapPin size={16} style={{ color: 'var(--blue-500)' }} /> {featuredEvent.location}
                </div>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '2rem' }}>{featuredEvent.description}</p>
              {isRegistered(featuredEvent) ? (
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#059669', fontWeight: '700', fontSize: '0.9rem' }}>
                    <Check size={18} /> Registered
                  </div>
                  <button
                    className="reg-btn"
                    style={{ maxWidth: '160px', background: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca' }}
                    onClick={() => handleUnregister(featuredEvent)}
                  >
                    Unregister
                  </button>
                </div>
              ) : (
                <button
                  className="reg-btn primary"
                  style={{ maxWidth: '260px' }}
                  onClick={() => handleRegister(featuredEvent)}
                >
                  {featuredEvent.fee > 0
                    ? <><CreditCard size={18} /> Register & Pay ₹{featuredEvent.fee}</>
                    : <>Reserve Spot <ArrowRight size={18} /></>}
                </button>
              )}
            </div>
          </motion.div>
        )}

        {/* Filter Bar */}
        <div className="filter-bar">
          {categories.map(cat => (
            <button key={cat} className={`filter-btn ${category === cat ? 'active' : ''}`} onClick={() => setActiveCategory(cat)}>
              {cat}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="ev-grid">
          {filteredEvents.filter(e => e !== featuredEvent).map((event) => (
            <div
              key={event.id}
              className={`ev-card ${isPast(event) ? 'is-past' : ''}`}
            >
              <div className="ev-card-img">
                <EventCover event={event} compact />
                {isRealPhoto(event.image) && (
                  <>
                    <div className="date-chip">{formatDate(event.date)}</div>
                    <div className="cat-badge">{event.category}</div>
                  </>
                )}
              </div>
              <div className="ev-body">
                <h3 style={{ fontSize: '1.15rem', fontWeight: '800', marginBottom: '0.75rem', lineHeight: 1.25 }}>{event.title}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                    <Clock size={13} style={{ color: 'var(--blue-500)' }} /> {event.time}
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                    <MapPin size={13} style={{ color: 'var(--blue-500)' }} /> {event.location}
                  </div>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.6, flex: 1, marginBottom: '1.5rem' }}>{event.description}</p>
                {isPast(event) ? (
                  <div className="reg-btn ended" aria-disabled="true">
                    {isRegistered(event) ? <><Check size={15} /> You attended · {formatDate(event.date)}</> : <>Ended on {formatDate(event.date)}</>}
                  </div>
                ) : isRegistered(event) ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#059669', fontWeight: '700', fontSize: '0.85rem' }}>
                      <Check size={15} /> Registered
                    </div>
                    <button
                      className="reg-btn"
                      style={{ background: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca', fontSize: '0.8rem' }}
                      onClick={() => handleUnregister(event)}
                    >
                      Unregister
                    </button>
                  </div>
                ) : (
                  <button
                    className="reg-btn primary"
                    onClick={() => handleRegister(event)}
                  >
                    {event.fee > 0
                      ? <><CreditCard size={16} /> Register & Pay ₹{event.fee}</>
                      : <>Register Free <ArrowRight size={16} /></>}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div style={{ textAlign: 'center', padding: '5rem 2rem', color: 'var(--text-muted)' }}>
            {when === 'upcoming' ? 'No upcoming events yet. Past events are under the Past tab.' : 'No past events in this category.'}
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;
