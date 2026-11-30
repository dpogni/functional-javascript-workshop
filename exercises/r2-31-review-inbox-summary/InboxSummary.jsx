import { useEffect, useState } from 'react';

// PR #834 · "Inbox summary"
// Review this code: add a `// REVIEW:` comment for each problem, then fix it.

export default function InboxSummary({ messages, showArchived = false }) {
  const [items, setItems] = useState(messages);
  const [visible, setVisible] = useState([]);
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    setVisible(items.filter((m) => showArchived || !m.archived));
  }, [items, showArchived]);

  useEffect(() => {
    setUnread(visible.filter((m) => !m.read).length);
  }, [visible]);

  return (
    <section>
      <h1>Inbox</h1>
      <p data-testid="unread">{unread} unread</p>
      <ul>
        {visible.map((m) => (
          <li key={m.id}>{m.subject}</li>
        ))}
      </ul>
    </section>
  );
}
