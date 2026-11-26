# 35 · Code review: contact list

**Stage:** 9 · Code review · **Level:** Intermediate · **Topic:** Keys & component identity · **File:** `ContactList.jsx` · ★ Interview problem

**Builds on:** keys (03), state and unmounting (26).  
**New here:** how React decides whether a component on screen is "the same one"
as last render (its type and its key), and the two common ways code
accidentally makes it "a different one".

## The pull request

> **PR #601 · Editable contact list with a filter**
>
> Each contact can be edited in place (Edit → type → Save) or removed. A filter
> box narrows the list. Row editing state lives in each row, so rows are
> independent.

## Your task

`ContactList.jsx` is the code under review. It has **2 problems**. Each one
makes rows lose or swap their editing state, in different situations.

1. **Review first.** Read the code without running it. Above each problem, add
   `// REVIEW: <what's wrong>. <Why it matters>. <What to do instead>.`
2. **Then fix it.** Compare your comments with the model review in the Full
   explainer.

## What the PR promises (checked by the grader)

- Each contact has `Edit <name>` and `Remove <name>` buttons. Edit opens an
  input labelled `Name for <name>` and a **Save** button that renames it.
- Typing in an editor keeps focus.
- A row's editor, with its draft text, **stays open** when the user types in the
  Filter box, and when *another* contact is removed.
- Editing state always stays with its own contact, however the list is
  filtered or shortened.

## Check it

```bash
npm run check 35
```

<details><summary>Hint</summary>

React keeps a component's state while the same **type** of component stays at the
same **position**, identified by its `key`. So ask two questions. Is
`ContactRow` the same type on every render of `ContactList`? And when Ada is
removed, which key does Grace's row get?
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Preserving and resetting state (see "Different components at the same position reset state")](https://react.dev/learn/preserving-and-resetting-state)
- [Rendering lists: keeping list items in order with `key`](https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key)
- [Your first component: nesting and organizing components](https://react.dev/learn/your-first-component#nesting-and-organizing-components)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Model review**

**1. `ContactRow` is defined inside `ContactList`.** *Bug.*

> `// REVIEW: Declaring a component inside another creates a brand-new
> component type on every render of the parent. React sees a different type, so
> it unmounts every row and mounts new ones, losing all row state (open editors,
> drafts, focus) whenever the parent re-renders, e.g. on each Filter keystroke.
> Move ContactRow to module level; pass anything it needs as props.`

Why typing *inside* an editor still works: that only updates the row's own state,
so only the row re-renders and the parent keeps the same `ContactRow` function.
The bug shows up as soon as the *parent* renders. That's what makes it easy to
miss in a quick manual test, and a favourite in reviews. It's also a
performance problem: every row is torn down and rebuilt on every parent render.

**2. `key={index}`.** *Bug.*

> `// REVIEW: The index isn't tied to a contact. When Ada (index 0) is removed,
> Grace becomes index 0 and inherits Ada's row state, while Grace's editor (the
> state at index 1) moves to Linus. Same when filtering. Use the stable id:
> key={contact.id}.`

Keys tell React which item is which between renders. An index answers "which
position?", not "which contact?". Index keys are only safe for lists that never
reorder, filter, insert or delete *and* whose items have no state.

**How the two interact**

With both bugs, removing a contact resets every row (bug 1). Fix only bug 1 and
removal starts moving editors to the wrong contact (bug 2). Fix only bug 2 and
filtering still closes every editor. A good review names both, and explains
that they're separate fixes.

**Related things to watch for in reviews**

- `key={Math.random()}` or `key={Date.now()}`: a new key every render remounts
  every item. It's worse than an index.
- Changing the `key` on purpose is a legitimate way to *reset* a component,
  for example `<Profile key={userId} />`.
- Conditionally rendering different component types at the same spot
  (`{isEdit ? <EditForm/> : <ViewForm/>}`) resets their state. That's usually
  what you want, but worth checking.
</details>
