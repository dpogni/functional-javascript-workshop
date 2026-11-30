# 43 · Tailwind capstone: pricing section

**Stage:** 10 · Tailwind CSS · **Level:** Advanced · **Topic:** Everything together: responsive, states, dark mode, positioning, conditional classes · **File:** `Pricing.jsx`

**Builds on:** all of stage 10.  
**New here:** absolute positioning with transforms (`left-1/2 -translate-x-1/2`),
`space-y-*`, making cards of different heights line up, and conditional classes
for one highlighted item.

This is the kind of task a "build this from a design" interview or a first
ticket looks like: a Figma frame, a component, and an hour.

## Your task

Build the section in `Pricing.jsx` to match the **Target** tab at every width,
in light and dark mode. The data and markup are done.

**Section**: centred, at most **1024px** wide, **16px** side padding, **64px**
top and bottom padding

**Heading** (`<h2>`): centred, bold, `slate-900` (white in dark mode), **30px**,
**36px** from `md`. Subtitle: centred, **18px**, `slate-600`

**Plans** (`<ul>`): **1** column on phones, **3** from `md`, **24px** gaps

**Plan card** (`<li>`)
- White background (`slate-900` in dark mode), **1px** `slate-200` border
  (`slate-800` in dark mode), **16px** corners, **32px** padding
- A vertical flex column
- Lifts **4px** on hover (with a transition)
- The **popular** plan also gets a **2px** `indigo-600` ring and a large shadow
  (`shadow-lg`). Other cards have no shadow at all

**"Most popular" badge**: positioned absolutely, horizontally centred on the
card and straddling its **top border**; `indigo-600` pill with white **12px**
semibold text

**Price** (`data-testid="price"`): amount **36px** bold, then `/month` in
**14px** `slate-500`, sharing one **baseline**

**Feature list**: items **12px** apart; each item a row with **8px** between a
**20×20px** `indigo-600` check icon (that never shrinks) and the text

**Call to action** (`<a>`)
- As wide as the card's content, centred text
- **Lined up** across all three cards from `md`, even though the cards have
  different numbers of features
- Popular plan: `indigo-600` background, white text, `indigo-500` on hover.
  Others: `indigo-50` background, `indigo-700` text

## Check it

Press **▶ Run tests**, or `npm run check 43`.

<details><summary>Hint</summary>

- Badge: the card needs `relative`; the badge `absolute -top-3 left-1/2 -translate-x-1/2`.
- Lined-up buttons: the card is `flex flex-col` and grid items stretch to the
  same height, so give the feature list `flex-1` (or the link `mt-auto`) to push
  the link to the bottom.
- Conditional classes: `clsx('base classes…', plan.popular && 'ring-2 ring-indigo-600 shadow-lg')`.
  `clsx` and `tailwind-merge` can be imported here.
</details>

<details><summary>Topics to read (official Tailwind docs)</summary>

- [Position](https://tailwindcss.com/docs/position) and [Top / right / bottom / left](https://tailwindcss.com/docs/top-right-bottom-left)
- [Translate](https://tailwindcss.com/docs/translate)
- [Space between (`space-y`)](https://tailwindcss.com/docs/margin#adding-space-between-children)
- [Align items (`items-baseline`)](https://tailwindcss.com/docs/align-items)
- [Box shadow and rings](https://tailwindcss.com/docs/box-shadow)
- [Transition property](https://tailwindcss.com/docs/transition-property)
</details>

<details><summary>Full explainer (spoilers)</summary>

**The key parts of one solution**

```jsx
<section className="mx-auto max-w-5xl px-4 py-16">
  <h2 className="text-center text-3xl font-bold text-slate-900 md:text-4xl dark:text-white">Pricing</h2>
  <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
    <li className={clsx(
      'relative flex flex-col rounded-2xl border border-slate-200 bg-white p-8',
      'transition-transform hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900',
      plan.popular && 'shadow-lg ring-2 ring-indigo-600'
    )}>
      {plan.popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">
          Most popular
        </span>
      )}
      ...
      <p className="mt-6 flex items-baseline gap-1">
        <span className="text-4xl font-bold">$29</span><span className="text-sm text-slate-500">/month</span>
      </p>
      <ul className="mt-6 flex-1 space-y-3">
        <li className="flex gap-2"><svg className="size-5 shrink-0 text-indigo-600" />…</li>
      </ul>
      <a className={clsx('mt-8 block rounded-lg py-2.5 text-center font-semibold',
        plan.popular ? 'bg-indigo-600 text-white hover:bg-indigo-500' : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100')}>
```

**Centring an absolutely positioned element**

`left-1/2` puts the badge's *left edge* at the middle; `-translate-x-1/2` pulls
it back by half its *own* width. `-top-3` (negative 12px) lifts it over the
border. The card needs `relative` so the badge is positioned against the card,
not the page. This is the same trick you'd write in SCSS, as three classes.

**Lining up content across cards**

Grid items stretch to the tallest item in their row by default. Inside each
card, `flex flex-col` plus one growing element (`flex-1` on the feature list,
or `mt-auto` on the button) pushes the button to the bottom. Without it, the
buttons sit at different heights. Designers notice that immediately.

**`space-y-3` vs `gap-3`**

`space-y-3` adds a top margin to every child except the first; `flex flex-col
gap-3` does the same with `gap`. Both are fine. `gap` is the modern choice
when the parent is already flex or grid.

**Conditional classes**

`clsx('always', condition && 'sometimes')` keeps every class written out in
full, so Tailwind can see them (exercise 42). Use a ternary of two *complete*
strings when there are two alternatives, as for the button colors.

**Things a reviewer would mention at work**

- Long class lists are fine, but group them logically (layout, then box, then
  typography, then color, then states), or let `prettier-plugin-tailwindcss`
  sort them.
- Extract a `PlanCard` component once the list item grows; keep the `clsx`
  conditions next to the props that drive them.
- Respect `prefers-reduced-motion` for the hover lift:
  `motion-safe:hover:-translate-y-1`.
</details>
