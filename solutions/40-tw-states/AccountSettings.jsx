// Interactive states with Tailwind variants (reference solution).
// The error message is always rendered; CSS shows it only when the input is invalid.

export default function AccountSettings({ emailInvalid = false, saving = false }) {
  return (
    <form onSubmit={(e) => e.preventDefault()} className="max-w-md space-y-4">
      <label htmlFor="email" className="block text-sm font-medium text-slate-700">
        Email
      </label>
      <input
        id="email"
        type="email"
        defaultValue="ada@example"
        aria-invalid={emailInvalid}
        aria-describedby="email-error"
        className="peer block w-full rounded-md border border-slate-300 px-3 py-2 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none aria-invalid:border-red-500"
      />
      <p id="email-error" className="hidden text-sm text-red-600 peer-aria-invalid:block">
        Enter a valid email address.
      </p>

      <button
        type="submit"
        disabled={saving}
        className="rounded-md bg-indigo-600 px-4 py-2 font-medium text-white enabled:hover:bg-indigo-700 enabled:active:bg-indigo-800 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
      >
        Save changes
      </button>

      <a href="#billing" data-testid="card" className="group block rounded-lg border border-slate-200 p-4">
        <h3 className="font-semibold group-hover:underline">Billing</h3>
        <p>Manage payment methods and invoices</p>
        <span
          data-testid="arrow"
          aria-hidden="true"
          className="inline-block transition-transform group-hover:translate-x-1"
        >
          →
        </span>
      </a>
    </form>
  );
}
