// TODO: style the interactive states with Tailwind variants (see README.md).
// The behaviour is done: `emailInvalid` and `saving` come from the parent.

export default function AccountSettings({ emailInvalid = false, saving = false }) {
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        defaultValue="ada@example"
        aria-invalid={emailInvalid}
        aria-describedby="email-error"
      />
      <p id="email-error">Enter a valid email address.</p>

      <button type="submit" disabled={saving}>
        Save changes
      </button>

      <a href="#billing" data-testid="card">
        <h3>Billing</h3>
        <p>Manage payment methods and invoices</p>
        <span data-testid="arrow" aria-hidden="true">
          →
        </span>
      </a>
    </form>
  );
}
