// Live previews for React set B. `mod` is the module compiled from the editor.
import { useEffect, useRef, useState } from 'react';

const Note = ({ children }) => <p style={{ color: '#667085', fontSize: 13 }}>{children}</p>;

const component = (props = {}) =>
  function Demo({ mod }) {
    const C = mod.default;
    return <C {...props} />;
  };

const Log = ({ lines }) => (
  <pre style={{ fontSize: 12, background: '#f4f4f5', padding: 8, borderRadius: 6, maxHeight: 140, overflow: 'auto' }}>
    {lines.length ? lines.join('\n') : '(nothing yet)'}
  </pre>
);

function useLog() {
  const [lines, setLines] = useState([]);
  const add = (line) => setLines((l) => [...l, line].slice(-12));
  return [lines, add];
}

const PLANS = [
  { id: 'free', name: 'Free', price: 0 },
  { id: 'pro', name: 'Pro', price: 12 },
  { id: 'team', name: 'Team', price: 30 },
];

const LIBRARY = [
  { id: 'a', title: 'Blue', seconds: 200 },
  { id: 'b', title: 'Gold', seconds: 130 },
  { id: 'c', title: 'Red', seconds: 120 },
];

const THREAD = [
  {
    id: 'c1',
    author: 'Ada',
    text: 'Shipping the new editor today 🎉',
    createdAt: '2024-03-01T10:00:00Z',
    replies: [
      { id: 'r1', author: 'Ken', text: 'Nice! Any perf numbers?', createdAt: '2024-03-01T11:00:00Z', replies: [{ id: 'rr1', author: 'Ada', text: '2× faster typing.', createdAt: '2024-03-01T12:00:00Z' }] },
      { id: 'r2', author: 'Grace', text: 'Ship it.', createdAt: '2024-03-01T11:30:00Z' },
    ],
  },
  { id: 'c2', author: 'Linus', text: 'Reviewing after lunch.', createdAt: '2024-03-01T10:30:00Z' },
];

const ORDERS = [
  ['2024-03-04', 'Ada Lovelace', 'paid', 120],
  ['2024-01-15', 'Grace Hopper', 'pending', 45.5],
  ['2024-02-20', 'Alan Turing', 'paid', 300],
  ['2024-05-01', 'Ada Byron', 'refunded', 80],
  ['2024-04-11', 'Linus T', 'paid', 9.99],
  ['2024-01-02', 'Ken T', 'pending', 15],
].map(([date, customer, status, total], i) => ({ id: i + 1, date, customer, status, total }));

const PRODUCTS = { p1: 'Lamp', p2: 'Chair', p3: 'Desk', p4: 'Rug' };

const MAIL = [
  { id: 1, subject: 'Invoice', read: false, archived: false },
  { id: 2, subject: 'Lunch?', read: true, archived: false },
  { id: 3, subject: 'Old thread', read: false, archived: true },
];

// A pretend product API: p1 takes 1.5s, p2 is fast, p3 fails.
function fakeFetchProduct(id, { signal } = {}) {
  const catalog = { p1: { name: 'Desk lamp', stock: 12 }, p2: { name: 'Chair', stock: 3 } };
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      if (!catalog[id]) reject(new Error('Not found'));
      else resolve({ ...catalog[id], stock: catalog[id].stock - Math.floor(Math.random() * 3) });
    }, id === 'p1' ? 1500 : 400);
    signal?.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new DOMException('Aborted', 'AbortError'));
    });
  });
}

export const demosSetB = {
  'r2-01-quantity-stepper': component({ initial: 1, min: 1, max: 10 }),
  'r2-02-tweet-composer': function Demo({ mod }) {
    const [posts, setPosts] = useState([]);
    return (
      <div>
        <mod.default limit={40} onPost={(t) => setPosts((p) => [...p, t])} />
        <Log lines={posts.map((p) => 'onPost: ' + p)} />
      </div>
    );
  },
  'r2-03-reading-list': component({ initialBooks: ['Dune', 'Emma'] }),
  'r2-04-plan-picker': function Demo({ mod }) {
    const [lines, add] = useLog();
    return (
      <div>
        <mod.default plans={PLANS} onChange={(p) => add('onChange: ' + p.name)} />
        <Log lines={lines} />
      </div>
    );
  },
  'r2-05-locale-context': function Demo({ mod }) {
    const [locale, setLocale] = useState('en');
    return (
      <div>
        {['en', 'fr', 'es'].map((l) => (
          <button key={l} onClick={() => setLocale(l)} style={{ fontWeight: l === locale ? 700 : 400 }}>
            {l}
          </button>
        ))}
        <mod.LocaleProvider locale={locale}>
          <mod.Greeting name="Ada" />
        </mod.LocaleProvider>
      </div>
    );
  },
  'r2-06-use-memo-leaderboard': component({
    players: [
      { name: 'Ada', score: 40 },
      { name: 'Grace', score: 90 },
      { name: 'Linus', score: 65 },
    ],
  }),
  'r2-07-memo-callback-composer': component(),
  'r2-08-units-provider': function Demo({ mod }) {
    return (
      <mod.UnitsProvider>
        <mod.UnitsToggle />
        <p>
          Morning run: <mod.Distance km={5} />
        </p>
        <p>
          Marathon: <mod.Distance km={42.195} />
        </p>
      </mod.UnitsProvider>
    );
  },
  'r2-09-inline-rename': function Demo({ mod }) {
    const [lines, add] = useLog();
    return (
      <div>
        <mod.default initialTitle="Q3 roadmap" onSave={(t) => add('onSave: ' + t)} />
        <Log lines={lines} />
      </div>
    );
  },
  'r2-10-use-counter': function Demo({ mod }) {
    const { count, increment, decrement, reset, set } = mod.default({ initial: 5, min: 0, max: 10 });
    return (
      <div>
        <p>count: {count} (0 to 10)</p>
        <button onClick={decrement}>−</button> <button onClick={increment}>+</button> <button onClick={reset}>reset</button>{' '}
        <button onClick={() => set(99)}>set(99)</button>
      </div>
    );
  },
  'r2-11-use-body-class': function Demo({ mod }) {
    const [on, setOn] = useState(true);
    function Child() {
      mod.default('demo-highlight');
      return <p>Mounted: the iframe body has class "demo-highlight".</p>;
    }
    const [, tick] = useState(0);
    useEffect(() => {
      const id = setInterval(() => tick((n) => n + 1), 300);
      return () => clearInterval(id);
    }, []);
    return (
      <div>
        <button onClick={() => setOn((o) => !o)}>{on ? 'Unmount' : 'Mount'}</button>
        {on && <Child />}
        <Note>body.className: "{document.body.className}"</Note>
      </div>
    );
  },
  'r2-12-use-has-changed': function Demo({ mod }) {
    const [price, setPrice] = useState(100);
    const [, rerender] = useState(0);
    const changed = mod.default(price);
    return (
      <div>
        <p style={{ background: changed ? '#fef08a' : 'transparent' }}>Price: {price} {changed ? '(changed!)' : ''}</p>
        <button onClick={() => setPrice((p) => p + 1)}>Change price</button> <button onClick={() => rerender((n) => n + 1)}>Re-render only</button>
      </div>
    );
  },
  'r2-13-memo-playlist': component({
    initialSongs: [
      { id: 'a', title: 'Blue', liked: false },
      { id: 'b', title: 'Gold', liked: true },
      { id: 'c', title: 'Red', liked: false },
    ],
  }),
  'r2-14-copy-button': function Demo({ mod }) {
    const [lines, add] = useLog();
    return (
      <div>
        <code>sk-test-1234</code> <mod.default text="sk-test-1234" copy={(t) => add('copy: ' + t)} />
        <Log lines={lines} />
      </div>
    );
  },
  'r2-15-bug-hunt-countdown': component({ from: 10 }),
  'r2-16-breathing-guide': component(),
  'r2-17-use-throttle': function Demo({ mod }) {
    const [text, setText] = useState('');
    const throttled = mod.default(text, 800);
    return (
      <div>
        <input placeholder="type continuously…" value={text} onChange={(e) => setText(e.target.value)} />
        <p>instant: {text}</p>
        <p>throttled (800ms): {throttled}</p>
      </div>
    );
  },
  'r2-18-use-timeout': function Demo({ mod }) {
    const [message, setMessage] = useState('Toast will hide in 3s');
    const { reset, clear } = mod.default(() => setMessage('(hidden)'), 3000);
    return (
      <div>
        <p>{message}</p>
        <button onClick={() => { setMessage('Toast will hide in 3s'); reset(); }}>reset()</button>{' '}
        <button onClick={clear}>clear()</button>
      </div>
    );
  },
  'r2-19-command-history': function Demo({ mod }) {
    const [lines, add] = useLog();
    return (
      <div>
        <mod.default onRun={(c) => add('$ ' + c)} />
        <Note>Run a few commands, then use ↑ / ↓.</Note>
        <Log lines={lines} />
      </div>
    );
  },
  'r2-20-segmented-control': function Demo({ mod }) {
    const [lines, add] = useLog();
    return (
      <div>
        <mod.default label="Range" options={['Day', 'Week', 'Month']} onChange={(v) => add('onChange: ' + v)} />
        <Note>Click one, then try the arrow keys, Home and End.</Note>
        <Log lines={lines} />
      </div>
    );
  },
  'r2-21-ip-address-input': function Demo({ mod }) {
    const [ip, setIp] = useState(null);
    return (
      <div>
        <mod.default onComplete={setIp} />
        <Note>{ip ? 'onComplete("' + ip + '")' : 'Type an address, or paste 192.168.0.1'}</Note>
      </div>
    );
  },
  'r2-22-queue-reducer': component({ library: LIBRARY }),
  'r2-23-contact-form': function Demo({ mod }) {
    const [lines, add] = useLog();
    return (
      <div>
        <mod.default onSubmit={(v) => add('onSubmit: ' + JSON.stringify(v))} />
        <Log lines={lines} />
      </div>
    );
  },
  'r2-24-checkout-wizard': function Demo({ mod }) {
    const [lines, add] = useLog();
    return (
      <div>
        <mod.default onPlace={(v) => add('onPlace: ' + JSON.stringify(v))} />
        <Note>Card: 4242 4242 4242 4242, expiry 09/28</Note>
        <Log lines={lines} />
      </div>
    );
  },
  'r2-25-swatch-picker': component({
    colors: [
      { name: 'Teal', hex: '#0d9488' },
      { name: 'Coral', hex: '#f87171' },
      { name: 'Slate', hex: '#475569' },
    ],
  }),
  'r2-26-comment-thread': component({ comments: THREAD }),
  'r2-27-dropdown-menu': function Demo({ mod }) {
    const [lines, add] = useLog();
    return (
      <div>
        <mod.default label="Actions" items={['Rename', 'Duplicate', 'Delete']} onSelect={(i) => add('onSelect: ' + i)} />
        <div style={{ height: 120 }} />
        <Log lines={lines} />
      </div>
    );
  },
  'r2-28-order-table': component({ orders: ORDERS }),
  'r2-29-product-details-fetch': function Demo({ mod }) {
    const [id, setId] = useState('p1');
    return (
      <div>
        {['p1', 'p2', 'p3'].map((p) => (
          <button key={p} onClick={() => setId(p)} style={{ fontWeight: p === id ? 700 : 400 }}>
            {p}
          </button>
        ))}
        <Note>p1 is slow, p2 is fast, p3 fails. Try p1 then p2 quickly, and Refresh.</Note>
        <mod.default productId={id} fetchProduct={fakeFetchProduct} />
      </div>
    );
  },
  'r2-30-review-recently-viewed': function Demo({ mod }) {
    const [id, setId] = useState('p1');
    return (
      <div>
        {Object.entries(PRODUCTS).map(([p, name]) => (
          <button key={p} onClick={() => setId(p)} style={{ fontWeight: p === id ? 700 : 400 }}>
            View {name}
          </button>
        ))}
        <mod.default productId={id} products={PRODUCTS} />
      </div>
    );
  },
  'r2-31-review-inbox-summary': function Demo({ mod }) {
    const [mail, setMail] = useState(MAIL);
    const [showArchived, setShowArchived] = useState(false);
    return (
      <div>
        <button onClick={() => setMail((m) => [...m, { id: m.length + 1, subject: 'New mail #' + (m.length + 1), read: false, archived: false }])}>
          New mail arrives
        </button>{' '}
        <label>
          <input type="checkbox" checked={showArchived} onChange={(e) => setShowArchived(e.target.checked)} /> showArchived
        </label>
        <mod.default messages={mail} showArchived={showArchived} />
      </div>
    );
  },
  'r2-32-review-month-grid': function Demo({ mod }) {
    const [locale, setLocale] = useState('en-US');
    return (
      <div>
        <select value={locale} onChange={(e) => setLocale(e.target.value)}>
          <option>en-US</option>
          <option>fr-FR</option>
          <option>ja-JP</option>
        </select>
        <mod.default
          locale={locale}
          days={['2024-03-04', '2024-03-05', '2024-03-06', '2024-03-07', '2024-03-08']}
          events={[
            { id: 1, day: '2024-03-04', title: 'Standup' },
            { id: 2, day: '2024-03-06', title: 'Review' },
          ]}
        />
      </div>
    );
  },
  'r2-33-review-sales-report': function Demo({ mod }) {
    const [currency, setCurrency] = useState('USD');
    const [lines, add] = useLog();
    return (
      <div>
        <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
          <option>USD</option>
          <option>EUR</option>
        </select>
        <mod.default
          currency={currency}
          onExport={(ids) => add('onExport: ' + JSON.stringify(ids))}
          sales={[
            { id: 1, date: '2024-01-05', amount: 120 },
            { id: 2, date: '2024-02-10', amount: 40 },
            { id: 3, date: '2024-03-15', amount: 300 },
          ]}
        />
        <Log lines={lines} />
      </div>
    );
  },
  'r2-34-review-chat-connection': function Demo({ mod }) {
    const [room, setRoom] = useState('general');
    const [lines, add] = useLog();
    const addRef = useRef(add);
    addRef.current = add;
    const [createConnection] = useState(() => ({ roomId }) => ({
      connect: () => addRef.current('connect ' + roomId),
      disconnect: () => addRef.current('disconnect ' + roomId),
    }));
    return (
      <div>
        {['general', 'random'].map((r) => (
          <button key={r} onClick={() => setRoom(r)} style={{ fontWeight: r === room ? 700 : 400 }}>
            #{r}
          </button>
        ))}
        <mod.default roomId={room} createConnection={createConnection} />
        <Note>Watch the log while typing a message.</Note>
        <Log lines={lines} />
      </div>
    );
  },
  'r2-35-review-survey-builder': component({
    initialQuestions: [
      { id: 'q1', text: 'Age?' },
      { id: 'q2', text: 'Country?' },
      { id: 'q3', text: 'Feedback?' },
    ],
  }),
  'r2-36-review-notification-center': function Demo({ mod }) {
    const [signedIn, setSignedIn] = useState(true);
    return (
      <div>
        <button onClick={() => setSignedIn((s) => !s)}>{signedIn ? 'Sign out' : 'Sign in'}</button>
        <mod.default
          user={signedIn ? { name: 'Ada' } : null}
          initialNotifications={[
            { id: 'a', text: 'Build passed', details: 'main #812', time: 3 },
            { id: 'b', text: 'New comment', details: 'on PR #44', time: 5 },
            { id: 'c', text: 'Deploy started', details: 'prod', time: 1 },
          ]}
        />
      </div>
    );
  },
};
