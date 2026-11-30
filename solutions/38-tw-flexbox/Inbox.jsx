// Laid out with Tailwind flexbox utilities (reference solution).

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
      <header className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-3">
        <strong>Mailbox</strong>
        <nav aria-label="Folders" className="flex gap-6 text-sm font-medium text-slate-600">
          <a href="#inbox">Inbox</a>
          <a href="#sent">Sent</a>
          <a href="#archive">Archive</a>
        </nav>
        <button type="button">New message</button>
      </header>

      <ul aria-label="Messages" className="divide-y divide-slate-100">
        {messages.map((m) => (
          <li key={m.id} className="flex items-center gap-3 p-3">
            <span
              data-testid="avatar"
              aria-hidden="true"
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700"
            >
              {m.from[0]}
            </span>
            <div data-testid="text" className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-900">{m.from}</p>
              <p data-testid="subject" className="truncate text-sm text-slate-600">
                {m.subject}
              </p>
            </div>
            <time className="shrink-0 text-xs whitespace-nowrap text-slate-500">{m.time}</time>
          </li>
        ))}
      </ul>
    </div>
  );
}
