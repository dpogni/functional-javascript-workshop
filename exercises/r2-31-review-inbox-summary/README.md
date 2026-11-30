# 31 · Code review: inbox summary

**Stage:** 9 · Code review · **Level:** Beginner · **Topic:** Props copied into state, effects for derived values · **File:** `InboxSummary.jsx` · ★ Interview problem

**Builds on:** derived values (2), effects (11). **Set A twin:** #31 Code review: order summary.  
**New here:** spotting effect chains that only compute values: each link adds a render and a moment of wrong UI.

## The pull request

> **PR #834 · Inbox summary**
>
> Lists the messages the parent passes in (hiding archived ones unless
> `showArchived`) with an unread count. The parent updates `messages` live as
> mail arrives.

## Your task

`InboxSummary.jsx` has **2 problems** (one appears in several places).

1. **Review first.** Read the code without running it. Above each problem,
   add `// REVIEW: <what's wrong>. <Why it matters>. <What to do instead>.`
2. **Then fix it.** The grader checks the PR's promises; compare your comments
   with the model review in the Full explainer.

## What the PR promises (checked by the grader)

- The list and `data-testid="unread"` (`3 unread`) always match the
  **current** `messages` and `showArchived` props.
- Correct in **one commit**: no frame with `0 unread` or an empty list first
  (counted with React's `<Profiler>`), on mount and on every prop change.

## Check it

Press **▶ Run tests**, or `npm run check r2-31`.

<details><summary>Hint</summary>

For every `useState`: could it be calculated from props? For every effect:
does it only call a setter with a computed value?
</details>

<details><summary>Topics to read (official React docs)</summary>

- [You might not need an effect](https://react.dev/learn/you-might-not-need-an-effect)
- [Choosing the state structure: don't mirror props in state](https://react.dev/learn/choosing-the-state-structure#don-t-mirror-props-in-state)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Model review**

**1. `useState(messages)`.** *Bug.*

> `// REVIEW: Copies the prop once; new mail never shows up. Use messages
> directly.`

**2. `visible` and `unread` as state set by a chain of effects.** *Bug + performance.*

> `// REVIEW: Both are derived. The chain renders three times on mount
> (empty, then the list, then the count), so the UI briefly shows "0 unread".
> Compute them in render: const visible = messages.filter(...);
> const unread = visible.filter((m) => !m.read).length;`

**Effect chains are a smell**

Effect A sets state that triggers effect B, which sets state that triggers
effect C. Each step is a render the user may see. If each effect only
derives data, the whole chain collapses into a few `const`s.
</details>
