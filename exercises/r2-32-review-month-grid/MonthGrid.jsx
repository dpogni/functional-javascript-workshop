import { memo, useState } from 'react';
import { trackRender } from './renderTracker.js';

// PR #851 · "Week planner: memoize day cells"
// Review this code: add a `// REVIEW:` comment for each problem, then fix it.
// Keep the trackRender call: the grader counts cell renders.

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

  const fmt = new Intl.DateTimeFormat(locale, { weekday: 'short', day: 'numeric', timeZone: 'UTC' });
  const toggle = (day) => setSelected(selected.includes(day) ? selected.filter((d) => d !== day) : [...selected, day]);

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
            events={events.filter((e) => e.day === day)}
            selected={selected.includes(day)}
            style={{ padding: 4, border: '1px solid #ddd' }}
            formatDate={(d) => fmt.format(new Date(d))}
            onToggle={toggle}
          />
        ))}
      </ol>
    </div>
  );
}
