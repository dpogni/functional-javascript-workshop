# 5 · Context basics: locale

**Stage:** 2 · Context & memoization · **Level:** Warm-up · **Topic:** `createContext` / `useContext` with a default · **File:** `locale.jsx`

**Builds on:** props (4). **Set A twin:** #5 Context basics: current user.  
**New here:** a context whose **default value is meaningful** (`'en'`), so consumers work with or without a provider.

Language is a textbook context value: dozens of components need it, and none
of the components in between should have to pass it along.

## Your task

`locale.jsx` exports:

- **`LocaleProvider({ locale, children })`**: provides `locale` (e.g. `'fr'`).
- **`useLocale()`**: returns the nearest provider's locale, or **`'en'`** when
  there is no provider.
- **`Greeting({ name })`**: no locale prop; renders `Hello, <name>!` (`en`),
  `Bonjour, <name> !` (`fr`, note the space before `!`) or
  `Hola, <name>!` (`es`). Unknown locales fall back to English.

Nested providers: the nearest wins. Changing the provider's `locale` updates
every `Greeting` below it.

## Check it

Press **▶ Run tests**, or `npm run check r2-5`.

<details><summary>Hint</summary>

`const LocaleContext = createContext('en');`. The argument is what
`useContext` returns when there's no provider. Keep the greetings in an object
keyed by locale: `GREETINGS[locale] ?? GREETINGS.en`.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Passing data deeply with context](https://react.dev/learn/passing-data-deeply-with-context)
- [`createContext` reference](https://react.dev/reference/react/createContext)
- [`useContext` reference](https://react.dev/reference/react/useContext)
</details>

<details><summary>Full explainer (spoilers)</summary>

**A useful default vs `null`**

Set A's user context defaulted to `null` (meaning "signed out"). Here the
default is a real value: an app without a `LocaleProvider` still renders
English. Choose the default by asking "what should a component see if
someone forgets the provider?" If there's no sensible answer, use `null`
and throw in the hook (exercise 8).

**Data in a lookup table**

`GREETINGS[locale] ?? GREETINGS.en` beats a `switch`: adding a language is
one line, and the fallback is explicit. Real apps use an i18n library
(react-intl, i18next), which is this same context pattern with message
catalogs.
</details>
