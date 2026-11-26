import { useState } from 'react';

// PR #601 · "Editable contact list with a filter" (reviewed and fixed)

// Defined once, at module level: React sees the same component type on every
// render, so each row keeps its state.
function ContactRow({ contact, onSave, onRemove }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(contact.name);

  if (editing) {
    return (
      <li>
        <label>
          Name for {contact.name} <input value={draft} onChange={(e) => setDraft(e.target.value)} />
        </label>{' '}
        <button
          onClick={() => {
            onSave(contact.id, draft);
            setEditing(false);
          }}
        >
          Save
        </button>
      </li>
    );
  }

  return (
    <li>
      <span>{contact.name}</span>{' '}
      <button aria-label={`Edit ${contact.name}`} onClick={() => setEditing(true)}>
        Edit
      </button>{' '}
      <button aria-label={`Remove ${contact.name}`} onClick={() => onRemove(contact.id)}>
        Remove
      </button>
    </li>
  );
}

export default function ContactList({ initialContacts }) {
  const [contacts, setContacts] = useState(initialContacts);
  const [filter, setFilter] = useState('');

  const save = (id, name) => setContacts((prev) => prev.map((c) => (c.id === id ? { ...c, name } : c)));
  const remove = (id) => setContacts((prev) => prev.filter((c) => c.id !== id));

  const q = filter.trim().toLowerCase();
  const visible = contacts.filter((c) => c.name.toLowerCase().includes(q));

  return (
    <section>
      <h1>Contacts</h1>
      <label>
        Filter <input value={filter} onChange={(e) => setFilter(e.target.value)} />
      </label>
      <ul>
        {visible.map((contact) => (
          <ContactRow key={contact.id} contact={contact} onSave={save} onRemove={remove} />
        ))}
      </ul>
    </section>
  );
}
