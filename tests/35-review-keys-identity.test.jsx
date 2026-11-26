import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ContactList from '@ex/35-review-keys-identity/ContactList.jsx';

const CONTACTS = () => [
  { id: 'a', name: 'Ada' },
  { id: 'g', name: 'Grace' },
  { id: 'l', name: 'Linus' },
];

const editButton = (name) => screen.getByRole('button', { name: `Edit ${name}` });
const removeButton = (name) => screen.getByRole('button', { name: `Remove ${name}` });
const editor = (name) => screen.queryByLabelText(`Name for ${name}`);
const filter = (value) => fireEvent.change(screen.getByLabelText('Filter'), { target: { value } });

function setup() {
  const user = userEvent.setup();
  render(<ContactList initialContacts={CONTACTS()} />);
  return { user };
}

describe('35 · Code review: contact list', () => {
  test('lists the contacts with Edit and Remove buttons', () => {
    setup();
    for (const name of ['Ada', 'Grace', 'Linus']) {
      expect(editButton(name)).toBeInTheDocument();
      expect(removeButton(name)).toBeInTheDocument();
    }
  });

  test('Edit opens an editor; Save renames the contact', async () => {
    const { user } = setup();
    await user.click(editButton('Grace'));
    await user.clear(editor('Grace'));
    await user.type(editor('Grace'), 'Grace Hopper');
    await user.click(screen.getByRole('button', { name: 'Save' }));
    expect(screen.getByText('Grace Hopper')).toBeInTheDocument();
    expect(editor('Grace')).not.toBeInTheDocument();
  });

  test('typing in an editor keeps focus', async () => {
    const { user } = setup();
    await user.click(editButton('Ada'));
    await user.type(editor('Ada'), ' Lovelace');
    expect(editor('Ada')).toHaveValue('Ada Lovelace');
    expect(editor('Ada')).toHaveFocus();
  });

  test('typing in Filter keeps an open editor open, with its draft', async () => {
    const { user } = setup();
    await user.click(editButton('Grace'));
    await user.type(editor('Grace'), ' H');
    filter('r');
    expect(editor('Grace')).toHaveValue('Grace H');
  });

  test('removing a contact leaves the other rows as they were', async () => {
    const { user } = setup();
    await user.click(editButton('Grace'));
    await user.type(editor('Grace'), ' H');
    await user.click(removeButton('Ada'));
    expect(screen.queryByText('Ada')).not.toBeInTheDocument();
    expect(editor('Grace')).toHaveValue('Grace H');
    expect(editButton('Linus')).toBeInTheDocument();
    expect(editor('Linus')).not.toBeInTheDocument();
  });

  test('filtering keeps each row\'s state with its own contact', async () => {
    const { user } = setup();
    await user.click(editButton('Linus'));
    filter('li');
    expect(editor('Linus')).toBeInTheDocument();
    filter('');
    expect(editor('Linus')).toBeInTheDocument();
    expect(editor('Ada')).not.toBeInTheDocument();
    expect(editButton('Ada')).toBeInTheDocument();
  });
});
