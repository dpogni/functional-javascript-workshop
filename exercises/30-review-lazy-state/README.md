# 30 · Code review: settings panel

**Stage:** 9 · Code review · **Level:** Beginner · **Topic:** Lazy state init & side effects in render · **File:** `SettingsPanel.jsx` · ★ Interview problem

**Builds on:** state (01), effects (11), immutable updates (03).  
**New here:** reviewing code you didn't write: spotting problems by *reading*,
and explaining each one clearly enough that the author agrees.

## The pull request

> **PR #482 · Settings panel that remembers your choices**
>
> Loads the user's saved settings, lets them change notifications, font size
> and theme, and saves every change so it survives a reload. Adds a search box
> to filter the list.

## Your task

`SettingsPanel.jsx` is the code under review. It looks fine when you click
around, but it has **3 problems**.

1. **Review first.** Read the code without running it. Above each problem, add a
   comment such as `// REVIEW: <what's wrong>. <Why it matters>. <What to do instead>.`
2. **Then fix it.** The grader checks that the panel keeps the PR's promises
   below. It can't read your comments, so compare them with the model review in
   the Full explainer.

`settingsStore.js` is a helper, not part of the PR. Don't change it.

## What the PR promises (checked by the grader)

- The panel shows the saved settings, or the defaults when there are none.
- Notifications, font size and theme can be changed.
- Reading saved settings is slow, so it happens **once** when the panel opens,
  never again on re-renders.
- Every change is saved, and **only** changes are saved: typing in the search
  box saves nothing.
- The search box filters the settings shown, ignoring case.

## Check it

```bash
npm run check 30
```

<details><summary>Hint</summary>

Look closely at three places: the `useState` call, the line right after the
state declarations, and the `update` function. For each, ask: *how often does
this run, and what does it touch?* The settings object you get from the store is
frozen.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [`useState` reference: avoiding recreating the initial state](https://react.dev/reference/react/useState#avoiding-recreating-the-initial-state)
- [Keeping components pure](https://react.dev/learn/keeping-components-pure)
- [Synchronizing with effects](https://react.dev/learn/synchronizing-with-effects)
- [Updating objects in state](https://react.dev/learn/updating-objects-in-state)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Model review**

**1. `useState(loadSettings())` runs the slow load on every render.** *Performance.*

> `// REVIEW: loadSettings() is called on every render, because the argument is
> evaluated before useState sees it. React only uses it the first time, so every
> later call is wasted work (here: reading and parsing storage on each
> keystroke). Pass the function instead: useState(loadSettings).`

This is **lazy initialization**. `useState(x)` takes a value, and JavaScript
evaluates `x` before calling `useState`, on every render. `useState(fn)` takes
an *initializer function*, which React calls only on the first render. Write
`useState(loadSettings)` or `useState(() => loadSettings())`, not
`useState(loadSettings())`. It matters whenever the initial value is
expensive: parsing storage, building a large array, creating an object such
as a parser or a map. For `useState(0)` or `useState('')` it makes no
difference.

**2. `saveSettings(settings)` is a side effect in the render body.** *Bug.*

> `// REVIEW: Saving during render runs on every render (each search keystroke
> writes to storage) and makes rendering impure: React may render more than once
> without committing. Move it into useEffect(() => saveSettings(settings), [settings]),
> or call it in the event handler that changes the settings.`

Rendering must only calculate JSX. Writing to storage, the network, the DOM or a
global is a side effect and belongs in an event handler or an effect. With
`[settings]` as the dependency list, the effect runs only when the settings
object changes (and once on mount, which is harmless here).

**3. `update` mutates the current state object.** *Bug.*

> `// REVIEW: settings[key] = value writes into the current state object. Here
> it throws, because the stored settings are frozen; even when it doesn't throw,
> it changes the previous render's snapshot behind React's back. Build a new
> object: setSettings(prev => ({ ...prev, [key]: value })).`

The spread on the next line creates a new object, so the UI updates, but the
damage is already done: the old object was changed in place. The fix also uses
an updater function, so two quick changes can't overwrite each other.

**Looks suspicious, but is fine**

- `ROWS` at module level: constant data belongs outside the component.
- Computing `visible` in the render body: it's derived from `search`, so no
  state or effect is needed (exercise 02).

**How to present this in an interview**

Lead with impact: "two of these are bugs, one is performance". Name the
concept ("this should be a lazy initializer"), say why it matters in this
code, and offer the fix. Mentioning that the
`react-hooks` ESLint rules and React's purity rules would catch similar issues
shows you know the tooling.
</details>
