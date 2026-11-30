# 9 · useRef + useEffect: inline rename

**Stage:** 3 · Refs, effects & custom hooks · **Level:** Warm-up · **Topic:** Focus & select after a state change, restoring focus · **File:** `EditableTitle.jsx`

**Builds on:** controlled inputs (2). **Set A twin:** #9 useRef + useEffect: focus management.  
**New here:** moving focus into an element that **only exists after a state change** (so it must happen in an effect), selecting its text, and giving focus back afterwards.

Click **Rename**, the title turns into a text field with the text selected,
Enter saves, Escape cancels. File managers and kanban boards all do this.

## Your task

`export default function EditableTitle({ initialTitle, onSave })`

- Not editing: an `<h2>` with the title and a **Rename** button.
- Clicking **Rename** shows an input labelled **Title**, prefilled with the
  title, **focused**, with **all its text selected**.
- **Enter** saves the trimmed value (if not empty): the heading shows it,
  `onSave(newTitle)` is called. An empty or whitespace value cancels instead.
- **Escape** cancels: the title is unchanged and `onSave` isn't called.
- After saving or cancelling, focus goes back to the **Rename** button.

## Check it

Press **▶ Run tests**, or `npm run check r2-9`.

<details><summary>Hint</summary>

The input doesn't exist when the click handler runs. It appears on the
*next* render. So focus it in an effect that depends on `editing`:

```jsx
useEffect(() => {
  if (editing) {
    inputRef.current.focus();
    inputRef.current.select();
  }
  else if (wasEditing.current) renameRef.current.focus();
}, [editing]);
```
Use a ref to remember that you were editing, so focus isn't stolen on mount.
Call `e.preventDefault()` for Enter (the explainer says why).
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Manipulating the DOM with refs](https://react.dev/learn/manipulating-the-dom-with-refs)
- [Synchronizing with effects](https://react.dev/learn/synchronizing-with-effects)
- [`useRef` reference](https://react.dev/reference/react/useRef)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Why an effect, unlike Set A's Clear button**

In Set A the input always existed, so the click handler could call
`.focus()` directly. Here the click *creates* the input: during the handler,
`inputRef.current` is still `null`. Effects run after React has committed the
new DOM, which is the first moment the input can be focused.

(`flushSync(() => setEditing(true))` followed by `.select()` in the handler
also works, and is handy when focusing is a direct response to the event.)

**Don't steal focus on mount**

`if (!editing) renameRef.current.focus()` alone would grab focus on the
first render. Tracking "was I editing?" in a ref (or keeping a "return focus"
flag) limits it to after an edit.

**The Enter that clicks twice**

Saving moves focus to the Rename button while the Enter keypress is still
being processed. Without `e.preventDefault()`, the rest of that keypress lands
on the newly focused button, "clicks" it, and the editor reopens at once.
Whenever a key handler moves focus, prevent the key's default action.

**Why restore focus at all**

Keyboard and screen-reader users would otherwise be dropped back to the top
of the page when the input disappears. Returning focus to the control that
started the interaction is a standard accessibility expectation (the modal
exercises do the same).
</details>
