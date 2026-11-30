// TODO: lay this out with Tailwind flexbox utilities (see README.md).

const MESSAGES = [
  { id: 1, from: 'Grace Hopper', subject: 'Compiler meeting moved to Thursday', time: '9:41 AM' },
  {
    id: 2,
    from: 'Linus Torvalds',
    subject: 'Re: patch series v3, please rebase onto the latest branch before we can merge any of it',
    time: 'Yesterday',
  },
  { id: 3, from: 'Margaret Hamilton', subject: 'Launch checklist', time: 'Mon' },
];

export default function Inbox({ messages = MESSAGES }) {
  return (
    <div>
      <header>
        <strong>Mailbox</strong>
        <nav aria-label="Folders">
          <a href="#inbox">Inbox</a>
          <a href="#sent">Sent</a>
          <a href="#archive">Archive</a>
        </nav>
        <button type="button">New message</button>
      </header>

      <ul aria-label="Messages">
        {messages.map((m) => (
          <li key={m.id}>
            <span data-testid="avatar" aria-hidden="true">
              {m.from[0]}
            </span>
            <div data-testid="text">
              <p>{m.from}</p>
              <p data-testid="subject">{m.subject}</p>
            </div>
            <time>{m.time}</time>
          </li>
        ))}
      </ul>
    </div>
  );
}
