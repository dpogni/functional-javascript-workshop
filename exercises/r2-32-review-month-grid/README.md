# 32 · Code review: week planner grid

**Stage:** 9 · Code review · **Level:** Intermediate · **Topic:** `memo` defeated by derived arrays and inline props · **File:** `MonthGrid.jsx` · ★ Interview problem

**Builds on:** `memo` (7, 13). **Set A twin:** #32 Code review: product grid.  
**New here:** a sneakier unstable prop: an array **filtered per cell during render**, which is new every time even when its contents aren't.

## The pull request

> **PR #851 · Week planner: memoize day cells**
>
> Each day cell shows its date and events and can be selected (several days
> at once). Cells are wrapped in `memo` so selecting a day or typing a note
> doesn't re-render the whole week.

## Your task

`MonthGrid.jsx` has **4 problems**: `memo` is there but does nothing, and
one fix will introduce a bug if you're not careful.

1. **Review first.** Read the code without running it. Above each problem,
   add `// REVIEW: <what's wrong>. <Why it matters>. <What to do instead>.`
2. **Then fix it.** The grader checks the PR's promises; compare your comments
   with the model review in the Full explainer.

Keep `trackRender(day)` in `DayCell`: the grader counts cell renders.

## What the PR promises (checked by the grader)

- Each cell shows its date formatted for `locale` (in UTC), its events, and
  `aria-pressed` when selected. Clicking toggles selection; several days can be
  selected, including by quick clicks React batches together.
- Typing in the **Note** box re-renders **zero** cells.
- Selecting a day re-renders **only that cell**.
- A new `locale` re-formats every date.

## Check it

Press **▶ Run tests**, or `npm run check r2-32`.

<details><summary>Hint</summary>

Check each of the six props passed to `DayCell`. `events.filter(...)` in JSX
creates a new array per cell per render: group the events once with
`useMemo` (an object of day → events), and give days without events a
shared empty array.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [`memo`: minimizing props changes](https://react.dev/reference/react/memo#minimizing-props-changes)
- [`useMemo` reference](https://react.dev/reference/react/useMemo)
- [`useCallback` reference](https://react.dev/reference/react/useCallback)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Model review**

**1. `events={events.filter((e) => e.day === day)}`.** *Performance.*

> `// REVIEW: filter returns a new array each render, even when the cell's
> events haven't changed, so memo always re-renders. Group once with
> useMemo(() => groupByDay(events), [events]) and pass byDay[day] ?? NO_EVENTS.`

The shared `NO_EVENTS = []` constant matters: `?? []` would create a new
empty array per render and break `memo` for every day without events.

**2. `style={{ … }}`.** *Performance.* A module-level constant.

**3. `formatDate={(d) => fmt.format(…)}` and the formatter built every render.** *Performance.*

> `// REVIEW: Build the formatter function with useMemo(..., [locale]), so it
> only changes (and re-renders cells) when the locale does.`

**4. `toggle` is recreated each render and reads `selected` directly.** *Bug.*

> `// REVIEW: New every render (defeats memo), and batched clicks read the
> same stale selected array. useCallback with an updater:
> setSelected((prev) => (prev.includes(day) ? prev.filter(...) : [...prev, day])).`

**Takeaway**

Derived props are as dangerous to `memo` as inline objects. Look for
`.filter`, `.map`, `.slice`, spreads and `??  []` in the JSX of memoized
children.
</details>
