# 36 · Code review: activity feed (capstone)

**Stage:** 9 · Code review · **Level:** Advanced · **Topic:** Mixed review: hooks rules, effects, mutation, keys · **File:** `ActivityFeed.jsx` · ★ Interview problem

**Builds on:** everything in this stage, plus timers (14–15).  
**New here:** a realistic review: several unrelated problems in one file, of
different severity, with nothing telling you which category to look in.

This is the closest to the real interview format: "Here's a component a
teammate wrote. Review it."

## The pull request

> **PR #633 · Live activity feed**
>
> Shows the signed-in user's recent activity, newest first, with an "Updated
> Ns ago" counter and a box to post a new activity. The layout switches to a
> narrow version on small windows. The list is memoized so the per-second
> counter doesn't re-render it.

## Your task

`ActivityFeed.jsx` is the code under review. It has **5 problems**.

1. **Review first.** Set yourself 10 minutes. Read the code without running it
   and add a `// REVIEW:` comment for each problem. Then **rank** them: which
   would you insist on before merging, and which are follow-ups?
2. **Then fix it.** Compare your comments and your ranking with the model review
   in the Full explainer.

## What the PR promises (checked by the grader)

- Signed out (`user` is `null`): shows `Sign in to see your activity.` and
  **nothing runs in the background** (no timers, no listeners). Signing in
  and out works in any order, and never leaves an extra timer running.
- Signed in: a heading `<name>'s activity`, then the events in order.
- Posting (input labelled **New activity**, button **Post**) adds the event at
  the **top** and clears the input. Two posts in the same millisecond both
  appear, with no React key warnings.
- `Updated Ns ago` goes up by one every second, and resets to 0 after posting.
- The section's `data-layout` is `narrow` below 600px wide and `wide`
  otherwise, and follows window resizes.
- Unmounting leaves no timers and no `resize` listeners behind.

## Check it

```bash
npm run check 36
```

<details><summary>Hint</summary>

Look at:
1. what comes *before* the first `useState`,
2. what the interval callback reads,
3. what each effect returns,
4. what `addEvent` does to `events`, and why the `memo` makes that matter,
5. where the new event's `id` comes from.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks)
- [Synchronizing with effects: how to handle the effect firing twice](https://react.dev/learn/synchronizing-with-effects#how-to-handle-the-effect-firing-twice-in-development)
- [Updating arrays in state](https://react.dev/learn/updating-arrays-in-state)
- [Queueing a series of state updates](https://react.dev/learn/queueing-a-series-of-state-updates)
- [Rendering lists: rules of keys](https://react.dev/learn/rendering-lists#rules-of-keys)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Model review, most severe first**

**1. Early `return` before the hooks.** *Bug (blocker).*

> `// REVIEW: Hooks must run in the same order on every render. Returning
> before them means a signed-out render calls no hooks at all, while the
> component stays mounted. Its effects never clean up, so the interval and
> resize listener keep running after sign-out, and signing in again starts a
> second interval. Move the signed-out check into a parent and render
> <Feed /> only for signed-in users (or put every hook above the return).`

React tracks hooks by call order, not by name. You might expect an error, but
when the early return skips *every* hook React has nothing to compare and stays
silent, so the bug appears as leaked work instead. (If some hooks ran before the
return, you'd get "Rendered fewer hooks than expected".) The
`react-hooks/rules-of-hooks` lint rule flags this every time. Splitting into two
components is the cleaner fix: signing out *unmounts* `Feed`, so its cleanups run.

**2. `events.unshift(...)` then `setEvents(events)`.** *Bug (blocker).*

> `// REVIEW: This mutates the current state array and passes the same array
> back. React compares by reference, so EventList (memoized) sees the same events
> prop and skips rendering: new posts don't appear. Create a new array:
> setEvents(prev => [newEvent, ...prev]).`

Without the `memo`, this bug would hide: `setDraft('')` re-renders the parent
anyway and the mutated array happens to show. Mutation bugs tend to show up
only once someone adds an optimisation, which is why they matter in review
even when "it works".

**3. The interval reads a stale `secondsAgo`.** *Bug.*

> `// REVIEW: The effect runs once ([]), so its callback always sees
> secondsAgo = 0 and sets 1 forever. Use the updater: setSecondsAgo(s => s + 1).`

Exercise 15 in one line.

**4. The resize listener is never removed.** *Bug (leak).*

> `// REVIEW: No cleanup: every mount adds a listener that outlives the
> component (twice in development with Strict Mode), each calling setState on an
> unmounted component. Return () => window.removeEventListener('resize', onResize).`

The same function reference must be passed to both calls, which is why
`onResize` is a named constant inside the effect.

**5. `id: Date.now()`.** *Bug (minor).*

> `// REVIEW: Two posts in the same millisecond (a double-click, or a script)
> get the same id, which means duplicate keys and React mixing up the rows. Use
> a counter in a ref, crypto.randomUUID(), or an id from the server.`

**Ranking.** Blockers: 1 and 2 (users see wrong behaviour). Must fix: 3 and 4
(visible bug, leak). Should fix: 5. In an interview, saying the ranking out loud
matters as much as finding the problems.

**Looks suspicious, but is fine**

- `useState(window.innerWidth < 600)`: not lazy, but it's one cheap comparison;
  a lazy initializer changes nothing measurable. (The solution uses one anyway.)
  Saying "this is fine, and here's why" is part of a good review.
- `memo(EventList)`: a sensible optimisation here, since the counter re-renders
  the feed every second.

**How to deliver a review like this**

1. One-sentence summary first: "Good structure; two blockers, two bugs, one nit."
2. Each comment: *what*, *why it matters (user impact)*, *suggested fix*.
3. Separate blocking from non-blocking ("nit:", "suggestion:").
4. Point out something done well. Reviews are a conversation with a teammate.
</details>
