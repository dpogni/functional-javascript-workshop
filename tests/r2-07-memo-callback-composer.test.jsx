import { render, screen, fireEvent } from '@testing-library/react';
import ChatComposer from '@ex/r2-07-memo-callback-composer/ChatComposer.jsx';
import { getRenderCounts, resetRenderCounts } from '@ex/r2-07-memo-callback-composer/renderTracker.js';

const message = () => screen.getByLabelText('Message');
const type = (value) => fireEvent.change(message(), { target: { value } });
const insert = (emoji) => fireEvent.click(screen.getByRole('button', { name: `Insert ${emoji}` }));

beforeEach(() => resetRenderCounts());

describe('7 · React.memo + useCallback: emoji bar', () => {
  test('EmojiBar renders once on mount', () => {
    render(<ChatComposer />);
    expect(getRenderCounts()).toEqual({ 'emoji-bar': 1 });
  });

  test('typing and inserting both work', () => {
    render(<ChatComposer />);
    type('Ship it ');
    insert('🎉');
    expect(message()).toHaveValue('Ship it 🎉');
  });

  test('inserting appends to the latest text every time', () => {
    render(<ChatComposer />);
    insert('👍');
    type('👍 nice ');
    insert('❤️');
    insert('🎉');
    expect(message()).toHaveValue('👍 nice ❤️🎉');
  });

  test('typing re-renders EmojiBar zero times', () => {
    render(<ChatComposer />);
    resetRenderCounts();
    type('a');
    type('ab');
    type('abc');
    expect(getRenderCounts()).toEqual({});
  });

  test('inserting re-renders EmojiBar zero times', () => {
    render(<ChatComposer />);
    resetRenderCounts();
    insert('👍');
    insert('🎉');
    expect(getRenderCounts()).toEqual({});
  });
});
