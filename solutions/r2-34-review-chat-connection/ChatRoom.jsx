import { useEffect, useState } from 'react';

// PR #879 · "Chat room" (reviewed and fixed)

export default function ChatRoom({ roomId, serverUrl = 'wss://chat.example.com', createConnection }) {
  const [draft, setDraft] = useState('');

  useEffect(() => {
    // Built inside the effect: the dependencies are plain strings.
    const connection = createConnection({ serverUrl, roomId });
    connection.connect();
    return () => connection.disconnect(); // close it on room change and unmount
  }, [serverUrl, roomId, createConnection]);

  return (
    <section>
      <h1>#{roomId}</h1>
      <label>
        Message <input value={draft} onChange={(e) => setDraft(e.target.value)} />
      </label>
    </section>
  );
}
