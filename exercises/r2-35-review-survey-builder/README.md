# 35 · Code review: survey builder

**Stage:** 9 · Code review · **Level:** Intermediate · **Topic:** Index keys with reordering, nested component definitions · **File:** `SurveyBuilder.jsx` · ★ Interview problem

**Builds on:** keys (3), state and unmounting (26). **Set A twin:** #35 Code review: contact list.  
**New here:** the identity bugs again, this time with **reordering** (move up / down), the operation where index keys go most visibly wrong.

## The pull request

> **PR #893 · Survey builder**
>
> Each question can be moved up, removed, and given optional help text
> (**Add help** opens an editor in that row). The survey has an editable title.

## Your task

`SurveyBuilder.jsx` has **2 problems**. Each one makes help-text editors jump
between questions or disappear.

1. **Review first.** Read the code without running it. Above each problem,
   add `// REVIEW: <what's wrong>. <Why it matters>. <What to do instead>.`
2. **Then fix it.** The grader checks the PR's promises; compare your comments
   with the model review in the Full explainer.

## What the PR promises (checked by the grader)

- Each question shows its text with `Move <text> up`, `Remove <text>` and
  `Add help for <text>` buttons. **Add help** opens an input labelled
  `Help for <text>`.
- An open help editor, with what's typed in it, stays with **its** question
  when the survey title is edited, when questions are moved, and when other
  questions are removed.

## Check it

Press **▶ Run tests**, or `npm run check r2-35`.

<details><summary>Hint</summary>

React keeps a component's state while the same **type** sits at the same
**key**. Is `QuestionRow` the same type on every render? What key does each
question get, and what happens to it when Q3 moves up?
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Preserving and resetting state](https://react.dev/learn/preserving-and-resetting-state)
- [Rendering lists: keys](https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Model review**

**1. `QuestionRow` is declared inside `SurveyBuilder`.** *Bug.*

> `// REVIEW: A component defined in another component's body is a new
> type on every parent render, so every row remounts (losing its help editor)
> whenever the title changes. Move it to module level.`

**2. `key={index}` on a reorderable list.** *Bug.*

> `// REVIEW: Moving Q3 up gives it index 1, and with it Q2's row state:
> the help editor appears on the wrong question. Use key={question.id}.`

**Reordering is the tell**

Index keys are only safe when items never move, get inserted or get removed.
"Move up" breaks that by definition. And React can't warn you: the keys are
unique, just attached to the wrong things.
</details>
