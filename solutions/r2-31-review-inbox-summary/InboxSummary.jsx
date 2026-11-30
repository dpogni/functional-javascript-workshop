// PR #834 · "Inbox summary" (reviewed and fixed)
// Everything is derived from the props during render: no copies, no effects.

export default function InboxSummary({ messages, showArchived = false }) {
  const visible = messages.filter((m) => showArchived || !m.archived);
  const unread = visible.filter((m) => !m.read).length;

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
