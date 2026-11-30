import { render, screen, fireEvent } from '@testing-library/react';
import Playlist from '@ex/r2-13-memo-playlist/Playlist.jsx';
import { getRenderCounts, resetRenderCounts } from '@ex/r2-13-memo-playlist/renderTracker.js';

const SONGS = () => [
  { id: 'a', title: 'Blue', liked: false },
  { id: 'b', title: 'Gold', liked: true },
  { id: 'c', title: 'Red', liked: false },
];
const click = (name) => fireEvent.click(screen.getByRole('button', { name }));
const likedCount = () => screen.getByTestId('liked-count').textContent.trim();

beforeEach(() => resetRenderCounts());

describe('13 · Stop wasteful re-renders: playlist', () => {
  test('renders each row once on mount', () => {
    render(<Playlist initialSongs={SONGS()} />);
    expect(getRenderCounts()).toEqual({ a: 1, b: 1, c: 1 });
    expect(likedCount()).toBe('1 liked');
  });

  test('liking and removing work, repeatedly', () => {
    render(<Playlist initialSongs={SONGS()} />);
    click('Like Blue');
    click('Unlike Gold');
    click('Unlike Blue');
    click('Like Red');
    expect(screen.getByRole('button', { name: 'Unlike Red' })).toHaveAttribute('aria-pressed', 'true');
    expect(likedCount()).toBe('1 liked');
    click('Remove Gold');
    click('Remove Blue');
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
  });

  test('toggling shuffle re-renders zero rows', () => {
    render(<Playlist initialSongs={SONGS()} />);
    resetRenderCounts();
    click('Shuffle: off');
    click('Shuffle: on');
    expect(getRenderCounts()).toEqual({});
  });

  test('liking a song re-renders only that row', () => {
    render(<Playlist initialSongs={SONGS()} />);
    resetRenderCounts();
    click('Like Red');
    expect(getRenderCounts()).toEqual({ c: 1 });
  });

  test('removing a song re-renders none of the others', () => {
    render(<Playlist initialSongs={SONGS()} />);
    resetRenderCounts();
    click('Remove Blue');
    expect(getRenderCounts()).toEqual({});
  });
});
