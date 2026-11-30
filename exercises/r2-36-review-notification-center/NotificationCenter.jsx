import { useEffect, useState } from 'react';

// PR #905 · "Notification center"
// Review this code: add a `// REVIEW:` comment for each problem, then fix it.

function NotificationItem({ notification }) {
  const [open, setOpen] = useState(false);
  return (
    <li>
      {notification.text}{' '}
      <button aria-expanded={open} onClick={() => setOpen(!open)}>
        Details
      </button>
      {open && <p>{notification.details}</p>}
    </li>
  );
}

const oldest = (list) => list.reduce((a, b) => (b.time < a.time ? b : a));

export default function NotificationCenter({ user, initialNotifications = [] }) {
  if (!user) {
    return <p>Sign in to see notifications.</p>;
  }

  const [items, setItems] = useState(initialNotifications);
  const [online, setOnline] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      if (items.length === 0) return;
      setItems(items.filter((n) => n !== oldest(items)));
    }, 5000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const update = (e) => setOnline(e.type === 'online');
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
  }, []);

  const sorted = items.sort((a, b) => b.time - a.time);

  return (
    <section>
      <h1>{user.name}'s notifications</h1>
      <p data-testid="network">{online ? 'Online' : 'Offline'}</p>
      <ul>
        {sorted.map((n) => (
          <NotificationItem key={Math.random()} notification={n} />
        ))}
      </ul>
    </section>
  );
}
