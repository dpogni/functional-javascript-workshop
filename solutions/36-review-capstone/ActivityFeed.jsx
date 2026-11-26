import { memo, useEffect, useRef, useState } from 'react';

// PR #633 · "Live activity feed" (reviewed and fixed)

const EventList = memo(function EventList({ events }) {
  return (
    <ul>
      {events.map((event) => (
        <li key={event.id}>{event.text}</li>
      ))}
    </ul>
  );
});

// The signed-out check happens before any hooks run, in a separate component,
// so hooks are always called in the same order.
export default function ActivityFeed({ user, initialEvents = [] }) {
  if (!user) {
    return <p>Sign in to see your activity.</p>;
  }
  return <Feed user={user} initialEvents={initialEvents} />;
}

function Feed({ user, initialEvents }) {
  const [events, setEvents] = useState(initialEvents);
  const [draft, setDraft] = useState('');
  const [secondsAgo, setSecondsAgo] = useState(0);
  const [narrow, setNarrow] = useState(() => window.innerWidth < 600);
  const nextId = useRef(1);

  useEffect(() => {
    // Updater: never reads a stale secondsAgo.
    const id = setInterval(() => setSecondsAgo((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onResize = () => setNarrow(window.innerWidth < 600);
    window.addEventListener('resize', onResize);
    // Remove exactly the listener we added.
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const addEvent = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    // A unique id, and a new array so React (and memo) see the change.
    const event = { id: `new-${nextId.current++}`, text };
    setEvents((prev) => [event, ...prev]);
    setDraft('');
    setSecondsAgo(0);
  };

  return (
    <section data-layout={narrow ? 'narrow' : 'wide'}>
      <h1>{user.name}'s activity</h1>
      <p data-testid="updated">Updated {secondsAgo}s ago</p>
      <form onSubmit={addEvent}>
        <label>
          New activity <input value={draft} onChange={(e) => setDraft(e.target.value)} />
        </label>{' '}
        <button type="submit">Post</button>
      </form>
      <EventList events={events} />
    </section>
  );
}
