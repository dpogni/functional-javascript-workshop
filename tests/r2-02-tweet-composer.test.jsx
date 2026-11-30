import { render, screen, fireEvent } from '@testing-library/react';
import Composer from '@ex/r2-02-tweet-composer/Composer.jsx';

const message = () => screen.getByLabelText('Message');
const remaining = () => screen.getByTestId('remaining');
const post = () => screen.getByRole('button', { name: 'Post' });
const type = (value) => fireEvent.change(message(), { target: { value } });

describe('2 · Controlled input: post composer', () => {
  test('starts empty with the full limit left', () => {
    render(<Composer />);
    expect(message()).toHaveValue('');
    expect(remaining()).toHaveTextContent('280 characters left');
    expect(remaining()).toHaveAttribute('data-over', 'false');
  });

  test('counts down as you type', () => {
    render(<Composer limit={10} />);
    type('hello');
    expect(message()).toHaveValue('hello');
    expect(remaining()).toHaveTextContent('5 characters left');
  });

  test('goes negative and flags data-over past the limit', () => {
    render(<Composer limit={5} />);
    type('too long!');
    expect(remaining()).toHaveTextContent('-4 characters left');
    expect(remaining()).toHaveAttribute('data-over', 'true');
    expect(post()).toBeDisabled();
  });

  test('Post is disabled for empty or whitespace-only messages', () => {
    render(<Composer />);
    expect(post()).toBeDisabled();
    type('   ');
    expect(post()).toBeDisabled();
    type(' hi ');
    expect(post()).toBeEnabled();
  });

  test('Post sends the trimmed message and clears the box', () => {
    const onPost = vi.fn();
    render(<Composer onPost={onPost} />);
    type('  shipping today  ');
    fireEvent.click(post());
    expect(onPost).toHaveBeenCalledWith('shipping today');
    expect(message()).toHaveValue('');
    expect(remaining()).toHaveTextContent('280 characters left');
  });

  test('follows a new limit prop', () => {
    const { rerender } = render(<Composer limit={10} />);
    type('abc');
    rerender(<Composer limit={2} />);
    expect(remaining()).toHaveTextContent('-1 characters left');
    expect(remaining()).toHaveAttribute('data-over', 'true');
  });
});
