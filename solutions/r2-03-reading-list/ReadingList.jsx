import { useRef, useState } from 'react';

export default function ReadingList({ initialBooks = [] }) {
  const nextId = useRef(0);
  const makeBook = (title) => ({ id: nextId.current++, title, read: false });

  const [books, setBooks] = useState(() => initialBooks.map(makeBook));
  const [draft, setDraft] = useState('');

  const add = (e) => {
    e.preventDefault();
    const title = draft.trim();
    if (!title) return;
    setBooks((prev) => [...prev, makeBook(title)]);
    setDraft('');
  };
  const toggle = (id) => setBooks((prev) => prev.map((b) => (b.id === id ? { ...b, read: !b.read } : b)));
  const remove = (id) => setBooks((prev) => prev.filter((b) => b.id !== id));

  const readCount = books.filter((b) => b.read).length;

  return (
    <div>
      <form onSubmit={add}>
        <label htmlFor="title">Title</label> <input id="title" value={draft} onChange={(e) => setDraft(e.target.value)} />
        <button type="submit">Add</button>
      </form>
      <p data-testid="progress">
        {readCount} of {books.length} read
      </p>
      {books.length === 0 ? (
        <p>No books yet</p>
      ) : (
        <ul>
          {books.map((book) => (
            <li key={book.id} data-read={String(book.read)}>
              {book.title}{' '}
              <button
                type="button"
                aria-label={`Mark ${book.title} as ${book.read ? 'unread' : 'read'}`}
                onClick={() => toggle(book.id)}
              >
                {book.read ? 'Unread' : 'Read'}
              </button>{' '}
              <button type="button" aria-label={`Remove ${book.title}`} onClick={() => remove(book.id)}>
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
