# 28 · Order history: filter, sort, paginate

**Stage:** 8 · Interview classics · **Level:** Intermediate · **Topic:** Derived data pipeline with a select filter · **File:** `OrderTable.jsx` · ★ Interview problem

**Builds on:** `useMemo` (6), immutable arrays (3). **Set A twin:** #28 Data table: sort, filter, paginate.  
**New here:** the filter → sort → paginate pipeline with **two** filters (a status dropdown and a text search) and dates as a sort key.

An admin "Orders" page: find an order by customer or status, sort by date or
amount, page through results.

## Your task

`export default function OrderTable({ orders, pageSize = 4 })`, orders being
`{ id, date: 'YYYY-MM-DD', customer, status: 'paid' | 'pending' | 'refunded', total }`.
`orders` must never be modified (it may be frozen).

- A `<table>` (with `<thead>`/`<tbody>`) with columns **Date**, **Customer**,
  **Status**, **Total**; totals shown as `$12.50`.
- A `<select>` labelled **Status** (`All`, `Paid`, `Pending`, `Refunded`; values
  `all`, `paid`, `pending`, `refunded`) and a search input labelled
  **Search customers** (case-insensitive, matches part of the name). Both
  filters apply together.
- **Date** and **Total** headers contain sort buttons (name starting with the
  label). First click sorts ascending, next click descending, and so on; the
  `<th>` has `aria-sort` (`ascending`/`descending`/`none`). Default order: as given.
- Pagination: **Previous** / **Next** (disabled at the ends) and
  `data-testid="page-info"` showing `Page 1 of 3`.
- Changing a filter or the sort goes back to page 1.
- No matches: one row reading `No orders match`, and `Page 1 of 1`.

## Check it

Press **▶ Run tests**, or `npm run check r2-28`.

<details><summary>Hint</summary>

State: `status`, `query`, `sort` (`{ key, direction }` or `null`), `page`.
Derive in order: filter → sort a copy → `slice`. Dates in `YYYY-MM-DD` sort
correctly as strings.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Choosing the state structure](https://react.dev/learn/choosing-the-state-structure)
- [You might not need an effect](https://react.dev/learn/you-might-not-need-an-effect)
- [`<select>` reference](https://react.dev/reference/react-dom/components/select)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Two filters, one pipeline**

`orders.filter((o) => (status === 'all' || o.status === status) && o.customer.toLowerCase().includes(q))`.
Combine the conditions in one pass: each filter is just a predicate.

**Resetting the page in the handlers**

Both filter handlers and the sort handler call `setPage(1)`. The render
after a change is then already correct, with no effect and no flash of an
out-of-range page (Set A's lesson).

**Sorting copies**

`[...filtered].sort(...)`. With a frozen `orders` prop, sorting in place
throws, which is how the tests catch it.

**Money**

`Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })` or
`` `$${total.toFixed(2)}` ``. In real apps, store cents as integers to
avoid floating-point sums.
</details>
