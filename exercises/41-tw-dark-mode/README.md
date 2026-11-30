# 41 · Tailwind dark mode & design tokens: stats card

**Stage:** 10 · Tailwind CSS · **Level:** Intermediate · **Topic:** Theme tokens, `@theme`, dark mode, opacity modifiers · **File:** `StatsCard.jsx`

**Builds on:** states and variants (40). `dark:` is just another variant.  
**New here:** using a **project theme** (custom colors, fonts, radii, shadows
defined in CSS with `@theme`), **semantic tokens** that switch automatically in
dark mode, and the `/opacity` color modifier.

## Coming from SCSS / styled-components

| You know | In Tailwind v4 |
| --- | --- |
| `$brand-600: #4f46e5;` in `_variables.scss` | `--color-brand-600: #4f46e5;` inside `@theme { … }`, which creates `bg-brand-600`, `text-brand-600`, `border-brand-600`, ... |
| `ThemeProvider theme={{ colors: … }}` | the same `@theme` block: tokens are CSS variables, no JS runtime |
| `.dark & { … }` / `theme.mode === 'dark'` | `dark:bg-slate-900` |
| `rgba($brand-500, .2)` | `bg-brand-500/20` |
| `font-variant-numeric: tabular-nums` | `tabular-nums` |

Open the **theme.css** tab: that's the project theme. You can't change it, but
every token in it is available as a utility (`bg-brand-600`, `font-display`,
`rounded-card`, `shadow-card`, `bg-surface`, `text-ink`, `text-muted`,
`border-line`).

Dark mode in this project is class-based: everything inside an element with
the class `dark` is in dark mode (the toggle in the Preview adds it).

## Your task

Style `StatsCard.jsx` with the **project's tokens**: no `slate-*` or hex colors
needed. Compare with the **Target** tab, in both themes.

**Card** (`<section>`)
- `surface` background, `ink` text, the theme's **card** radius and **card**
  shadow, **1px** `line` border, **24px** padding
- In dark mode it must switch to the dark values **without any `dark:` classes**
  (look at how `--color-surface` is defined)

**Title**: the **display** font, **18px**, semibold

**"Live" badge**: fully round, **12px** medium text
- Light: `brand-50` background, `brand-700` text
- Dark: `brand-500` at **20% opacity** background, `brand-300` text

**Stat rows** (each `div` in the `<dl>`)
- Label and value at opposite ends, **12px** top and bottom padding
- Separated by **1px** `line`-colored rules
- Labels: `muted`, **14px**. Values: semibold, **tabular** digits (so numbers
  line up)

**Button**: `brand-600` background, white text, `brand-700` on hover;
`brand-500` in dark mode

## Check it

Press **▶ Run tests**, or `npm run check 41`.

<details><summary>Hint</summary>

Card: `rounded-card border border-line bg-surface p-6 text-ink shadow-card`.
Badge: `bg-brand-50 text-brand-700 dark:bg-brand-500/20 dark:text-brand-300`.
Rows: `divide-y divide-line` on the `<dl>`, `flex justify-between py-3` on each
row.
</details>

<details><summary>Topics to read (official Tailwind docs)</summary>

- [Theme variables (`@theme`)](https://tailwindcss.com/docs/theme)
- [Dark mode](https://tailwindcss.com/docs/dark-mode) (including toggling it manually with a class)
- [Colors: adjusting opacity](https://tailwindcss.com/docs/colors#adjusting-opacity)
- [Font variant numeric](https://tailwindcss.com/docs/font-variant-numeric)
- [Adding custom styles](https://tailwindcss.com/docs/adding-custom-styles)
</details>

<details><summary>Full explainer (spoilers)</summary>

**One solution**

```jsx
<section className="max-w-sm rounded-card border border-line bg-surface p-6 text-ink shadow-card">
  <header className="flex items-center justify-between">
    <h2 className="font-display text-lg font-semibold">This week</h2>
    <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700
                     dark:bg-brand-500/20 dark:text-brand-300">Live</span>
  </header>
  <dl className="mt-4 divide-y divide-line">
    <div className="flex justify-between py-3">
      <dt className="text-sm text-muted">Visitors</dt>
      <dd className="font-semibold tabular-nums">12,480</dd>
    </div>
  </dl>
  <button className="... bg-brand-600 hover:bg-brand-700 dark:bg-brand-500 dark:hover:bg-brand-600">View report</button>
</section>
```

**`@theme`: the v4 way to configure Tailwind**

In v4 the theme lives in CSS. Every variable in an `@theme` block with a known
prefix becomes utilities: `--color-*` for colors, `--font-*` for `font-*`,
`--radius-*` for `rounded-*`, `--shadow-*` for `shadow-*`,
`--breakpoint-*` for responsive prefixes, and so on. They're also real CSS
variables at runtime (`var(--color-brand-600)`), handy for inline styles and
third-party widgets.

**v3 codebases** (still very common) do the same in `tailwind.config.js`:
`theme: { extend: { colors: { brand: { 600: '#4f46e5' } } } }`. The classes
you write are identical; only where tokens are defined differs. Check which
one a project uses on day one.

**Two ways to do dark mode, and when to use each**

1. **`dark:` variants**: `bg-white dark:bg-slate-900`. Explicit and fine for
   one-offs, but every element needs two classes, and it's easy to forget one.
2. **Semantic tokens**: name colors by *role* (`surface`, `ink`, `muted`,
   `line`) and switch their values in one place. Here `@theme inline` maps
   `--color-surface` to `var(--acme-surface)`, and `.dark` redefines
   `--acme-surface`. One class (`bg-surface`) works in both themes. Design
   systems at scale almost always do this; you add `dark:` only for exceptions
   (like the badge).

`inline` matters: without it, Tailwind would resolve the variable at the
`:root` level and the `.dark` override wouldn't reach the utility.

**`divide-y` changed in v4**

In v4, `divide-y` gives every child except the **last** a bottom border. In v3
it gave every child except the **first** a top border. It looks the same, but
matters if you override a single row's border.

**Opacity modifiers**

`bg-brand-500/20` is brand-500 at 20% alpha (v4 uses `color-mix()` under the
hood). It works on any color utility: `text-ink/70`, `border-line/50`,
`ring-brand-500/40`. Translucent brand tints are the standard dark-mode trick:
they adapt to whatever surface they sit on.

**Dark mode strategy**

Tailwind's default `dark:` follows the OS (`prefers-color-scheme`). Apps with a
theme switch use a class (or data attribute) instead. In v4:
`@custom-variant dark (&:where(.dark, .dark *));`. That's what this project
does. In v3 the equivalent was `darkMode: 'class'` in the config.
</details>
