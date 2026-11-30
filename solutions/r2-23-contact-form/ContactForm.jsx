import { useState } from 'react';

const EMPTY = { name: '', email: '', message: '' };
const NONE_TOUCHED = { name: false, email: false, message: false };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Name is required';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Enter a valid email';
  if (values.message.trim().length < 20) errors.message = 'Message must be at least 20 characters';
  return errors;
}

export default function ContactForm({ onSubmit }) {
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState(NONE_TOUCHED);
  const [sent, setSent] = useState(false);
  const errors = validate(values);

  const change = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  const blur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }));

  const submit = (e) => {
    e.preventDefault();
    if (Object.keys(errors).length > 0) {
      setTouched({ name: true, email: true, message: true });
      return;
    }
    onSubmit?.({ name: values.name.trim(), email: values.email.trim(), message: values.message.trim() });
    setValues(EMPTY);
    setTouched(NONE_TOUCHED);
    setSent(true);
  };

  const errorFor = (field) =>
    touched[field] && errors[field] ? <span role="alert">{errors[field]}</span> : null;
  const invalid = (field) => (touched[field] && errors[field] ? 'true' : 'false');

  return (
    <form onSubmit={submit} noValidate>
      <p>
        <label htmlFor="name">Name</label>{' '}
        <input id="name" name="name" value={values.name} onChange={change} onBlur={blur} aria-invalid={invalid('name')} />
        {errorFor('name')}
      </p>
      <p>
        <label htmlFor="email">Email</label>{' '}
        <input id="email" name="email" value={values.email} onChange={change} onBlur={blur} aria-invalid={invalid('email')} />
        {errorFor('email')}
      </p>
      <p>
        <label htmlFor="message">Message</label>
        <br />
        <textarea id="message" name="message" value={values.message} onChange={change} onBlur={blur} aria-invalid={invalid('message')} />
        <span data-testid="message-count">{values.message.trim().length} / 20</span>
        {errorFor('message')}
      </p>
      <button type="submit">Send</button>
      {sent && <p>Thanks! We'll be in touch.</p>}
    </form>
  );
}
