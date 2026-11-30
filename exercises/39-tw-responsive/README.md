# 39 · Tailwind responsive: product page

**Stage:** 10 · Tailwind CSS · **Level:** Intermediate · **Topic:** Mobile-first breakpoints & grid · **File:** `ProductPage.jsx`

**Builds on:** utilities (37), flexbox (38).  
**New here:** breakpoint prefixes (`sm:`, `md:`, `lg:`, `xl:`), CSS grid
utilities, and thinking **mobile first**.

## Coming from SCSS

You probably have a mixin like this:

```scss
.grid {
  display: grid;
  grid-template-columns: 1fr;               // grid grid-cols-1
  gap: 1rem;                                // gap-4
  @include media-up(sm) { grid-template-columns: repeat(2, 1fr); }   // sm:grid-cols-2
  @include media-up(md) { gap: 1.5rem; }                              // md:gap-6
  @include media-up(lg) { grid-template-columns: repeat(3, 1fr); }   // lg:grid-cols-3
}
```

In Tailwind every breakpoint is a **prefix on a single class**, and it always
means **"from this width up"** (`min-width`):

| Prefix | Applies from | SCSS equivalent |
| --- | --- | --- |
| *(none)* | 0px (phones) | base styles |
| `sm:` | 640px | `@media (min-width: 40rem)` |
| `md:` | 768px | `@media (min-width: 48rem)` |
| `lg:` | 1024px | `@media (min-width: 64rem)` |
| `xl:` | 1280px | `@media (min-width: 80rem)` |

So write the phone layout first with plain classes, then add prefixed classes
for wider screens. `md:hidden` hides something **from** 768px; to hide something
*below* 768px, write `hidden md:flex`.

## Your task

Style `ProductPage.jsx` to match the **Target** tab. Use the width buttons
(Phone 375 / Tablet 768 / Desktop 1280) to compare at each size.

**Page** (`data-testid="page"`)
- At most **1152px** wide, centred
- **16px** padding left and right, **32px** from `lg`

**Header**: a row with the logo, nav and Menu button (style it as you like)
- **Nav**: hidden on phones; from `md`, a row of links **24px** apart
- **Menu button**: shown on phones, hidden from `md`

**Heading** (`<h1>`): bold, **24px** on phones, **30px** from `md`

**Product list** (`<ul>`): a grid
- **1** column on phones, **2** from `sm`, **3** from `lg`, **4** from `xl`
- **16px** gaps, **24px** from `md`

**Image placeholder** (`data-testid="image"`): a square (as tall as it is wide,
at any width), **8px** corners, `slate-200`

## Check it

Press **▶ Run tests**, or `npm run check 39`. The tests resize the page to
check each breakpoint.

<details><summary>Hint</summary>

The grid is one `className`:
`grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3 xl:grid-cols-4`.
For the nav: `hidden md:flex gap-6`. For the square: `aspect-square`. For the
page: `mx-auto max-w-6xl px-4 lg:px-8`.
</details>

<details><summary>Topics to read (official Tailwind docs)</summary>

- [Responsive design](https://tailwindcss.com/docs/responsive-design)
- [Grid template columns](https://tailwindcss.com/docs/grid-template-columns)
- [Display (hidden)](https://tailwindcss.com/docs/display)
- [Aspect ratio](https://tailwindcss.com/docs/aspect-ratio)
- [Max width](https://tailwindcss.com/docs/max-width)
- [Container queries](https://tailwindcss.com/docs/responsive-design#container-queries)
</details>

<details><summary>Full explainer (spoilers)</summary>

**One solution**

```jsx
<div className="mx-auto max-w-6xl px-4 lg:px-8">
  <header className="flex items-center justify-between py-4">
    <strong>Acme</strong>
    <nav className="hidden gap-6 md:flex">...</nav>
    <button className="md:hidden">Menu</button>
  </header>
  <h1 className="text-2xl font-bold md:text-3xl">New arrivals</h1>
  <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3 xl:grid-cols-4">
    <li>
      <div className="aspect-square rounded-lg bg-slate-200" />
      ...
```

**Mobile first, and why it trips people up**

`sm:` does **not** mean "on small screens". It means "from 640px up". The
unprefixed class is the smallest screen. Read `text-2xl md:text-3xl` as "24px,
becoming 30px at tablet width". The usual mistakes:

- `sm:text-sm` to make text smaller on phones: wrong, it makes it smaller on
  everything *except* phones.
- `md:hidden` on desktop-only content: it hides it on desktop. Desktop-only is
  `hidden md:block` (or `md:flex`).

**Ranges and max-width**

v4 also has `max-*` variants for "below this width" (`max-md:hidden`), and you
can stack them for a range: `md:max-lg:grid-cols-2` applies only between 768 and
1023px. Use them sparingly; mobile-first base + `min-width` steps is easier to
reason about.

**Grid columns**

`grid-cols-3` is `grid-template-columns: repeat(3, minmax(0, 1fr))`. The
`minmax(0, …)` matters for the same reason as `min-w-0` in exercise 38: long
content can't blow a column wider than its share.

**Container queries: the modern alternative**

Breakpoints respond to the *viewport*. A product card placed in a narrow sidebar
doesn't care how wide the window is. In v4, mark a parent with `@container`
and use `@sm:`, `@md:`, ... on children to respond to the *parent's* width.
Design systems increasingly use these for reusable components.

**Workplace notes**

- Breakpoints are theme values. A company theme may rename or move them (in v4:
  `--breakpoint-*` variables in `@theme`; in v3: `theme.screens` in
  `tailwind.config.js`), so check the project's config before assuming 768.
- Test with the width buttons above, or your browser's device toolbar, at
  each breakpoint *and* just below it (639, 767, 1023).
</details>
