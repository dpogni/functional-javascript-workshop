# 36 · Code review: notification center (capstone)

**Stage:** 9 · Code review · **Level:** Advanced · **Topic:** Mixed: hooks order, stale interval, leaks, mutation, keys · **File:** `NotificationCenter.jsx` · ★ Interview problem

**Builds on:** everything in this stage. **Set A twin:** #36 Code review: activity feed (capstone).  
**New here:** a second realistic mixed review, with different code and different symptoms, to rank and fix under time pressure.

## The pull request

> **PR #905 · Notification center**
>
> Shows the signed-in user's notifications, newest first. Every 5 seconds the
> oldest one is dismissed automatically. An online/offline indicator follows
> the browser's network events. Each notification can expand to show details.

## Your task

`NotificationCenter.jsx` has **5 problems**. Give yourself 10 minutes for
the review, rank the problems (blocker / bug / minor), then fix them.

1. **Review first.** Read the code without running it. Above each problem,
   add `// REVIEW: <what's wrong>. <Why it matters>. <What to do instead>.`
2. **Then fix it.** The grader checks the PR's promises; compare your comments
   with the model review in the Full explainer.

## What the PR promises (checked by the grader)

- Signed out (`user` null): `Sign in to see notifications.`, and **nothing
  runs in the background** (no timers, no listeners). Signing in and out in any
  order never leaves extra timers.
- Signed in: notifications newest first (by `time`); the `initialNotifications`
  prop is never modified (it may be frozen).
- Every 5 s the **oldest** remaining notification is dismissed: after 10 s,
  two are gone.
- `data-testid="network"` reads `Online` / `Offline`, following the window's
  `online` / `offline` events; unmounting removes those listeners.
- A notification's **Details** (an expanded state inside its row) stay open
  while other notifications are dismissed.

## Check it

Press **▶ Run tests**, or `npm run check r2-36`.

<details><summary>Hint</summary>

Check: what runs before the first hook; what the interval callback reads;
what each effect returns; what `.sort` does to the array it's called on; and
where each row's `key` comes from.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks)
- [Queueing a series of state updates](https://react.dev/learn/queueing-a-series-of-state-updates)
- [Synchronizing with effects (cleanup)](https://react.dev/learn/synchronizing-with-effects#how-to-handle-the-effect-firing-twice-in-development)
- [Rendering lists: rules of keys](https://react.dev/learn/rendering-lists#rules-of-keys)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Model review, most severe first**

**1. `if (!user) return …` before the hooks.** *Blocker.*

> `// REVIEW: Hooks must run in the same order every render. Signing out
> keeps the component mounted with no hooks called, so its interval and
> listeners keep running, and signing back in starts a second interval. Render
> a separate <Notifications /> component only when signed in.`

**2. `items.sort(...)` during render.** *Bug (blocker here: it throws).*

> `// REVIEW: sort() reorders the state array in place (and the parent's
> prop on the first render). It throws on frozen data. Sort a copy:
> [...items].sort(...) or items.toSorted(...).`

**3. The interval reads `items` from the first render.** *Bug.*

> `// REVIEW: With [] dependencies the callback always filters the initial
> list, so it keeps "dismissing" the same notification. Use an updater:
> setItems((prev) => prev.filter((n) => n !== oldest(prev))).`

**4. `online`/`offline` listeners are never removed.** *Bug (leak).*

> `// REVIEW: Return a cleanup that removes both listeners.`

**5. `key={Math.random()}`.** *Bug.*

> `// REVIEW: A new key every render remounts every row, collapsing any
> expanded Details whenever anything changes. Use key={n.id}.`

**Delivering it**

"Two blockers (hooks order, render-time sort), two bugs (stale interval,
listener leak), and one that will annoy users (random keys)." Then each
comment with what, why, fix. Mention the `react-hooks` ESLint rules: they
catch #1 and flag #3's missing dependency.
</details>
