# 3 · List state: reading list

**Stage:** 1 · State & props · **Level:** Warm-up · **Topic:** Arrays of objects in state, immutable updates · **File:** `ReadingList.jsx`

**Builds on:** controlled inputs (2). **Set A twin:** #3 List state: shopping list.  
**New here:** updating **one item inside** an array of objects immutably (toggling `read`), on top of adding and removing.

A personal reading list: add books, mark them read, remove them.

## Your task

`export default function ReadingList({ initialBooks = [] })`, where
`initialBooks` is an array of titles (strings).

- A `<form>` with an input labelled **Title** and an **Add** button. Submitting
  (button or Enter) adds the trimmed title, unread, and clears the input. Blank
  titles are ignored.
- Each book is an `<li>` with its title and two buttons:
  - `Mark <title> as read` / `Mark <title> as unread` (aria-labels), which toggle it
  - `Remove <title>`
- A read book's `<li>` has `data-read="true"` (`"false"` otherwise).
- `data-testid="progress"` shows `<read> of <total> read`.
- Empty list: show `No books yet`.
- Two books can have the same title; each still toggles and removes independently.

## Check it

Press **▶ Run tests**, or `npm run check r2-3`.

<details><summary>Hint</summary>

Store `{ id, title, read }` objects. Toggle with
`setBooks((prev) => prev.map((b) => (b.id === id ? { ...b, read: !b.read } : b)))`.
The read count is derived: `books.filter((b) => b.read).length`.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Updating arrays in state (replacing items)](https://react.dev/learn/updating-arrays-in-state#replacing-items-in-an-array)
- [Updating objects in state](https://react.dev/learn/updating-objects-in-state)
- [Rendering lists](https://react.dev/learn/rendering-lists)
</details>

<details><summary>Full explainer (spoilers)</summary>

**The three immutable array operations**

- add: `[...prev, item]`
- remove: `prev.filter((b) => b.id !== id)`
- change one: `prev.map((b) => (b.id === id ? { ...b, read: !b.read } : b))`

The `map` version creates a **new object** for the changed book and keeps the
others as they were. Writing `book.read = !book.read` mutates the object the
previous render is still using. React might not re-render, and memoized
rows (exercise 13) would show stale data.

**ids, again**

Same reasoning as Set A: titles aren't unique, and indexes shift. A `useRef`
counter is enough for ids created in the browser.
</details>
