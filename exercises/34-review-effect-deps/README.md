# 34 · Code review: search results

**Stage:** 9 · Code review · **Level:** Intermediate · **Topic:** Effect dependencies & refetch loops · **File:** `SearchResults.jsx` · ★ Interview problem

**Builds on:** effects and dependencies (11), data fetching and race conditions (29).  
**New here:** spotting a dependency that is a *new object on every render*,
and following the chain of renders it causes.

## The pull request

> **PR #577 · Search results with an in-stock filter and highlighting**
>
> Fetches results for the `query` prop. An "In stock only" checkbox re-runs
> the search with that option; the Highlight box marks matching names without
> searching again. `search(query, options)` is the API client, passed in by the
> parent.

## Your task

`SearchResults.jsx` is the code under review. It has **2 problems**, and one of
them would take a production API down.

1. **Review first.** Read the code without running it. Above each problem, add
   `// REVIEW: <what's wrong>. <Why it matters>. <What to do instead>.`
2. **Then fix it.** Compare your comments with the model review in the Full
   explainer.

## What the PR promises (checked by the grader)

- On mount, calls `search(query, { inStockOnly: false, limit: 20 })` **once**
  and shows the results' names as list items.
- Searches again only when `query` or "In stock only" changes, and then
  exactly once. Results arriving, or typing in Highlight, never trigger a
  search.
- Highlight wraps matching names in `<mark>`.
- If `query` changes while a search is in flight, the old search's results are
  never shown, even if they arrive last.

## Check it

```bash
npm run check 34
```

<details><summary>Hint</summary>

React compares each dependency with `Object.is`. Is `options` the same value on
two different renders? Then trace it: the effect runs → results arrive →
`setResults` → render → ... what happens next? For the second problem, compare
this effect with the one you wrote in exercise 29.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Removing effect dependencies (see "Does some reactive value change unintentionally?")](https://react.dev/learn/removing-effect-dependencies)
- [Synchronizing with effects (see "Fetching data")](https://react.dev/learn/synchronizing-with-effects#fetching-data)
- [Lifecycle of reactive effects](https://react.dev/learn/lifecycle-of-reactive-effects)
- [`useEffect` reference](https://react.dev/reference/react/useEffect)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Model review**

**1. `options` is a new object every render, so the effect runs after every render.** *Critical bug.*

> `// REVIEW: options is re-created on each render, so this dependency always
> "changes" and the effect re-runs after every render: typing in Highlight
> searches again, and every response triggers a render that triggers another
> search, an endless request loop. Create options inside the effect and depend
> on the primitives: [query, inStockOnly, search].`

The loop, step by step:

1. Render → new `options` → effect runs → request 1.
2. Response → `setResults` → render → *new* `options` → effect runs → request 2.
3. Response → `setResults` → render → ... forever, once per round trip.

With a real API that's a request every few hundred milliseconds per open tab.
It's a favourite review question because the code *looks* tidy, and the
dependency array *looks* complete.

Fixes, best first:
- Move the object into the effect and depend on `inStockOnly` (a boolean is
  compared by value).
- If the object is needed outside the effect too, `useMemo(() => ({ inStockOnly, limit: 20 }), [inStockOnly])`.
- Never: remove `options` from the array and silence the linter. That just
  creates a stale closure.

**2. No protection against out-of-order responses.** *Bug.*

> `// REVIEW: If query changes while a request is in flight, both requests
> resolve and the last to arrive wins, even if it's for the old query. Add an
> ignore flag that the cleanup sets (and abort the request if the client
> supports it).`

This is exercise 29's race condition. The cleanup runs before the next
effect, flipping the old run's `ignore`.

**Also mention**

- `search` is missing from the dependencies. Today it probably never changes, so
  nothing breaks, but the linter will flag it, and if the parent ever passes a
  different client the effect won't re-run. Add it, and ask the parent to keep
  it stable (module-level, or `useCallback`).

**Looks suspicious, but is fine**

- Highlighting is computed in render from `highlight`, with no state and no
  effect. That's correct: it's derived.
- `key={item.id}`: stable ids from the server.
</details>
