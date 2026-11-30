# 38 · Tailwind flexbox: inbox

**Stage:** 10 · Tailwind CSS · **Level:** Warm-up · **Topic:** Flexbox, alignment & truncation · **File:** `Inbox.jsx`

**Builds on:** utilities and scales (37).  
**New here:** layout with flex utilities, and the two classes that fix 90% of
"my flex item overflows" bugs: `shrink-0` and `min-w-0`.

## Coming from SCSS

| CSS you'd write | Tailwind |
| --- | --- |
| `display: flex` | `flex` |
| `align-items: center` | `items-center` |
| `justify-content: space-between` | `justify-between` |
| `gap: 1rem` | `gap-4` |
| `flex: 1 1 0%` | `flex-1` |
| `flex-shrink: 0` | `shrink-0` |
| `min-width: 0` | `min-w-0` |
| `overflow: hidden; text-overflow: ellipsis; white-space: nowrap` | `truncate` |
| a 1px line between list items | `divide-y divide-slate-100` (on the parent) |

## Your task

Style `Inbox.jsx` to match the **Target** tab. Try the **Phone 375** width
button too: the layout must hold up on narrow screens.

**Header** (`<header>`)
- One row, items vertically centred, logo at the left and button at the right
  (spread to both ends), **16px** gap
- **12px** top/bottom and **24px** left/right padding; **1px** `slate-200`
  bottom border

**Nav**: links in a row, **24px** apart

**Message rows** (`<li>`)
- One row, items vertically centred, **12px** gap, **12px** padding
- Rows separated by **1px** `slate-100` lines

**Avatar**: **40×40px** circle, `indigo-100` background, `indigo-700` text, the
initial centred both ways. It must **never shrink**, even on a 320px screen.

**Text block**: fills **all** the space between the avatar and the time
- Sender: **14px**, semibold, `slate-900`
- Subject: **14px**, `slate-600`, kept to **one line** and cut off with **…**
  when too long

**Time**: **12px**, `slate-500`, never wraps, at the right edge of the row

On a **320px** screen nothing may overflow its row.

## Check it

Press **▶ Run tests**, or `npm run check 38`.

<details><summary>Hint</summary>

Rows: `flex items-center gap-3 p-3`. Avatar: `size-10 shrink-0` plus
`flex items-center justify-center` to centre the letter. Text block:
`flex-1 min-w-0`; without `min-w-0`, a flex item won't shrink below its
content's width, so `truncate` never gets a chance to cut the subject.
</details>

<details><summary>Topics to read (official Tailwind docs)</summary>

- [Display (flex)](https://tailwindcss.com/docs/display)
- [Align items](https://tailwindcss.com/docs/align-items) and [Justify content](https://tailwindcss.com/docs/justify-content)
- [Gap](https://tailwindcss.com/docs/gap)
- [Flex](https://tailwindcss.com/docs/flex) and [Flex shrink](https://tailwindcss.com/docs/flex-shrink)
- [Text overflow (`truncate`)](https://tailwindcss.com/docs/text-overflow)
- [Divide width / color](https://tailwindcss.com/docs/border-width#between-children)
</details>

<details><summary>Full explainer (spoilers)</summary>

**One solution**

```jsx
<header className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-3">
  ...
  <nav className="flex gap-6 text-sm font-medium text-slate-600">...</nav>
</header>
<ul className="divide-y divide-slate-100">
  <li className="flex items-center gap-3 p-3">
    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700">A</span>
    <div className="min-w-0 flex-1">
      <p className="text-sm font-semibold text-slate-900">Grace Hopper</p>
      <p className="truncate text-sm text-slate-600">Compiler meeting…</p>
    </div>
    <time className="shrink-0 text-xs whitespace-nowrap text-slate-500">9:41 AM</time>
  </li>
</ul>
```

**The two classes that matter most**

- **`min-w-0` on the text block.** Flex items default to `min-width: auto`,
  meaning "never narrower than my content". A long subject therefore forces the
  text block to be as wide as the whole sentence, pushing the time off the row.
  `truncate` does nothing, because the box is never narrower than the text.
  `min-w-0` lets the item shrink, and then `truncate` can cut the text. This is
  the single most common flexbox bug in real apps.
- **`shrink-0` on the avatar and time.** Flex items shrink by default. Under
  pressure a 40px avatar becomes an oval. `shrink-0` says "this size is not
  negotiable".

**`flex-1` versus `ml-auto`**

Both push the time to the right. `flex-1` on the text block makes the *text* take
the space, which is what you want here: the subject can use the full width
before truncating. `ml-auto` on the time would leave the text at its content
width.

**`divide-y`**

`divide-y` on a parent draws a line between each pair of children, without
writing the classic `* + *` selector yourself. (In v4 it gives every child
except the last a bottom border; v3 gave every child except the first a top
border.) Pair it with a color (`divide-slate-100`).

**Workplace notes**

- Prefer `gap-*` to margins between flex children. It never doubles up and
  never needs a "last child" exception.
- `size-10` sets width and height together (v3.4+). Older code uses
  `h-10 w-10`.
</details>
