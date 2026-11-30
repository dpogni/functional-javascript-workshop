# 19 · Keyboard events: command history

**Stage:** 6 · Keyboard & focus · **Level:** Intermediate · **Topic:** `onKeyDown`, arrow keys, history navigation · **File:** `CommandInput.jsx`

**Builds on:** list state (3). **Set A twin:** #19 Keyboard events: tag input.  
**New here:** navigating a history with **ArrowUp / ArrowDown** like a terminal, and suppressing the keys' default caret movement.

A terminal-style input: run a command with Enter, and use the arrow keys to
bring back earlier ones.

## Your task

`export default function CommandInput({ onRun })`

- An input labelled **Command**, and an `<ol aria-label="History">` listing
  commands run so far (oldest first).
- **Enter** runs the trimmed command: calls `onRun(command)`, adds it to the
  history, clears the input. Blank input does nothing.
- **ArrowUp** puts the previous command in the input: first the most recent,
  then the one before, and so on (stopping at the oldest).
- **ArrowDown** moves forward again; going past the most recent clears the input.
- Running a command (or **Escape**) resets the history position, and Escape
  clears the input.
- Arrow keys must not move the caret (prevent their default).

## Check it

Press **▶ Run tests**, or `npm run check r2-19`.

<details><summary>Hint</summary>

State: `history` (array), `draft` (input text) and `position` (`null` = not
browsing, otherwise an index into `history`). ArrowUp:
`const next = position === null ? history.length - 1 : Math.max(0, position - 1);`
then `setPosition(next); setDraft(history[next]);`.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Responding to events](https://react.dev/learn/responding-to-events)
- [`KeyboardEvent.key` (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/key)
- [Updating arrays in state](https://react.dev/learn/updating-arrays-in-state)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Three pieces of state, kept consistent in the handler**

`history`, `draft` and `position` change together on each key, and every
branch of the `onKeyDown` handler updates them as a unit. `position === null`
means "typing something new"; a number means "showing history entry N".

**Why `preventDefault` on arrows**

In a text input, ArrowUp moves the caret to the start and ArrowDown to the
end. After filling in a recalled command you want the caret at the end, as
terminals do. Preventing the default keeps it there.

**Edge cases interviewers ask about**

Pressing ArrowUp with an empty history (nothing happens), pressing it at the
oldest entry (stays), editing a recalled command then running it (it's a new
entry), and whether duplicates are kept (shells usually keep them; some skip
consecutive duplicates).
</details>
