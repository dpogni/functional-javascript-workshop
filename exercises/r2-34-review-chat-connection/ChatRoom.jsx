import { useEffect, useState } from 'react';

// PR #879 · "Chat room"
// Review this code: add a `// REVIEW:` comment for each problem, then fix it.

export default function ChatRoom({ roomId, serverUrl = 'wss://chat.example.com', createConnection }) {
  const [draft, setDraft] = useState('');
  const options = { serverUrl, roomId };

  useEffect(() => {
    const connection = createConnection(options);
    connection.connect();
  }, [options]);

  return (
    <section>
      <h1>#{roomId}</h1>
      <label>
        Message <input value={draft} onChange={(e) => setDraft(e.target.value)} />
      </label>
    </section>
  );
}
