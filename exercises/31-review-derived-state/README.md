# 31 · Code review: order summary

**Stage:** 9 · Code review · **Level:** Beginner · **Topic:** Derived state & syncing with effects · **File:** `CartSummary.jsx` · ★ Interview problem

**Builds on:** derived values (02), effects (11).  
**New here:** recognising state that shouldn't exist: values copied from props,
or calculated in an effect, when they could be calculated during render.

## The pull request

> **PR #519 · Order summary with coupon support**
>
> Shows the cart lines, the subtotal, an optional percentage coupon, and the
> total. The parent passes the cart `items` and the `coupon` as props and updates
> them as the user shops.

## Your task

`CartSummary.jsx` is the code under review. It has **2 problems** (one of them
appears in more than one place).

1. **Review first.** Read the code without running it. Above each problem, add
   `// REVIEW: <what's wrong>. <Why it matters>. <What to do instead>.`
2. **Then fix it.** Compare your comments with the model review in the Full
   explainer.

## What the PR promises (checked by the grader)

- Lines show as `Coffee beans × 2`; `subtotal`, `discount` (only with a coupon)
  and `total` are shown as `$29.00`.
- The summary always reflects the **current** `items` and `coupon` props.
- It renders the right numbers immediately, in **one commit**: no frame where
  the total reads `$0.00` before correcting itself. (The grader counts commits
  with React's `<Profiler>`.)

## Check it

```bash
npm run check 31
```

<details><summary>Hint</summary>

For every `useState` in the component, ask: *could I calculate this from props
or other state instead?* If yes, it shouldn't be state. Then look at what the
effects do: an effect that only calls `setSomething(...)` with a value computed
from props or state is a warning sign.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [You might not need an effect](https://react.dev/learn/you-might-not-need-an-effect)
- [Choosing the state structure: don't mirror props in state](https://react.dev/learn/choosing-the-state-structure#don-t-mirror-props-in-state)
- [Choosing the state structure: avoid redundant state](https://react.dev/learn/choosing-the-state-structure#avoid-redundant-state)
- [`Profiler` reference](https://react.dev/reference/react/Profiler)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Model review**

**1. `useState(items)` copies a prop into state.** *Bug.*

> `// REVIEW: items is only read on the first render; useState ignores its
> argument after that. When the parent adds or removes something, this summary
> keeps showing the old cart. Use the items prop directly; nothing here edits
> the lines, so there's no reason for a copy.`

The initial value of `useState` is just that: initial. Mirroring a prop into
state is only correct when you *deliberately* want to ignore later updates,
as in a form's "initial value" (and then name it `initialItems`). If you need to
reset local state when a prop changes, give the component a `key` instead.

**2. `subtotal`, `discount` and `total` are state synced by effects.** *Bug + performance.*

> `// REVIEW: These can all be calculated from items and coupon during render.
> As state set from effects, the first render shows $0.00, then each effect
> triggers another render (three commits on mount). Replace them with plain
> constants: const subtotal = items.reduce(...).`

What happens with the effect version on mount:
1. Render with `subtotal = 0`, `total = 0`. Commit. (The user can see `$0.00`.)
2. Effect 1 sets the subtotal: render and commit again, total still `$0.00`.
3. Effect 2 sets the discount and total: render and commit a third time.

Calculated in the render body, all three are right in the first commit, and they
can never disagree with the props. If the calculation were expensive, you'd wrap
it in `useMemo`. Still no state and no effect.

**The rule of thumb**

State is for things that *change on their own* (user input, server responses).
Anything you can compute from props and existing state is a plain variable. An
effect whose only job is to call a state setter with a computed value is
almost always this mistake. React's docs call this "You might not need an
effect", and interviewers bring it up often.

**Looks suspicious, but is fine**

- `money` at module level: a pure helper with no state, defined once.
- Conditional `{coupon && ...}`: `coupon` is `null` or an object, so it never
  renders a stray `0`. Writing `{items.length && ...}` would.
</details>
