# 23 · Async recursion: crawl a tree API, fetch every page

**Stage:** 6 · Real-world recursion · **Level:** Advanced · **Topic:** Recursion with promises, parallel children, cursor pagination · **File:** `crawl.js`

**Builds on:** tree recursion (10–12).  
**New here:** recursion where each step **waits on the network**. An
`async` function can call itself: `await crawl(child)` works like any other
call, but you choose whether children load **one after another** or **all at
once**. Two real tasks:

1. **Crawl a tree** you can only see one level at a time, like a folder API
   (`GET /folders/:id/children`), a comment thread, or an org chart.
2. **Fetch every page** of a paginated API that returns a `next` cursor.

## Your task

In `crawl.js`:

- `crawl(rootId, fetchChildren)`: `fetchChildren(id)` returns a promise of
  the child ids. Resolve to **every id** in the tree, in **depth-first
  pre-order** (a node, then each child's whole subtree, left to right).
  - fetch each node's children **once**
  - load **siblings in parallel** (`Promise.all`), not one by one: a
    folder with 10 subfolders shouldn't take 10 round trips
  - if any fetch fails, the returned promise rejects with that error
- `fetchAllPages(fetchPage)`: `fetchPage(cursor)` returns a promise of
  `{ items, next }`. Start with `fetchPage(null)`; keep going with `next`
  until it's `null`. Resolve to all the items, in order. (Pages are
  inherently sequential: each needs the previous cursor.)

## Check it

Press **▶ Run tests**, or `npm run check rec-23`.

<details><summary>Hint</summary>

```js
export async function crawl(id, fetchChildren) {
  const children = await fetchChildren(id);
  const subtrees = await Promise.all(children.map((child) => crawl(child, fetchChildren)));
  return [id, ...subtrees.flat()];
}
```

`Promise.all` starts every child's crawl right away, and keeps the results in
the order of the input array (not the order they finish), so pre-order is
preserved. A `for...of` loop with `await` inside would be correct too, but
sequential.

`fetchAllPages`: get one page, then
`page.next === null ? page.items : [...page.items, ...await fetchAllPages(…, page.next)]`.
Give it a `cursor = null` parameter.
</details>

<details><summary>Topics to read</summary>

- [`async function`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)
- [`Promise.all`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all)
- [Cursor-based pagination](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Link) (the `Link: rel="next"` header is one form of it)
</details>

<details><summary>Full explainer (spoilers)</summary>

```js
export async function crawl(id, fetchChildren) {
  const children = await fetchChildren(id);
  const subtrees = await Promise.all(children.map((child) => crawl(child, fetchChildren)));
  return [id, ...subtrees.flat()];
}

export async function fetchAllPages(fetchPage, cursor = null) {
  const page = await fetchPage(cursor);
  if (page.next === null) return page.items;
  return [...page.items, ...(await fetchAllPages(fetchPage, page.next))];
}
```

**Same recursion, different timing.** `crawl` has the shape of every tree
function in this track; the only change is `await`. With `Promise.all`, all
siblings' requests are in flight at once, so the total time is roughly
*depth × latency* instead of *nodes × latency*. For a 3-level tree with
100 nodes and 50 ms per request: 150 ms instead of 5 s.

**Order without sequencing.** `Promise.all` resolves to results in the
*input* order, whatever order they finish in, so pre-order comes out right
without forcing requests to wait for each other.

**Errors.** `Promise.all` rejects as soon as any promise rejects, and
`await` rethrows inside the parent's `async` function, so the error bubbles
up through every level to the caller, exactly like a `throw` in synchronous
recursion. (Use `Promise.allSettled` to collect partial results instead.)

**Async recursion doesn't grow the stack.** Each `await` returns control to
the event loop, so a 100,000-page API won't overflow the call stack, though
`fetchAllPages` does keep 100,000 pending promises (and copies arrays) until
the last page arrives. A `while` loop with an accumulator is the leaner
production version.

**Follow-ups:**

- *Limit concurrency* (a huge tree would fire thousands of requests at
  once): a small queue that runs at most N `fetchChildren` calls at a time.
- *Graphs, not trees* (a node reachable from two parents, or a cycle):
  keep a `Set` of visited ids, as in exercise 7.
- *Cancellation:* pass an `AbortSignal` down so leaving the page stops the
  crawl.
</details>
