import { memo, useEffect, useState } from 'react';

// PR #633 · "Live activity feed"
// Review this code: add a `// REVIEW:` comment for each problem, then fix it.

const EventList = memo(function EventList({ events }) {
  return (
    <ul>
      {events.map((event) => (
        <li key={event.id}>{event.text}</li>
      ))}
    </ul>
  );
});

export default function ActivityFeed({ user, initialEvents = [] }) {
  if (!user) {
    return <p>Sign in to see your activity.</p>;
  }

  const [events, setEvents] = useState(initialEvents);
  const [draft, setDraft] = useState('');
  const [secondsAgo, setSecondsAgo] = useState(0);
  const [narrow, setNarrow] = useState(window.innerWidth < 600);

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsAgo(secondsAgo + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onResize = () => setNarrow(window.innerWidth < 600);
    window.addEventListener('resize', onResize);
  }, []);

  const addEvent = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    events.unshift({ id: Date.now(), text });
    setEvents(events);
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
