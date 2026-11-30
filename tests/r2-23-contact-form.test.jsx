import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ContactForm from '@ex/r2-23-contact-form/ContactForm.jsx';

const NAME = 'Name is required';
const EMAIL = 'Enter a valid email';
const MESSAGE = 'Message must be at least 20 characters';
const field = (label) => screen.getByLabelText(label);
const alerts = () => screen.queryAllByRole('alert').map((a) => a.textContent.trim());
const LONG = 'I would like to know more about your pricing.';

function setup() {
  const user = userEvent.setup();
  const onSubmit = vi.fn();
  render(<ContactForm onSubmit={onSubmit} />);
  return { user, onSubmit };
}

describe('23 · Form validation: contact form', () => {
  test('no errors initially, or while typing in an untouched field', async () => {
    const { user } = setup();
    expect(alerts()).toEqual([]);
    await user.type(field('Email'), 'ada');
    expect(alerts()).toEqual([]);
  });

  test('errors appear on blur and mark the field invalid', async () => {
    const { user } = setup();
    await user.click(field('Name'));
    await user.tab();
    expect(alerts()).toEqual([NAME]);
    expect(field('Name')).toHaveAttribute('aria-invalid', 'true');
    await user.type(field('Email'), 'ada@example');
    await user.tab();
    expect(alerts()).toEqual([NAME, EMAIL]);
  });

  test('an error disappears as soon as the value is valid', async () => {
    const { user } = setup();
    await user.type(field('Message'), 'Too short');
    await user.tab();
    expect(alerts()).toEqual([MESSAGE]);
    await user.type(field('Message'), ' but now it is long enough');
    expect(alerts()).toEqual([]);
    expect(field('Message')).toHaveAttribute('aria-invalid', 'false');
  });

  test('the message counter shows the trimmed length', async () => {
    const { user } = setup();
    await user.type(field('Message'), '  hello  ');
    expect(screen.getByTestId('message-count')).toHaveTextContent('5 / 20');
  });

  test('an invalid submit shows every error and sends nothing', async () => {
    const { user, onSubmit } = setup();
    await user.click(screen.getByRole('button', { name: 'Send' }));
    expect(alerts()).toEqual([NAME, EMAIL, MESSAGE]);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test('a valid submit sends trimmed values, clears the form and thanks the user', async () => {
    const { user, onSubmit } = setup();
    await user.type(field('Name'), '  Ada  ');
    await user.type(field('Email'), ' ada@example.com ');
    await user.type(field('Message'), `  ${LONG}  `);
    await user.click(screen.getByRole('button', { name: 'Send' }));
    expect(onSubmit).toHaveBeenCalledWith({ name: 'Ada', email: 'ada@example.com', message: LONG });
    expect(field('Name')).toHaveValue('');
    expect(alerts()).toEqual([]);
    expect(screen.getByText("Thanks! We'll be in touch.")).toBeInTheDocument();
  });
});
