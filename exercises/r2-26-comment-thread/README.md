# 26 · Nested comment thread

**Stage:** 8 · Interview classics · **Level:** Intermediate · **Topic:** Recursive components, collapsible replies · **File:** `CommentThread.jsx` · ★ Interview problem

**Builds on:** lists (3), lifting state (4). **Set A twin:** #26 File explorer: a recursive tree.  
**New here:** recursion over a comment tree with **counts in the toggle labels**, and expansion state that survives collapsing a parent.

Discussion threads (Reddit, GitHub, Hacker News) are trees: comments with
replies, with replies.

## Your task

`export default function CommentThread({ comments })`, comments being
`{ id, author, text, createdAt, replies?: Comment[] }` (any depth;
`createdAt` is an ISO string).

- The top level is a list with `aria-label="Comments"`; each comment is an
  `<li>` showing the author (in a `<strong>`) and text. Replies go in a nested
  `<ul>` inside that `<li>`.
- Comments are sorted **oldest first** at every level.
- A comment with replies has a toggle button: `Show 1 reply` / `Show 3 replies`
  when collapsed, `Hide replies` when expanded, with `aria-expanded`. No
  button without replies. Replies start collapsed.
- Collapsing a comment and expanding it again **restores** the expanded
  state of the replies inside it.
- `comments` is never modified (it may be frozen).

## Check it

Press **▶ Run tests**, or `npm run check r2-26`.

<details><summary>Hint</summary>

A recursive `Comment` component; keep the set of expanded ids in one
`useState(new Set())` in `CommentThread` (ids are unique across the thread,
so no paths needed). Sort copies: `[...list].sort((a, b) => a.createdAt.localeCompare(b.createdAt))`.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Rendering lists](https://react.dev/learn/rendering-lists)
- [Preserving and resetting state](https://react.dev/learn/preserving-and-resetting-state)
- [Sharing state between components](https://react.dev/learn/sharing-state-between-components)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Same lesson as the file explorer**

Expansion state inside each `Comment` would be destroyed when an ancestor
collapses (the descendants unmount). Lifting it to a single `Set` in the root
makes it survive. Here the ids are globally unique, so they're the keys of
the set directly.

**ISO strings sort as text**

`'2024-03-01T10:00:00Z'.localeCompare('2024-03-02T…')` orders correctly
because ISO 8601 is big-endian (year first). No `Date` parsing needed, but
only if every timestamp uses the same format and time zone.

**Pluralise properly**

`Show 1 reply` vs `Show 2 replies`. Interviewers notice. `Intl.PluralRules`
handles languages with more than two plural forms.
</details>
