// Event artwork. Uses the event's photo when it has a real one; otherwise draws
// a branded, date-led cover built from live text, so it scales with the frame
// instead of being cropped like a text-baked placeholder image would be.
import { memo } from 'react';
import { isRealPhoto } from '../lib/eventImage';
import './EventCover.css';

const EventCover = memo(({ event, className = '', compact = false, style }) => {
  const d = event.date ? new Date(event.date) : null;
  const day = d ? d.getDate() : '';
  const monthYear = d ? d.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }) : '';

  return (
    <div className={`evc ${compact ? 'evc--compact' : ''} ${className}`} style={style}>
      {isRealPhoto(event.image) ? (
        <img src={event.image} alt={event.title} loading="lazy" decoding="async" />
      ) : (
        <div className="evc-art" role="img" aria-label={event.title}>
          {event.category && <span className="evc-cat">{event.category}</span>}
          {d && <p className="evc-day">{day}</p>}
          {d && <span className="evc-month">{monthYear}</span>}
          {event.location && <span className="evc-meta">{event.location}</span>}
        </div>
      )}
    </div>
  );
});

EventCover.displayName = 'EventCover';

export default EventCover;
