# 37 · Tailwind basics: profile card

**Stage:** 10 · Tailwind CSS · **Level:** Warm-up · **Topic:** Utility classes, spacing & color scales · **File:** `ProfileCard.jsx`

**Builds on:** your SCSS: every class here is one or two CSS declarations you already know.  
**New here:** styling by composing small single-purpose classes in the markup,
using Tailwind's **design scales** (spacing, type, color, radius, shadow)
instead of writing CSS.

## Coming from SCSS / styled-components

In SCSS you'd name a thing (`.profile-card`) and then describe it in a
stylesheet. In Tailwind you skip the name and describe it in place:

```scss
.profile-card {                      // <article className="
  max-width: 24rem;                  //   max-w-sm
  margin-inline: auto;               //   mx-auto
  padding: 1.5rem;                   //   p-6
  border: 1px solid $slate-200;      //   border border-slate-200
  border-radius: 0.75rem;            //   rounded-xl
  background: white;                 //   bg-white
  box-shadow: $shadow-md;            //   shadow-md
  text-align: center;                //   text-center
}                                    // ">
```

The numbers come from **scales**, not free values:

| Scale | How it reads | Examples |
| --- | --- | --- |
| Spacing (`p-`, `m-`, `gap-`, `size-`, `w-`, `h-`) | 1 unit = 0.25rem = **4px** | `p-6` = 24px, `mt-4` = 16px, `size-24` = 96px |
| Font size (`text-`) | named steps | `text-sm` 14px, `text-base` 16px, `text-xl` 20px |
| Font weight (`font-`) | named | `font-medium` 500, `font-semibold` 600 |
| Colors | `{color}-{50…950}` | `bg-indigo-600`, `text-slate-600`, `border-slate-200` |
| Radius (`rounded-`) | named | `rounded-lg` 8px, `rounded-xl` 12px, `rounded-full` |
| Shadow (`shadow-`) | named | `shadow-sm`, `shadow-md`, `shadow-lg` |

Using the scale (instead of `p-[23px]`) is what keeps a whole product
consistent. It's the main reason teams adopt Tailwind.

## Your task

The markup in `ProfileCard.jsx` is finished. Add `className`s so it matches the
design. Open the **Target** tab to see it.

**Card** (`<article>`)
- White background, **24px** padding, **12px** corners, **1px** `slate-200` border
- Medium shadow (`shadow-md`), centred text
- At most **384px** wide, centred horizontally on the page

**Avatar** (`<img>`)
- **96×96px**, fully round, centred in the card (tip: images are `display: block`
  in Tailwind's reset, so `text-center` alone won't centre them)

**Name** (`<h2>`): **20px**, semibold (600), `slate-900`, **16px** margin above

**Role**: **14px**, medium (500), `indigo-600`

**Bio**: `slate-600`, relaxed line height (1.625), **12px** margin above

**Contact link**: displayed `inline-block`, `indigo-600` background, white
medium text, **8px 16px** padding, **8px** corners, **16px** margin above

## Check it

Press **▶ Run tests** in the browser workshop, or `npm run check 37` in the
terminal. Tailwind exercises are graded in a real browser: the tests read the
styles the browser actually computes, so any classes that produce the right
result pass.

<details><summary>Hint</summary>

Work top to bottom and convert each line of the design with the tables above:
24px → `6`, 16px → `4`, 12px → `3`, 8px → `2`. Border needs both a width
(`border`) and a color (`border-slate-200`); Tailwind's reset already sets the
style to solid. Centre a block element with `mx-auto`.
</details>

<details><summary>Topics to read (official Tailwind docs)</summary>

- [Styling with utility classes](https://tailwindcss.com/docs/styling-with-utility-classes)
- [Padding](https://tailwindcss.com/docs/padding) and [Margin](https://tailwindcss.com/docs/margin) (the spacing scale)
- [Colors](https://tailwindcss.com/docs/colors)
- [Font size](https://tailwindcss.com/docs/font-size) and [Font weight](https://tailwindcss.com/docs/font-weight)
- [Border radius](https://tailwindcss.com/docs/border-radius) and [Box shadow](https://tailwindcss.com/docs/box-shadow)
- [Preflight (the base reset)](https://tailwindcss.com/docs/preflight)
</details>

<details><summary>Full explainer (spoilers)</summary>

**One solution**

```jsx
<article className="mx-auto max-w-sm rounded-xl border border-slate-200 bg-white p-6 text-center shadow-md">
  <img className="mx-auto size-24 rounded-full" ... />
  <h2 className="mt-4 text-xl font-semibold text-slate-900">...</h2>
  <p className="text-sm font-medium text-indigo-600">...</p>
  <p className="mt-3 leading-relaxed text-slate-600">...</p>
  <a className="mt-4 inline-block rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white">Contact</a>
</article>
```

**How it maps to what you know**

- Each utility is one or two declarations: `p-6` is `padding: 1.5rem`,
  `size-24` is `width: 6rem; height: 6rem`. There's no cascade between your
  classes to reason about: everything an element looks like is written on it.
- **Preflight** (Tailwind's reset) removes browser defaults: headings and
  paragraphs have no margins, `img` is `display: block`, and borders default to
  `solid` in the current color. So you *add* spacing where you want it (`mt-4`),
  rather than fighting defaults. If something has no margin, that's why.
- **Order doesn't matter** inside `className`. `p-6 bg-white` and `bg-white p-6`
  are identical, because Tailwind orders the generated CSS itself. Teams use
  `prettier-plugin-tailwindcss` to sort classes automatically so diffs stay
  readable.

**Why not just write the SCSS?**

- No naming (`.profile-card__meta--muted`), no dead CSS (unused classes
  are never generated), and no "what else uses this selector?" fear when
  changing something.
- The scales enforce consistency: everyone picks from the same 4px grid and
  palette.
- In React, the component file *is* the style: the same colocation you got from
  styled-components, with no runtime cost (Tailwind is plain CSS generated at
  build time).

**Workplace notes**

- Install the **Tailwind CSS IntelliSense** VS Code extension: autocomplete,
  hover previews of the generated CSS, and lint warnings for conflicting classes.
- Long class lists are normal. Extract a **component** when markup repeats, not a
  CSS class (see exercise 42).
- `rem` units: the scales are in rem, so the design respects the user's browser
  font size. The px numbers in this brief assume the 16px default.
</details>
