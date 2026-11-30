import { render, screen, fireEvent, within } from '@testing-library/react';
import Queue, { initialQueue, queueReducer, formatDuration } from '@ex/r2-22-queue-reducer/Queue.jsx';

const LIBRARY = [
  { id: 'a', title: 'Blue', seconds: 200 },
  { id: 'b', title: 'Gold', seconds: 130 },
  { id: 'c', title: 'Red', seconds: 120 },
];
const deepFreeze = (o) => {
  Object.values(o).forEach((v) => v && typeof v === 'object' && deepFreeze(v));
  return Object.freeze(o);
};
const reduce = (state, ...actions) => actions.reduce((s, a) => queueReducer(deepFreeze(s), a), state);
const titles = (state) => state.songs.map((s) => s.title);

describe('22 · useReducer basics: play queue (reducer)', () => {
  test('ADD appends, even the same song twice, with distinct keys', () => {
    const s = reduce(initialQueue, { type: 'ADD', song: LIBRARY[0] }, { type: 'ADD', song: LIBRARY[1] }, { type: 'ADD', song: LIBRARY[0] });
    expect(titles(s)).toEqual(['Blue', 'Gold', 'Blue']);
    expect(new Set(s.songs.map((x) => x.key)).size).toBe(3);
  });

  test('MOVE_UP / MOVE_DOWN swap neighbours', () => {
    let s = reduce(initialQueue, ...LIBRARY.map((song) => ({ type: 'ADD', song })));
    s = reduce(s, { type: 'MOVE_UP', key: s.songs[2].key });
    expect(titles(s)).toEqual(['Blue', 'Red', 'Gold']);
    s = reduce(s, { type: 'MOVE_DOWN', key: s.songs[0].key });
    expect(titles(s)).toEqual(['Red', 'Blue', 'Gold']);
  });

  test('moving past the ends, unknown keys and unknown actions return the same state', () => {
    const s = deepFreeze(reduce(initialQueue, { type: 'ADD', song: LIBRARY[0] }, { type: 'ADD', song: LIBRARY[1] }));
    expect(queueReducer(s, { type: 'MOVE_UP', key: s.songs[0].key })).toBe(s);
    expect(queueReducer(s, { type: 'MOVE_DOWN', key: s.songs[1].key })).toBe(s);
    expect(queueReducer(s, { type: 'MOVE_UP', key: 'nope' })).toBe(s);
    expect(queueReducer(s, { type: 'SHUFFLE' })).toBe(s);
  });

  test('REMOVE removes only that entry; CLEAR empties', () => {
    let s = reduce(initialQueue, { type: 'ADD', song: LIBRARY[0] }, { type: 'ADD', song: LIBRARY[0] });
    s = reduce(s, { type: 'REMOVE', key: s.songs[0].key });
    expect(s.songs).toHaveLength(1);
    expect(reduce(s, { type: 'CLEAR' }).songs).toEqual([]);
  });

  test('formatDuration', () => {
    expect(formatDuration(450)).toBe('7:30');
    expect(formatDuration(65)).toBe('1:05');
    expect(formatDuration(0)).toBe('0:00');
  });
});

describe('22 · useReducer basics: play queue (UI)', () => {
  const click = (name) => fireEvent.click(screen.getByRole('button', { name }));
  const rows = () => screen.queryAllByRole('listitem').map((li) => li.firstChild.textContent.trim());

  test('add, reorder, remove, total and clear', () => {
    render(<Queue library={LIBRARY} />);
    expect(screen.getByText('Queue is empty')).toBeInTheDocument();
    click('Add Blue');
    click('Add Gold');
    click('Add Red');
    expect(rows()).toEqual(['Blue', 'Gold', 'Red']);
    expect(screen.getByTestId('total')).toHaveTextContent('Total 7:30');
    click('Move Red up');
    expect(rows()).toEqual(['Blue', 'Red', 'Gold']);
    click('Move Blue down');
    expect(rows()).toEqual(['Red', 'Blue', 'Gold']);
    click('Remove Blue');
    expect(screen.getByTestId('total')).toHaveTextContent('Total 4:10');
    click('Clear queue');
    expect(screen.getByText('Queue is empty')).toBeInTheDocument();
  });
});
