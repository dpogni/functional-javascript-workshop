# 29 · Data fetching with refresh: product details

**Stage:** 8 · Interview classics · **Level:** Advanced · **Topic:** Loading, errors, races, and stale-while-revalidate · **File:** `ProductDetails.jsx` · ★ Interview problem

**Builds on:** effects (11), timers (14). **Set A twin:** #29 Data fetching: loading, errors and race conditions.  
**New here:** a **Refresh** that refetches while still showing the current data ("stale-while-revalidate"), on top of the race-condition handling.

A product page loads its data when the product id changes, and has a
**Refresh** button for the latest stock level. Refreshing shouldn't blank the
page.

## Your task

`export default function ProductDetails({ productId, fetchProduct })`
(`fetchProduct(id, { signal })` resolves to `{ name, price, stock }` or rejects)

- **Loading** (first load, or a new `productId`): `role="status"` with
  `Loading…`; nothing from the previous product shown.
- **Loaded**: the name in an `<h2>`, `In stock: <n>` and a **Refresh** button.
- **Refresh** fetches the same product again **while still showing the
  current details**, with `role="status"` reading `Updating…`; when it
  resolves, show the new data. A failed refresh keeps the old data and shows a
  `role="alert"`: `Couldn't refresh: <message>`.
- **First-load error**: `role="alert"` with `Could not load product: <message>`
  and a **Retry** button.
- **Races**: a response for an outdated request (an earlier `productId`, or a
  refresh superseded by a newer one) is never shown. Requests are aborted when
  superseded and on unmount.

## Check it

Press **▶ Run tests**, or `npm run check r2-29`.

<details><summary>Hint</summary>

Keep `{ data, status: 'loading' | 'ready' | 'refreshing' | 'error', error }` in
state, plus a `refreshCount` that Refresh bumps. One effect on
`[productId, fetchProduct, refreshCount]` with an `ignore` flag and an
`AbortController`. Set `'loading'` (and clear data) when `productId` changed,
`'refreshing'` (keeping data) otherwise. A ref holding the last loaded id
tells the two apart.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Synchronizing with effects (fetching data)](https://react.dev/learn/synchronizing-with-effects#fetching-data)
- [You might not need an effect (fetching data)](https://react.dev/learn/you-might-not-need-an-effect#fetching-data)
- [Lifecycle of reactive effects](https://react.dev/learn/lifecycle-of-reactive-effects)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Stale-while-revalidate**

Blanking the page on every refresh makes the UI jump and loses the user's
place. Keeping the old data visible with a small "Updating…" indicator is
what SWR and TanStack Query do by default (`isFetching` vs `isLoading`). The
distinction is: "do we have *any* data for this id yet?"

**One effect, two modes**

The same effect handles both: it only decides whether to clear the data. A
ref remembering which id the current data belongs to answers "new product
or refresh?" without extra state.

**Races still apply to refreshes**

Clicking Refresh twice quickly starts two requests; the cleanup of the first
run sets its `ignore` flag (and aborts it), so only the latest response is
applied. Same mechanism as Set A, no special case needed.

**Errors that don't destroy data**

A failed refresh shouldn't replace good data with an error page. Keep `data`,
add an alert. Only a failed *first* load shows the full error state with Retry.
</details>
