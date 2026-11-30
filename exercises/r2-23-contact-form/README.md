# 23 · Form validation: contact form

**Stage:** 7 · Reducers & forms · **Level:** Intermediate · **Topic:** Validation rules, touched fields, submit · **File:** `ContactForm.jsx`

**Builds on:** controlled inputs (2), form submit (3). **Set A twin:** #23 Form validation: login form.  
**New here:** three fields with different rules (one a textarea with a live counter), and showing errors only once a field has been visited or the form submitted.

A "Contact us" form: name, email and a message with a minimum length.

## Your task

`export default function ContactForm({ onSubmit })`

Fields: **Name** (input), **Email** (input), **Message** (textarea), and a
**Send** submit button (always enabled).

| Field | Rule | Error text |
| --- | --- | --- |
| Name | not empty after trimming | `Name is required` |
| Email | looks like `a@b.c` (no spaces) | `Enter a valid email` |
| Message | at least **20** characters after trimming | `Message must be at least 20 characters` |

- Errors appear after a field loses focus, and on submit (all of them).
  Nothing shows while typing in an untouched field.
- A visible error is an element with `role="alert"`; its input has
  `aria-invalid="true"`.
- Under the message, `data-testid="message-count"` shows `<n> / 20` live
  (trimmed length).
- A valid submit calls `onSubmit({ name, email, message })` with **trimmed**
  values, clears the form and shows `Thanks! We'll be in touch.`; the page
  must not reload.

## Check it

Press **▶ Run tests**, or `npm run check r2-23`.

<details><summary>Hint</summary>

Same structure as Set A: `values` and `touched` in state, `errors` derived
with a `validate(values)` function each render, show `touched[f] && errors[f]`.
On successful submit, reset both and set a `sent` flag.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Reacting to input with state](https://react.dev/learn/reacting-to-input-with-state)
- [`<form>` reference](https://react.dev/reference/react-dom/components/form)
- [Choosing the state structure](https://react.dev/learn/choosing-the-state-structure)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Derived errors, stored "touched"**

Whether a value is valid is a function of the value; whether to *show* that
is about the user's journey, which is state. Keeping them separate is the
whole trick, as in Set A.

**Trimming: validate and submit the same thing**

The rules use trimmed values, so submit trimmed values too. Otherwise a
message that's 20 characters only because of trailing spaces would pass
validation and arrive too short.

**After a successful submit**

Reset `values` *and* `touched`, or the empty fields would immediately show
"required" errors. A short confirmation (with `role="status"` in real apps)
tells the user it worked.
</details>
