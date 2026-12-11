// Live previews: how each exercise is shown in the "Preview" tab.
// `mod` is the module compiled from the code in the editor.
import { useEffect, useState } from 'react';
import { demosSetB } from './demosSetB.jsx';
import { demosRecursion } from './demosRecursion.jsx';
import {
  FILE_TREE,
  TABLE_COLUMNS,
  TABLE_ROWS,
  fakeFetchUser,
  GRID_PRODUCTS,
  CART_ITEMS,
  INVOICE_ITEMS,
  CONTACTS,
  ACTIVITY,
  fakeSearch,
  searchRequestCount,
} from '../playground/sampleData.js';

const FAQ = [
  { id: 'a', title: 'What is React?', content: 'A UI library.' },
  { id: 'b', title: 'What is JSX?', content: 'Syntax sugar for createElement.' },
  { id: 'c', title: 'What is a hook?', content: 'A function that taps into React features.' },
];
const TODOS = [
  { id: 1, text: 'Write tests', done: false },
  { id: 2, text: 'Ship it', done: false },
  { id: 3, text: 'Celebrate', done: true },
];
const TABS = [
  { id: 'html', label: 'HTML', content: 'Structure of the page' },
  { id: 'css', label: 'CSS', content: 'Style of the page' },
  { id: 'js', label: 'JavaScript', content: 'Behaviour of the page' },
];
const PRODUCTS = [
  { id: 'c', name: 'Coffee', price: 3.5 },
  { id: 'b', name: 'Bagel', price: 2.25 },
];

// Renders the default export with some props.
const component = (props = {}) =>
  function Demo({ mod }) {
    const C = mod.default;
    return <C {...props} />;
  };

function Note({ children }) {
  return <p style={{ color: '#667085', fontSize: 13 }}>{children}</p>;
}

function DemoControls({ children }) {
  return (
    <div style={{ display: 'flex', gap: 16, marginBottom: 16, fontSize: 13, color: '#667085' }}>{children}</div>
  );
}

// Wraps a Tailwind demo in a light/dark switch. Dark mode in the workshop is
// class-based: everything inside an element with class "dark" is dark.
function DarkModeFrame({ children }) {
  const [dark, setDark] = useState(false);
  return (
    <div>
      <DemoControls>
        <label>
          <input type="checkbox" checked={dark} onChange={(e) => setDark(e.target.checked)} /> Dark mode
        </label>
      </DemoControls>
      <div className={dark ? 'dark' : ''} style={{ background: dark ? '#020617' : '#f8fafc', padding: 16, borderRadius: 8 }}>
        {children}
      </div>
    </div>
  );
}

export const demos = {
  ...demosSetB,
  ...demosRecursion,
  // ---- TypeScript track (exercises with a UI) ----
  'ts-13-react-props': function Demo({ mod }) {
    const { Button, Badge, Card } = mod;
    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <div>
          <Button onClick={() => alert('Saved')}>Save</Button> <Button variant="danger">Delete</Button>{' '}
          <Badge tone="success">Paid</Badge>
        </div>
        <Card title="Usage" footer="Updated today">
          42 API calls
        </Card>
      </div>
    );
  },

  'ts-14-react-events-state': function Demo({ mod }) {
    const [sent, setSent] = useState(null);
    return (
      <div>
        <mod.SignupForm onSubmit={setSent} />
        <Note>{sent ? 'onSubmit(' + JSON.stringify(sent) + ')' : 'onSubmit not called yet'}</Note>
      </div>
    );
  },

  'ts-15-react-hooks': function Demo({ mod }) {
    const [on, toggle] = mod.useToggle();
    const [count, setCount] = mod.useLocalStorage('workshop-demo-count', 0);
    const ref = mod.useAutoFocus();
    return (
      <div style={{ display: 'grid', gap: 8, justifyItems: 'start' }}>
        <button onClick={toggle}>useToggle: {on ? 'on' : 'off'}</button>
        <button onClick={() => setCount((c) => c + 1)}>useLocalStorage: {count} (survives reloads)</button>
        <input ref={ref} placeholder="useAutoFocus: focused on load" />
      </div>
    );
  },

  'ts-16-react-context-reducer': function Demo({ mod }) {
    const { CartProvider, useCart, cartTotal } = mod;
    function Shop() {
      const { state, dispatch } = useCart();
      return (
        <div>
          <button onClick={() => dispatch({ type: 'add', item: { id: 'tea', name: 'Tea', price: 3 } })}>Add tea</button>{' '}
          <button onClick={() => dispatch({ type: 'add', item: { id: 'cake', name: 'Cake', price: 4 } })}>Add cake</button>{' '}
          <button onClick={() => dispatch({ type: 'clear' })}>Clear</button>
          <ul>
            {state.items.map((i) => (
              <li key={i.id}>
                {i.name} × {i.qty}
              </li>
            ))}
          </ul>
          <p>Total: {cartTotal(state)}</p>
        </div>
      );
    }
    return (
      <CartProvider>
        <Shop />
      </CartProvider>
    );
  },

  'ts-17-generic-components': function Demo({ mod }) {
    const plans = [
      { id: 'free', name: 'Free', price: 0 },
      { id: 'pro', name: 'Pro', price: 29 },
    ];
    const [plan, setPlan] = useState(null);
    return (
      <div>
        <mod.List items={plans} getKey={(p) => p.id} renderItem={(p) => p.name + ': ' + p.price} />
        <mod.Select label="Plan" options={plans} value={plan} getLabel={(p) => p.name} getValue={(p) => p.id} onChange={setPlan} />
        <Note>{plan ? 'onChange(' + JSON.stringify(plan) + ')' : 'Pick a plan'}</Note>
      </div>
    );
  },

  '01-counter': component(),
  '02-controlled-input': component(),
  '03-list-state': component({ initialItems: ['Milk', 'Eggs'] }),
  '04-lifting-state': component({ items: FAQ }),

  '05-context-basics': function Demo({ mod }) {
    const { UserProvider, UserBadge } = mod;
    const [signedIn, setSignedIn] = useState(true);
    return (
      <UserProvider user={signedIn ? { name: 'Ada' } : null}>
        <button onClick={() => setSignedIn((s) => !s)}>{signedIn ? 'Sign out' : 'Sign in'}</button>
        <header>
          <nav>
            <UserBadge />
          </nav>
        </header>
      </UserProvider>
    );
  },

  '06-use-memo': component({ products: ['Apple', 'Apricot', 'Banana', 'Cherry'] }),
  '07-memo-callback': component(),

  '08-theme-toggle': function Demo({ mod }) {
    const { ThemeProvider, ThemeToggle, useTheme } = mod;
    function Panel() {
      const { theme } = useTheme();
      const dark = theme === 'dark';
      return (
        <div style={{ padding: 16, marginTop: 8, background: dark ? '#111' : '#f4f4f4', color: dark ? '#eee' : '#111' }}>
          Current theme: <b>{theme}</b>
        </div>
      );
    }
    return (
      <ThemeProvider>
        <ThemeToggle />
        <Panel />
      </ThemeProvider>
    );
  },

  '09-ref-focus': component(),

  '10-use-toggle': function Demo({ mod }) {
    const { on, toggle, setOn, setOff } = mod.default();
    return (
      <div>
        <p>The light is {on ? 'ON 💡' : 'off'}</p>
        <button onClick={toggle}>toggle</button>
        <button onClick={setOn}>setOn</button>
        <button onClick={setOff}>setOff</button>
      </div>
    );
  },

  '11-effect-basics': function Demo({ mod }) {
    const [title, setTitle] = useState('Hello from exercise 11');
    mod.default(title);
    return (
      <div>
        <label>
          Title <input value={title} onChange={(e) => setTitle(e.target.value)} />
        </label>
        <p>
          <code>document.title</code> is now: <b>{document.title}</b>
        </p>
        <Note>Type to re-render. The line above shows the title as of the previous render.</Note>
      </div>
    );
  },

  '12-use-previous': function Demo({ mod }) {
    const [n, setN] = useState(0);
    const prev = mod.default(n);
    return (
      <div>
        <button onClick={() => setN((x) => x + 1)}>+1</button>
        <p>
          now: {n} · previous: {String(prev)}
        </p>
      </div>
    );
  },

  '13-memo-list': component({ initialTodos: TODOS }),
  '14-timeout-cleanup': component(),
  '15-stale-closure': component(),
  '16-traffic-light': component(),

  '17-use-debounce': function Demo({ mod }) {
    const [text, setText] = useState('');
    const debounced = mod.default(text, 500);
    return (
      <div>
        <input placeholder="type fast…" value={text} onChange={(e) => setText(e.target.value)} />
        <p>instant: {text}</p>
        <p>debounced (500ms): {debounced}</p>
      </div>
    );
  },

  '18-use-interval': function Demo({ mod }) {
    const [ticks, setTicks] = useState(0);
    const [running, setRunning] = useState(true);
    mod.default(() => setTicks(ticks + 1), running ? 1000 : null);
    return (
      <div>
        <p>ticks: {ticks}</p>
        <button onClick={() => setRunning((r) => !r)}>{running ? 'Pause' : 'Resume'}</button>
      </div>
    );
  },

  '19-tag-input': component({ initialTags: ['react', 'hooks'] }),
  '20-tabs-keyboard': component({ tabs: TABS }),

  '21-otp-input': function Demo({ mod }) {
    const C = mod.default;
    const [code, setCode] = useState(null);
    return (
      <div>
        <C onComplete={setCode} />
        <p>{code ? `onComplete("${code}")` : 'onComplete not called yet'}</p>
      </div>
    );
  },

  '22-reducer-basics': component({ products: PRODUCTS }),

  '23-form-validation': function Demo({ mod }) {
    const C = mod.default;
    const [sent, setSent] = useState(null);
    return (
      <div>
        <C onSubmit={setSent} />
        <p>{sent ? `onSubmit(${JSON.stringify(sent)})` : 'onSubmit not called yet'}</p>
      </div>
    );
  },

  '24-signup-wizard': function Demo({ mod }) {
    const C = mod.default;
    const [sent, setSent] = useState(null);
    return (
      <div>
        <C onSubmit={setSent} />
        {sent && <Note>onSubmit({JSON.stringify(sent)})</Note>}
      </div>
    );
  },

  '25-star-rating': function Demo({ mod }) {
    const C = mod.default;
    const [last, setLast] = useState(null);
    return (
      <div>
        <C onChange={setLast} />
        <Note>{last === null ? 'onChange not called yet' : `onChange(${last})`}</Note>
      </div>
    );
  },

  '26-file-explorer': component({ tree: FILE_TREE }),

  '27-modal-dialog': function Demo({ mod }) {
    const Modal = mod.default;
    const [open, setOpen] = useState(false);
    return (
      <div>
        <button onClick={() => setOpen(true)}>Open settings</button>
        <Note>The text below should not scroll while the modal is open.</Note>
        {Array.from({ length: 30 }, (_, i) => (
          <p key={i}>Page content line {i + 1}</p>
        ))}
        <Modal isOpen={open} onClose={() => setOpen(false)} title="Settings">
          <p>Press Escape, click outside, or use the close button.</p>
          <label>
            Nickname <input />
          </label>
        </Modal>
      </div>
    );
  },

  '28-data-table': component({ columns: TABLE_COLUMNS, rows: TABLE_ROWS }),

  '29-data-fetching': function Demo({ mod }) {
    const UserProfile = mod.default;
    const [userId, setUserId] = useState(1);
    return (
      <div>
        <div>
          {[1, 2, 3].map((id) => (
            <button key={id} onClick={() => setUserId(id)} style={{ fontWeight: id === userId ? 700 : 400 }}>
              User {id}
            </button>
          ))}
        </div>
        <Note>User 1 takes 2s, user 2 takes 0.4s, user 3 fails every other time. Click 1 then 2 quickly.</Note>
        <UserProfile userId={userId} fetchUser={fakeFetchUser} />
      </div>
    );
  },

  '30-review-lazy-state': component(),

  '31-review-derived-state': function Demo({ mod }) {
    const CartSummary = mod.default;
    const [items, setItems] = useState(CART_ITEMS);
    const [coupon, setCoupon] = useState(null);
    return (
      <div>
        <button onClick={() => setItems((all) => [...all, { id: all.length + 1, name: 'Mug', price: 9, qty: 1 }])}>
          Add a mug
        </button>
        <button onClick={() => setCoupon((c) => (c ? null : { code: 'TEN', percentOff: 10 }))}>
          {coupon ? 'Remove coupon' : 'Apply coupon TEN'}
        </button>
        <Note>These buttons change the props the parent passes in.</Note>
        <CartSummary items={items} coupon={coupon} />
      </div>
    );
  },

  '32-review-memo-props': function Demo({ mod }) {
    const ProductGrid = mod.default;
    const [currency, setCurrency] = useState('USD');
    return (
      <div>
        <label>
          Currency (parent prop){' '}
          <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
            <option>USD</option>
            <option>EUR</option>
            <option>GBP</option>
          </select>
        </label>
        <ProductGrid products={GRID_PRODUCTS} currency={currency} />
      </div>
    );
  },

  '33-review-stale-deps': function Demo({ mod }) {
    const Invoice = mod.default;
    const [taxRate, setTaxRate] = useState(0.1);
    const [sent, setSent] = useState(null);
    return (
      <div>
        <label>
          Tax rate (parent prop){' '}
          <select value={taxRate} onChange={(e) => setTaxRate(Number(e.target.value))}>
            <option value={0.1}>10%</option>
            <option value={0.2}>20%</option>
          </select>
        </label>
        <Invoice items={INVOICE_ITEMS} taxRate={taxRate} onSubmit={setSent} />
        <Note>{sent ? `onSubmit(${JSON.stringify(sent)})` : 'onSubmit not called yet'}</Note>
      </div>
    );
  },

  '34-review-effect-deps': function Demo({ mod }) {
    const SearchResults = mod.default;
    const [query, setQuery] = useState('tea');
    const [, tick] = useState(0);
    useEffect(() => {
      const id = setInterval(() => tick((n) => n + 1), 500);
      return () => clearInterval(id);
    }, []);
    return (
      <div>
        <label>
          Query (parent prop) <input value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <Note>Requests made so far: {searchRequestCount()}. (This demo re-renders twice a second.)</Note>
        <SearchResults query={query} search={fakeSearch} />
      </div>
    );
  },

  '35-review-keys-identity': component({ initialContacts: CONTACTS }),

  '36-review-capstone': function Demo({ mod }) {
    const ActivityFeed = mod.default;
    const [signedIn, setSignedIn] = useState(true);
    return (
      <div>
        <button onClick={() => setSignedIn((s) => !s)}>{signedIn ? 'Sign out' : 'Sign in'}</button>
        <ActivityFeed user={signedIn ? { name: 'Ada' } : null} initialEvents={ACTIVITY} />
      </div>
    );
  },

  '37-tw-utility-basics': component(),
  '38-tw-flexbox': component(),
  '39-tw-responsive': component(),

  '40-tw-states': function Demo({ mod }) {
    const C = mod.default;
    const [invalid, setInvalid] = useState(false);
    const [saving, setSaving] = useState(false);
    return (
      <div>
        <DemoControls>
          <label>
            <input type="checkbox" checked={invalid} onChange={(e) => setInvalid(e.target.checked)} /> emailInvalid
          </label>
          <label>
            <input type="checkbox" checked={saving} onChange={(e) => setSaving(e.target.checked)} /> saving
          </label>
        </DemoControls>
        <C emailInvalid={invalid} saving={saving} />
      </div>
    );
  },

  '41-tw-dark-mode': function Demo({ mod }) {
    const C = mod.default;
    return (
      <DarkModeFrame>
        <C />
      </DarkModeFrame>
    );
  },

  '42-tw-react-variants': function Demo({ mod }) {
    const Button = mod.default;
    const row = { display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', marginBottom: 16 };
    return (
      <div>
        {['primary', 'secondary', 'danger', 'ghost'].map((variant) => (
          <div key={variant} style={row}>
            <code style={{ width: 80, fontSize: 12 }}>{variant}</code>
            <Button variant={variant} size="sm">Small</Button>
            <Button variant={variant}>Medium</Button>
            <Button variant={variant} size="lg">Large</Button>
            <Button variant={variant} disabled>Disabled</Button>
          </div>
        ))}
        <Note>Try Tab to see the focus ring.</Note>
      </div>
    );
  },

  '43-tw-capstone': function Demo({ mod }) {
    const C = mod.default;
    return (
      <DarkModeFrame>
        <C />
      </DarkModeFrame>
    );
  },
};
