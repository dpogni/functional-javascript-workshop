# 24 · Checkout wizard with useReducer

**Stage:** 7 · Reducers & forms · **Level:** Advanced · **Topic:** Multi-step state machine with validation · **File:** `CheckoutWizard.jsx` · ★ Interview problem

**Builds on:** reducers (22), validation (23). **Set A twin:** #24 Multi-step signup form with useReducer.  
**New here:** the wizard pattern on a checkout: field formats (card number, expiry), a masked review step, and an **Edit** jump back to a specific step.

Shipping → Payment → Review. Each step is validated before **Continue**, and
nothing typed is ever lost.

## Your task

`CheckoutWizard.jsx` exports:

**`initialState`** = `{ step: 1, values: { name: '', address: '', cardNumber: '', expiry: '' }, placed: false }`

**`checkoutReducer(state, action)`**:
| action | effect |
| --- | --- |
| `{ type: 'CHANGE', field, value }` | set `values[field]` |
| `{ type: 'NEXT' }` | next step, only if the current step is valid and `step < 3` |
| `{ type: 'BACK' }` | previous step if `step > 1` |
| `{ type: 'GO_TO', step }` | jump to an **earlier** step (Review's Edit links); later steps are refused |
| `{ type: 'PLACE' }` | `placed: true`, only on step 3 with everything valid |
| anything else | the same state |

**Rules**: step 1, `name` and `address` not empty (trimmed). Step 2,
`cardNumber` is exactly 16 digits (spaces allowed, e.g. `4242 4242 4242 4242`),
and `expiry` is `MM/YY` with month 01–12.

**UI** (`default function CheckoutWizard({ onPlace })`, on `useReducer`)
- `Step N of 3`, and an `<h2>`: **Shipping**, **Payment**, **Review**
- Step 1: inputs labelled **Name**, **Address**. Step 2: **Card number**,
  **Expiry (MM/YY)**
- **Continue** (steps 1–2, `disabled` until valid), **Back** (steps 2–3)
- Review: the name and address, the card as `•••• 4242` (never the full
  number), and **Edit shipping** / **Edit payment** buttons that jump back
- **Place order** calls `onPlace(values)` once and shows `Order placed!`

## Check it

Press **▶ Run tests**, or `npm run check r2-24`.

<details><summary>Hint</summary>

One `validateStep(step, values)` used by the reducer (guards) and the UI
(disabled state). Card: `/^\d{16}$/.test(value.replace(/\s/g, ''))`. Expiry:
`/^(0[1-9]|1[0-2])\/\d{2}$/`.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Extracting state logic into a reducer](https://react.dev/learn/extracting-state-logic-into-a-reducer)
- [`useReducer` reference](https://react.dev/reference/react/useReducer)
- [Choosing the state structure](https://react.dev/learn/choosing-the-state-structure)
</details>

<details><summary>Full explainer (spoilers)</summary>

**`GO_TO` keeps the machine honest**

Allowing a jump only backwards (`action.step < state.step`) means Review's
"Edit" links can never skip validation forwards. Going back and forward
again re-validates each step through `NEXT`.

**Never render secrets back**

The review shows `•••• ` plus the last four digits, computed from the stored
value. The full number stays in state only. (A real checkout wouldn't hold
card numbers in your React state at all: payment providers render their own
iframe fields.)

**Same validator, two consumers**

The reducer enforces the rules; the disabled **Continue** button only
reflects them. Sharing `validateStep` guarantees they agree.
</details>
