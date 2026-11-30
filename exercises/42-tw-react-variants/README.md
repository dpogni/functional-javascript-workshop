# 42 · Tailwind + React: Button variants

**Stage:** 10 · Tailwind CSS · **Level:** Intermediate · **Topic:** Component variants, class merging, the dynamic-class trap · **File:** `Button.jsx`

**Builds on:** states (40), tokens (41).  
**New here:** how Tailwind finds your classes (and why `bg-${color}-600`
silently fails), mapping props to class strings, and merging a parent's
`className` with `clsx` + `tailwind-merge`.

## Coming from styled-components

```js
const Button = styled.button`
  background: ${(p) => p.theme.colors[p.variant][600]};
  padding: 0 ${(p) => p.theme.space[p.size]};
`;
```

That works because styled-components runs **at runtime**: it sees the real
props and generates CSS on the fly. Tailwind generates CSS **at build time** by
**reading your source files as text**, looking for anything that could be a
class name. It never runs your code. So:

```js
`bg-${color}-600`   // the scanner sees "bg-${color}-600"  → not a class → no CSS
'bg-indigo-600'     // the scanner sees "bg-indigo-600"    → CSS generated
```

The rule: **every class must appear in full, somewhere in your source.** Map
props to complete class strings with an object.

## Your task

`Button.jsx` is a teammate's first attempt (read its comment). Rewrite it to
match this API and the **Target** tab:

```jsx
<Button>Save</Button>
<Button variant="secondary" size="sm">Cancel</Button>
<Button variant="danger" size="lg" className="w-full" onClick={…}>Delete</Button>
```

**Every button**
- `inline-flex`, content centred both ways, **8px** gap (for icons), **6px** corners,
  medium (500) text
- Keyboard focus: **2px** `indigo-500` ring with a **2px** offset
- Disabled: half opacity, `not-allowed` cursor, **no hover change**
- `type` defaults to `"button"` (a `<button>` inside a form defaults to *submit*,
  a classic bug) but can be overridden; every other prop is passed through

**`variant`** (default `primary`)

| variant | background | text | hover background |
| --- | --- | --- | --- |
| `primary` | `indigo-600` | white | `indigo-700` |
| `secondary` | white, plus a **1px** `slate-300` border | `slate-900` | `slate-50` |
| `danger` | `red-600` | white | `red-700` |
| `ghost` | transparent | `slate-700` | `slate-100` |

**`size`** (default `md`)

| size | height | side padding | font size |
| --- | --- | --- | --- |
| `sm` | 32px | 12px | 14px |
| `md` | 40px | 16px | 14px |
| `lg` | 48px | 24px | 16px |

**`className`**: added to the button, and it **wins conflicts**:
`<Button className="px-8">` has 32px padding with no `px-4` left in its class
list. Use the `cn()` helper from `cn.js` (`clsx` + `tailwind-merge`, read-only).
No stray `"undefined"` class when no `className` is given.

## Check it

Press **▶ Run tests**, or `npm run check 42`.

<details><summary>Hint</summary>

```js
const VARIANTS = {
  primary: 'bg-indigo-600 text-white enabled:hover:bg-indigo-700',
  // ...
};
const SIZES = { sm: 'h-8 px-3 text-sm', md: '...', lg: '...' };

<button type={type} className={cn(BASE, VARIANTS[variant], SIZES[size], className)} {...props} />
```
Put `className` **last** in `cn(...)`: tailwind-merge keeps the last of any
conflicting classes.
</details>

<details><summary>Topics to read (official Tailwind docs)</summary>

- [Detecting classes in source files (dynamic class names)](https://tailwindcss.com/docs/detecting-classes-in-source-files)
- [Styling with utility classes: managing duplication](https://tailwindcss.com/docs/styling-with-utility-classes#managing-duplication)
- [Hover, focus, and other states (`enabled`, `disabled`)](https://tailwindcss.com/docs/hover-focus-and-other-states)
- [tailwind-merge (GitHub)](https://github.com/dcastil/tailwind-merge) and [clsx (GitHub)](https://github.com/lukeed/clsx)
</details>

<details><summary>Full explainer (spoilers)</summary>

**What was wrong with the first attempt**

1. **Dynamic class names.** `` `bg-${color}-600` `` produces the right string at
   runtime, but Tailwind's scanner never runs your code. It only sees
   `bg-${color}-600` in the file, so `bg-indigo-600` is never generated. It
   "works" in a project where some *other* file happens to use `bg-indigo-600`,
   and breaks the day that file changes. That makes it a nasty bug to find in
   code review.
   The scanner reads **everything** in the file, comments included. A comment
   that mentions `bg-indigo-600` is enough to generate it. That's another way
   a broken dynamic class can appear to work.
2. **`${className}`** appends the literal text `undefined` when no className
   is passed, and when it is passed, conflicts (`px-4` vs `px-8`) are decided by
   the order of Tailwind's generated CSS, not by which came last.
3. No `type`: inside a `<form>`, every one of these buttons would submit it.

**The pattern: lookup objects of complete strings**

```js
const VARIANTS = {
  primary: 'bg-indigo-600 text-white enabled:hover:bg-indigo-700',
  secondary: 'border border-slate-300 bg-white text-slate-900 enabled:hover:bg-slate-50',
  ...
};
<button className={cn(BASE, VARIANTS[variant], SIZES[size], className)} />
```

Every class is visible to the scanner, and adding a variant is one line. If the
value truly is dynamic (a user-picked color), use an inline style or a CSS
variable: `style={{ '--accent': color }}` with `bg-(--accent)`.

**`clsx` and `tailwind-merge`**

- `clsx('a', isOn && 'b', { c: hasC })` joins truthy class names, the
  everyday tool for conditional classes.
- `twMerge('px-4 py-2', 'px-8')` → `'py-2 px-8'`: it understands Tailwind, so
  later classes override earlier ones for the same property. That's what makes
  `className` overrides predictable.
- `cn = (...i) => twMerge(clsx(i))` is in nearly every Tailwind + React
  codebase (popularised by shadcn/ui).

**At work: `cva`**

Many teams formalise this with **class-variance-authority**:

```js
const button = cva('inline-flex items-center …', {
  variants: {
    variant: { primary: '…', secondary: '…' },
    size: { sm: 'h-8 px-3 text-sm', md: '…' },
  },
  defaultVariants: { variant: 'primary', size: 'md' },
});
<button className={cn(button({ variant, size }), className)} />
```

It's the same idea with typed props and compound variants (e.g. "danger *and*
small"). If you see `cva` in a codebase, you already know how it works.

**Extract components, not CSS classes**

Coming from SCSS, it's tempting to write `.btn { @apply px-4 py-2 … }`.
Tailwind's advice: in React, the *component* is the abstraction. `@apply` is for
the rare cases you can't render a component (third-party HTML, markdown
content). Overusing it brings back everything utility classes removed: naming,
a separate file, unused CSS.
</details>
