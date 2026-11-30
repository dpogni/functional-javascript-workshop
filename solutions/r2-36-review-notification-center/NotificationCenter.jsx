import { useEffect, useState } from 'react';

// PR #905 · "Notification center" (reviewed and fixed)

function NotificationItem({ notification }) {
  const [open, setOpen] = useState(false);
  return (
    <li>
      {notification.text}{' '}
      <button aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        Details
      </button>
      {open && <p>{notification.details}</p>}
    </li>
  );
}

const oldest = (list) => list.reduce((a, b) => (b.time < a.time ? b : a));

// Signed-out check before any hooks run, in a separate component.
export default function NotificationCenter({ user, initialNotifications = [] }) {
  if (!user) return <p>Sign in to see notifications.</p>;
  return <Notifications user={user} initialNotifications={initialNotifications} />;
}

function Notifications({ user, initialNotifications }) {
  const [items, setItems] = useState(initialNotifications);
  const [online, setOnline] = useState(true);

  useEffect(() => {
    // Updater: always works on the current list.
    const id = setInterval(() => {
      setItems((prev) => (prev.length === 0 ? prev : prev.filter((n) => n !== oldest(prev))));
    }, 5000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const update = (e) => setOnline(e.type === 'online');
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, []);

  // A sorted copy: never reorder state (or props) in place.
  const sorted = [...items].sort((a, b) => b.time - a.time);

  return (
    <section>
      <h1>{user.name}'s notifications</h1>
      <p data-testid="network">{online ? 'Online' : 'Offline'}</p>
      <ul>
        {sorted.map((n) => (
          <NotificationItem key={n.id} notification={n} />
        ))}
      </ul>
    </section>
  );
}
