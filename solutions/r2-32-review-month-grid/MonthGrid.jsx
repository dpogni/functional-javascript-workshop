import { memo, useCallback, useMemo, useState } from 'react';
import { trackRender } from './renderTracker.js';

// PR #851 · "Week planner: memoize day cells" (reviewed and fixed)

const CELL_STYLE = { padding: 4, border: '1px solid #ddd' };
const NO_EVENTS = []; // shared, so days without events keep the same prop

const DayCell = memo(function DayCell({ day, events, selected, style, formatDate, onToggle }) {
  trackRender(day);
  return (
    <li style={style}>
      <button aria-pressed={selected} onClick={() => onToggle(day)}>
        {formatDate(day)}
      </button>
      <ul>
        {events.map((e) => (
          <li key={e.id}>{e.title}</li>
        ))}
      </ul>
    </li>
  );
});

export default function MonthGrid({ days, events, locale = 'en-US' }) {
  const [selected, setSelected] = useState([]);
  const [note, setNote] = useState('');

  // Group once per events array, instead of filtering per cell per render.
  const byDay = useMemo(() => {
    const groups = {};
    for (const e of events) (groups[e.day] ??= []).push(e);
    return groups;
  }, [events]);

  const formatDate = useMemo(() => {
    const fmt = new Intl.DateTimeFormat(locale, { weekday: 'short', day: 'numeric', timeZone: 'UTC' });
    return (d) => fmt.format(new Date(d));
  }, [locale]);

  const toggle = useCallback(
    (day) => setSelected((prev) => (prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day])),
    []
  );

  return (
    <div>
      <label>
        Note <input value={note} onChange={(e) => setNote(e.target.value)} />
      </label>
      <ol>
        {days.map((day) => (
          <DayCell
            key={day}
            day={day}
            events={byDay[day] ?? NO_EVENTS}
            selected={selected.includes(day)}
            style={CELL_STYLE}
            formatDate={formatDate}
            onToggle={toggle}
          />
        ))}
      </ol>
    </div>
  );
}
