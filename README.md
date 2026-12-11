# Interview Workshop

Practice for front-end interviews and day-to-day work, in four areas. Write
your solution in the browser (or your own editor) and get a **PASS / FAIL**
grade from an automated test suite.

| Area | Exercises | What you practise |
| --- | --- | --- |
| **React** | Set A: 36 · Set B: 36 | Hooks, state, effects, performance, the classic live-coding problems, and code review |
| **Tailwind** | 7 | Utility-first styling, responsive design, states, dark mode and theming, React component variants |
| **TypeScript** | 23 | From annotations to generics, type-level programming, typed React, and real-world patterns |
| **Recursion** | 26 | From base cases to trees, backtracking, memoization, parsers, stack safety, and recursive React components |

In the browser workshop, switch areas from the top bar. In React, the
**Set A / Set B** switch picks the question set.

## React

The interview problems are marked ★: the original ten, five more classics in
stage 8, and seven code-review exercises in stage 9. Between them are short
warm-up exercises that each introduce *one* new idea, so by the time you reach a
★ problem you have already used every hook it needs. Every brief starts with a
**Builds on / New here** note telling you exactly what the step up is.

If it has been a while since you wrote React, go in order. If you only want the
interview problems, do the ★ ones and drop back to the warm-up before any that
feels like too big a jump.

**Two sets, same progression.** Set A is the original set. **Set B** has a fresh
question for every Set A exercise: same stage, same level, same concept, a
different problem. Once you know Set A by heart, Set B checks that you can
apply the ideas, not just recall the answers. Each Set B brief names its Set A
twin, so you can compare afterwards.

### Set A
#### Stage 1 · State & props

| # | Exercise | Level | New idea | You edit |
|---|----------|-------|----------|----------|
| 01 | ★ [Counter with reset](exercises/01-counter/README.md) | Beginner | Hooks & state | `Counter.jsx` |
| 02 | [Controlled input: live greeting](exercises/02-controlled-input/README.md) | Warm-up | Controlled inputs & derived values | `Greeting.jsx` |
| 03 | [List state: shopping list](exercises/03-list-state/README.md) | Warm-up | Arrays in state, keys & form submit | `ShoppingList.jsx` |
| 04 | [Lifting state up: accordion](exercises/04-lifting-state/README.md) | Warm-up | Props, callbacks & shared state | `Accordion.jsx` |

#### Stage 2 · Context & memoization

| # | Exercise | Level | New idea | You edit |
|---|----------|-------|----------|----------|
| 05 | [Context basics: current user](exercises/05-context-basics/README.md) | Warm-up | `createContext` / `useContext` | `user.jsx` |
| 06 | [useMemo: don't redo expensive work](exercises/06-use-memo/README.md) | Warm-up | `useMemo` | `ProductSearch.jsx` |
| 07 | [React.memo + useCallback: one stable child](exercises/07-memo-callback/README.md) | Warm-up | `memo` / `useCallback` | `NoteEditor.jsx` |
| 08 | ★ [Toggle theme provider](exercises/08-theme-toggle/README.md) | Beginner | Context & patterns | `theme.jsx` |

#### Stage 3 · Refs, effects & custom hooks

| # | Exercise | Level | New idea | You edit |
|---|----------|-------|----------|----------|
| 09 | [useRef + useEffect: focus management](exercises/09-ref-focus/README.md) | Warm-up | DOM refs & mount effects | `SearchBox.jsx` |
| 10 | [Your first custom hook: useToggle](exercises/10-use-toggle/README.md) | Warm-up | Custom hooks | `useToggle.js` |
| 11 | [useEffect with cleanup: useDocumentTitle](exercises/11-effect-basics/README.md) | Warm-up | Effects, dependencies & cleanup | `useDocumentTitle.js` |
| 12 | ★ [usePrevious: track the previous value](exercises/12-use-previous/README.md) | Beginner | Custom hooks | `usePrevious.js` |

#### Stage 4 · Render performance

| # | Exercise | Level | New idea | You edit |
|---|----------|-------|----------|----------|
| 13 | ★ [Stop wasteful list re-renders](exercises/13-memo-list/README.md) | Intermediate | Performance | `TodoList.jsx` |

#### Stage 5 · Timers

| # | Exercise | Level | New idea | You edit |
|---|----------|-------|----------|----------|
| 14 | [setTimeout with cleanup: "Saved!" flash](exercises/14-timeout-cleanup/README.md) | Warm-up | Timers in effects | `SaveButton.jsx` |
| 15 | ★ [Bug hunt: auto-counter stuck at 1](exercises/15-stale-closure/README.md) | Beginner | Debugging | `AutoCounter.jsx` |
| 16 | ★ [Self-cycling traffic light](exercises/16-traffic-light/README.md) | Intermediate | Effects & timers | `TrafficLight.jsx` |
| 17 | ★ [useDebounce](exercises/17-use-debounce/README.md) | Intermediate | Custom hooks | `useDebounce.js` |
| 18 | ★ [useInterval with pause](exercises/18-use-interval/README.md) | Intermediate | Custom hooks | `useInterval.js` |

#### Stage 6 · Keyboard & focus

| # | Exercise | Level | New idea | You edit |
|---|----------|-------|----------|----------|
| 19 | [Keyboard events: tag input](exercises/19-tag-input/README.md) | Intermediate | `onKeyDown` | `TagInput.jsx` |
| 20 | [Refs to many elements: keyboard-navigable tabs](exercises/20-tabs-keyboard/README.md) | Intermediate | Array of refs & moving focus | `Tabs.jsx` |
| 21 | ★ [OTP input: verification code boxes](exercises/21-otp-input/README.md) | Advanced | Forms, events & refs | `OtpInput.jsx` |

#### Stage 7 · Reducers & forms

| # | Exercise | Level | New idea | You edit |
|---|----------|-------|----------|----------|
| 22 | [useReducer basics: shopping cart](exercises/22-reducer-basics/README.md) | Intermediate | `useReducer` | `Cart.jsx` |
| 23 | [Form validation: login form](exercises/23-form-validation/README.md) | Intermediate | Validation, touched fields & submit | `LoginForm.jsx` |
| 24 | ★ [Multi-step signup form with useReducer](exercises/24-signup-wizard/README.md) | Advanced | State machines & forms | `SignupWizard.jsx` |

#### Stage 8 · Interview classics

Five more problems that come up again and again. Each one combines ideas from
the earlier stages, so do them after stage 7.

| # | Exercise | Level | New idea | You edit |
|---|----------|-------|----------|----------|
| 25 | ★ [Star rating](exercises/25-star-rating/README.md) | Beginner | Hover state & event handlers | `StarRating.jsx` |
| 26 | ★ [File explorer: a recursive tree](exercises/26-file-explorer/README.md) | Intermediate | Recursive components | `FileExplorer.jsx` |
| 27 | ★ [Modal dialog](exercises/27-modal-dialog/README.md) | Intermediate | Portals, focus & document events | `Modal.jsx` |
| 28 | ★ [Data table: sort, filter, paginate](exercises/28-data-table/README.md) | Intermediate | Derived data pipelines | `DataTable.jsx` |
| 29 | ★ [Data fetching: loading, errors and race conditions](exercises/29-data-fetching/README.md) | Advanced | Async effects & cancellation | `UserProfile.jsx` |

#### Stage 9 · Code review

Many interviews now hand you working-looking code and ask you to **review** it.
Each exercise here is a pull request: a short description of what it should do,
the code, and the number of problems hidden in it. They're the React gotchas
that come up most in real reviews.

How to do one:

1. **Read before you run.** Treat the file as a diff on GitHub. For each problem,
   add a `// REVIEW:` comment above the line: *what's wrong*, *why it matters*,
   *what to do instead*.
2. **Fix it** and run the grader. The tests check what the PR promises, so a
   problem you missed shows up as a failing requirement.
3. **Compare** your comments with the model review in the Full explainer. It also
   lists things that *look* wrong but are fine, because knowing when not to
   comment matters too.

| # | Exercise | Level | Gotchas | You edit |
|---|----------|-------|---------|----------|
| 30 | ★ [Code review: settings panel](exercises/30-review-lazy-state/README.md) | Beginner | Lazy state init, side effects in render, mutating state | `SettingsPanel.jsx` |
| 31 | ★ [Code review: order summary](exercises/31-review-derived-state/README.md) | Beginner | Props copied into state, state synced with effects | `CartSummary.jsx` |
| 32 | ★ [Code review: product grid](exercises/32-review-memo-props/README.md) | Intermediate | `memo` defeated by inline objects and functions | `ProductGrid.jsx` |
| 33 | ★ [Code review: invoice editor](exercises/33-review-stale-deps/README.md) | Intermediate | Stale `useMemo`/`useCallback` deps, `.sort()` mutation | `Invoice.jsx` |
| 34 | ★ [Code review: search results](exercises/34-review-effect-deps/README.md) | Intermediate | Object dependency → refetch loop, race condition | `SearchResults.jsx` |
| 35 | ★ [Code review: contact list](exercises/35-review-keys-identity/README.md) | Intermediate | Index keys, component defined inside a component | `ContactList.jsx` |
| 36 | ★ [Code review: activity feed](exercises/36-review-capstone/README.md) | Advanced | Mixed: rules of hooks, stale interval, leaks, mutation, keys | `ActivityFeed.jsx` |

**Giving a review in an interview**

- Start with a one-line summary: how many problems, and how serious.
- For each comment: what's wrong, the user-visible impact, and the fix.
- Label severity: *blocker*, *bug*, *performance*, *nit*. Don't let nits bury blockers.
- Say why something is fine when it looks suspicious (an inline arrow passed to a
  plain `<button>` doesn't need `useCallback`).
- Suggest tooling where it applies: the `react-hooks` ESLint rules catch the
  stale-dependency and rules-of-hooks problems automatically.

### Set B

Fresh questions, same stages and levels as Set A. Check them with
`npm run check r2-<n>` (for example `npm run check r2-3`).

#### Stage 1 · State & props

| # | Exercise | Level | New idea | Set A twin | You edit |
|---|----------|-------|----------|------------|----------|
| B1 | ★ [Quantity stepper](exercises/r2-01-quantity-stepper/README.md) | Beginner | Hooks & state | 1 | `QuantityStepper.jsx` |
| B2 | [Controlled input: post composer](exercises/r2-02-tweet-composer/README.md) | Warm-up | Controlled textarea & derived values | 2 | `Composer.jsx` |
| B3 | [List state: reading list](exercises/r2-03-reading-list/README.md) | Warm-up | Arrays of objects in state, immutable updates | 3 | `ReadingList.jsx` |
| B4 | [Lifting state up: plan picker](exercises/r2-04-plan-picker/README.md) | Warm-up | Controlled children & single selection | 4 | `PlanPicker.jsx` |

#### Stage 2 · Context & memoization

| # | Exercise | Level | New idea | Set A twin | You edit |
|---|----------|-------|----------|------------|----------|
| B5 | [Context basics: locale](exercises/r2-05-locale-context/README.md) | Warm-up | `createContext` / `useContext` with a default | 5 | `locale.jsx` |
| B6 | [useMemo: leaderboard](exercises/r2-06-use-memo-leaderboard/README.md) | Warm-up | `useMemo` with several dependencies | 6 | `Leaderboard.jsx` |
| B7 | [React.memo + useCallback: emoji bar](exercises/r2-07-memo-callback-composer/README.md) | Warm-up | `memo` / `useCallback` with a callback that needs the latest state | 7 | `ChatComposer.jsx` |
| B8 | ★ [Units provider (metric / imperial)](exercises/r2-08-units-provider/README.md) | Beginner | Context with state, memoized value, guard hook | 8 | `units.jsx` |

#### Stage 3 · Refs, effects & custom hooks

| # | Exercise | Level | New idea | Set A twin | You edit |
|---|----------|-------|----------|------------|----------|
| B9 | [useRef + useEffect: inline rename](exercises/r2-09-inline-rename/README.md) | Warm-up | Focus & select after a state change, restoring focus | 9 | `EditableTitle.jsx` |
| B10 | [Custom hook: useCounter](exercises/r2-10-use-counter/README.md) | Warm-up | Hook options, stable actions, clamping | 10 | `useCounter.js` |
| B11 | [useEffect with cleanup: useBodyClass](exercises/r2-11-use-body-class/README.md) | Warm-up | Effect + cleanup on a shared DOM resource | 11 | `useBodyClass.js` |
| B12 | ★ [useHasChanged: did it change since last render?](exercises/r2-12-use-has-changed/README.md) | Beginner | Refs as render-to-render memory | 12 | `useHasChanged.js` |

#### Stage 4 · Render performance

| # | Exercise | Level | New idea | Set A twin | You edit |
|---|----------|-------|----------|------------|----------|
| B13 | ★ [Stop wasteful re-renders: playlist](exercises/r2-13-memo-playlist/README.md) | Intermediate | `memo` rows, stable callbacks, structural sharing | 13 | `Playlist.jsx` |

#### Stage 5 · Timers

| # | Exercise | Level | New idea | Set A twin | You edit |
|---|----------|-------|----------|------------|----------|
| B14 | [setTimeout with cleanup: copy button](exercises/r2-14-copy-button/README.md) | Warm-up | Temporary UI state driven by a timer | 14 | `CopyButton.jsx` |
| B15 | ★ [Bug hunt: countdown stuck at 9](exercises/r2-15-bug-hunt-countdown/README.md) | Beginner | Stale closures in intervals | 15 | `Countdown.jsx` |
| B16 | ★ [Self-cycling breathing guide](exercises/r2-16-breathing-guide/README.md) | Intermediate | A state machine driven by timeouts | 16 | `BreathingGuide.jsx` |
| B17 | ★ [useThrottle](exercises/r2-17-use-throttle/README.md) | Intermediate | Throttling a value: leading + trailing updates | 17 | `useThrottle.js` |
| B18 | ★ [useTimeout with reset and clear](exercises/r2-18-use-timeout/README.md) | Intermediate | Declarative timeout, latest-callback ref, imperative controls | 18 | `useTimeout.js` |

#### Stage 6 · Keyboard & focus

| # | Exercise | Level | New idea | Set A twin | You edit |
|---|----------|-------|----------|------------|----------|
| B19 | [Keyboard events: command history](exercises/r2-19-command-history/README.md) | Intermediate | `onKeyDown`, arrow keys, history navigation | 19 | `CommandInput.jsx` |
| B20 | [Refs to many elements: segmented control](exercises/r2-20-segmented-control/README.md) | Intermediate | Radio group with roving tabindex, Home/End | 20 | `SegmentedControl.jsx` |
| B21 | ★ [Segmented IP address input](exercises/r2-21-ip-address-input/README.md) | Advanced | Multi-field input: auto-advance, backspace, paste | 21 | `IpInput.jsx` |

#### Stage 7 · Reducers & forms

| # | Exercise | Level | New idea | Set A twin | You edit |
|---|----------|-------|----------|------------|----------|
| B22 | [useReducer basics: play queue](exercises/r2-22-queue-reducer/README.md) | Intermediate | Reducers with reordering | 22 | `Queue.jsx` |
| B23 | [Form validation: contact form](exercises/r2-23-contact-form/README.md) | Intermediate | Validation rules, touched fields, submit | 23 | `ContactForm.jsx` |
| B24 | ★ [Checkout wizard with useReducer](exercises/r2-24-checkout-wizard/README.md) | Advanced | Multi-step state machine with validation | 24 | `CheckoutWizard.jsx` |

#### Stage 8 · Interview classics

| # | Exercise | Level | New idea | Set A twin | You edit |
|---|----------|-------|----------|------------|----------|
| B25 | ★ [Color swatch picker](exercises/r2-25-swatch-picker/README.md) | Beginner | Hover preview vs committed selection | 25 | `SwatchPicker.jsx` |
| B26 | ★ [Nested comment thread](exercises/r2-26-comment-thread/README.md) | Intermediate | Recursive components, collapsible replies | 26 | `CommentThread.jsx` |
| B27 | ★ [Dropdown menu](exercises/r2-27-dropdown-menu/README.md) | Intermediate | Document listeners, focus management, ARIA menu pattern | 27 | `DropdownMenu.jsx` |
| B28 | ★ [Order history: filter, sort, paginate](exercises/r2-28-order-table/README.md) | Intermediate | Derived data pipeline with a select filter | 28 | `OrderTable.jsx` |
| B29 | ★ [Data fetching with refresh: product details](exercises/r2-29-product-details-fetch/README.md) | Advanced | Loading, errors, races, and stale-while-revalidate | 29 | `ProductDetails.jsx` |

#### Stage 9 · Code review

| # | Exercise | Level | New idea | Set A twin | You edit |
|---|----------|-------|----------|------------|----------|
| B30 | ★ [Code review: recently viewed](exercises/r2-30-review-recently-viewed/README.md) | Beginner | Lazy init, side effects in render, mutation | 30 | `RecentlyViewed.jsx` |
| B31 | ★ [Code review: inbox summary](exercises/r2-31-review-inbox-summary/README.md) | Beginner | Props copied into state, effects for derived values | 31 | `InboxSummary.jsx` |
| B32 | ★ [Code review: week planner grid](exercises/r2-32-review-month-grid/README.md) | Intermediate | `memo` defeated by derived arrays and inline props | 32 | `MonthGrid.jsx` |
| B33 | ★ [Code review: sales report](exercises/r2-33-review-sales-report/README.md) | Intermediate | Stale memo deps, in-place `reverse()` | 33 | `SalesReport.jsx` |
| B34 | ★ [Code review: chat room connection](exercises/r2-34-review-chat-connection/README.md) | Intermediate | Object dependencies, missing cleanup | 34 | `ChatRoom.jsx` |
| B35 | ★ [Code review: survey builder](exercises/r2-35-review-survey-builder/README.md) | Intermediate | Index keys with reordering, nested component definitions | 35 | `SurveyBuilder.jsx` |
| B36 | ★ [Code review: notification center (capstone)](exercises/r2-36-review-notification-center/README.md) | Advanced | Mixed: hooks order, stale interval, leaks, mutation, keys | 36 | `NotificationCenter.jsx` |

## Tailwind CSS

A practical Tailwind track for people who already know CSS well (written with
SCSS and styled-components habits in mind). Each brief opens with a
"Coming from SCSS" mapping, has a **Target** tab showing the finished design,
and is graded on what the browser actually renders, so any classes that
produce the right result pass. It uses **Tailwind v4**; the explainers point out
where v3 codebases differ.

#### Stage 1 · Tailwind CSS

| # | Exercise | Level | New idea | You edit |
|---|----------|-------|----------|----------|
| 1 | [Tailwind basics: profile card](exercises/37-tw-utility-basics/README.md) | Warm-up | Utility classes, spacing & color scales | `ProfileCard.jsx` |
| 2 | [Tailwind flexbox: inbox](exercises/38-tw-flexbox/README.md) | Warm-up | Flexbox, alignment & truncation | `Inbox.jsx` |
| 3 | [Tailwind responsive: product page](exercises/39-tw-responsive/README.md) | Intermediate | Mobile-first breakpoints & grid | `ProductPage.jsx` |
| 4 | [Tailwind states: account settings](exercises/40-tw-states/README.md) | Intermediate | Hover, focus, disabled, ARIA, `group` & `peer` | `AccountSettings.jsx` |
| 5 | [Tailwind dark mode & design tokens: stats card](exercises/41-tw-dark-mode/README.md) | Intermediate | Theme tokens, `@theme`, dark mode, opacity modifiers | `StatsCard.jsx` |
| 6 | [Tailwind + React: Button variants](exercises/42-tw-react-variants/README.md) | Intermediate | Component variants, class merging, the dynamic-class trap | `Button.jsx` |
| 7 | [Tailwind capstone: pricing section](exercises/43-tw-capstone/README.md) | Advanced | Everything together: responsive, states, dark mode, positioning, conditional classes | `Pricing.jsx` |

Check one with `npm run check tw-<n>` (for example `npm run check tw-1`).

**Grading Tailwind needs a real browser.** In the browser workshop that's
automatic. From the terminal, `npm run check tw-1` starts a headless Chromium for
you. The first time, install one with `npx playwright install chromium` (or
just have Google Chrome installed). Tailwind exercises have no `watch` mode;
use `npm run dev` for a live preview instead.

## TypeScript

A complete TypeScript course in 23 exercises, assuming solid JavaScript: from
annotations and object types, through generics and narrowing, to type-level
programming (mapped, conditional and template literal types), typing React
(props, events, hooks, context, generic components), real-world patterns
(typed API results, a code review of unsafe types, and a typed event emitter)
and practical interview problems (sliding windows, rate limiting, latency stats).

**How TypeScript exercises are graded.** Each one is checked two ways:

1. **Your file must compile** under `strict` mode, with no type errors.
2. **Type tests** use your code the way a teammate would and check the types
   TypeScript infers, using exact type equality, so `any` can't sneak through.
   Some exercises also forbid escape hatches (`any`, `as`, `!`, `@ts-ignore`).

Runtime tests check the code still works. Check one with `npm run check ts-<n>`.
Grading uses the TypeScript 5.9 compiler; the language you write is the same
in TypeScript 7.

#### Stage 1 · TypeScript basics

| # | Exercise | Level | New idea | You edit |
|---|----------|-------|----------|----------|
| 1 | [Annotations: pricing helpers](exercises/ts-01-annotations/README.md) | Warm-up | Type annotations, inference, `strict` | `pricing.ts` |
| 2 | [Object types: user records](exercises/ts-02-object-types/README.md) | Warm-up | `type`, `interface`, optional & `readonly` | `users.ts` |
| 3 | [Unions & literal types: order status](exercises/ts-03-unions-literals/README.md) | Warm-up | Literal unions, `as const`, tuples | `orders.ts` |
| 4 | [Narrowing & discriminated unions: shapes](exercises/ts-04-narrowing/README.md) | Beginner | `typeof`, `instanceof`, `in`, discriminated unions | `shapes.ts` |

#### Stage 2 · Generics & safe types

| # | Exercise | Level | New idea | You edit |
|---|----------|-------|----------|----------|
| 5 | [Generics: collection helpers](exercises/ts-05-generics/README.md) | Beginner | Generic functions & type parameters | `collections.ts` |
| 6 | [keyof & constraints: typed object access](exercises/ts-06-keyof/README.md) | Intermediate | `keyof`, indexed access `T[K]`, `extends` constraints | `objects.ts` |
| 7 | [unknown & type guards: parsing JSON safely](exercises/ts-07-unknown-guards/README.md) | Intermediate | `unknown`, type predicates (`value is T`), validation | `parse.ts` |
| 8 | [Exhaustive checks with never: payment methods](exercises/ts-08-exhaustive/README.md) | Intermediate | `never`, exhaustiveness, `assertNever` | `payments.ts` |

#### Stage 3 · Type-level programming

| # | Exercise | Level | New idea | You edit |
|---|----------|-------|----------|----------|
| 9 | [Utility types: user profile API](exercises/ts-09-utility-types/README.md) | Intermediate | `Partial`, `Pick`, `Omit`, `Record`, `Readonly`, `ReturnType` | `profile.ts` |
| 10 | [Mapped types: build your own utilities](exercises/ts-10-mapped-types/README.md) | Advanced | Mapped types, modifiers, key remapping with `as` | `mapped.ts` |
| 11 | [Conditional types & infer](exercises/ts-11-conditional-types/README.md) | Advanced | `T extends U ? X : Y`, `infer`, distribution | `conditional.ts` |
| 12 | [Template literal types: typed routes](exercises/ts-12-template-literals/README.md) | Advanced | Template literal types, recursive string parsing | `templates.ts` |

#### Stage 4 · TypeScript with React

| # | Exercise | Level | New idea | You edit |
|---|----------|-------|----------|----------|
| 13 | [Typing props: Button, Badge, Card](exercises/ts-13-react-props/README.md) | Intermediate | Props types, `ReactNode`, `ComponentPropsWithoutRef` | `components.tsx` |
| 14 | [Typing state & events: signup form](exercises/ts-14-react-events-state/README.md) | Intermediate | `useState<T>`, event types, callback props | `SignupForm.tsx` |
| 15 | [Typing custom hooks](exercises/ts-15-react-hooks/README.md) | Intermediate | Generic hooks, `as const` tuples, `RefObject`, `SetStateAction` | `hooks.ts` |
| 16 | [Typing context & reducers: cart](exercises/ts-16-react-context-reducer/README.md) | Advanced | Action unions, `Dispatch`, typed context with a null guard | `cart.tsx` |
| 17 | [Generic components: List & Select](exercises/ts-17-generic-components/README.md) | Advanced | Generic props, inference in JSX | `List.tsx` |

#### Stage 5 · Real-world TypeScript

| # | Exercise | Level | New idea | You edit |
|---|----------|-------|----------|----------|
| 18 | [Typed API calls: Result & validation](exercises/ts-18-api-results/README.md) | Advanced | `Result<T, E>`, async generics, guard composition | `api.ts` |
| 19 | ★ [Code review: types that lie](exercises/ts-19-review-unsafe-types/README.md) | Advanced | `any`, `as`, `!`, `@ts-ignore`, `Object.keys` | `inventory.ts` |
| 20 | ★ [Capstone: a typed event emitter](exercises/ts-20-typed-emitter/README.md) | Advanced | Generic maps of events, conditional rest parameters | `emitter.ts` |

#### Stage 6 · Interview problems

Multi-part data-structure questions as they're asked in practical screens: a
naive version, an optimised one, then follow-ups to answer out loud.

| # | Exercise | Level | New idea | You edit |
|---|----------|-------|----------|----------|
| 21 | ★ [Sliding-window counter: from event log to ring buffer](exercises/ts-21-sliding-window-counter/README.md) | Advanced | Sliding windows, ring buffers, out-of-order events (Affirm's "timestamp bucketing") | `windowCounter.ts` |
| 22 | ★ [Rate limiter: a sliding window per key](exercises/ts-22-rate-limiter/README.md) | Advanced | Sliding-window log, per-key state, discriminated results | `rateLimiter.ts` |
| 23 | ★ [Latency window: averages and percentiles over time](exercises/ts-23-latency-window/README.md) | Advanced | Windowed aggregates, percentiles, nullable results | `latencyWindow.ts` |

## Recursion

From your first base case to the recursion questions front-end interviews
actually ask: nested data, trees, backtracking, memoization, parsers, async
crawls, and recursive React components. Plain JavaScript, so the focus stays
on the thinking. The classic interview questions are marked ★.

Stage 1 asks you to solve each problem **without loops**, so the recursion
can't be avoided. From stage 2 on, loops are fine for the items of one level
and recursion handles the nesting. Some exercises count calls (keep the
`countCall(...)` line the starter gives you), so an exponential solution
fails with a clear message instead of hanging. Check one with
`npm run check rec-<n>`.

#### Stage 1 · Thinking recursively

| # | Exercise | Level | New idea | You edit |
|---|----------|-------|----------|----------|
| 1 | [Base case and recursive case: factorial, sum, countdown](exercises/rec-01-base-case/README.md) | Warm-up | Base case, recursive case, the call stack | `basics.js` |
| 2 | [Recursion on strings: reverse, palindrome, count](exercises/rec-02-strings/README.md) | Warm-up | Shrinking the input: first character + the rest | `strings.js` |
| 3 | [Recursion on arrays: sum, max, contains, count](exercises/rec-03-arrays/README.md) | Warm-up | Head and tail, or an index that moves | `arrays.js` |
| 4 | [Smaller by half: fast power, gcd, digits, binary](exercises/rec-04-math/README.md) | Beginner | Shrinking faster than n − 1: halving, Euclid, digits | `math.js` |

#### Stage 2 · Recursion on nested data

| # | Exercise | Level | New idea | You edit |
|---|----------|-------|----------|----------|
| 5 | ★ [Nested arrays: deep sum and flatten](exercises/rec-05-flatten/README.md) | Beginner | Recursing into nested structures, depth limits | `flatten.js` |
| 6 | [Walking nested objects: count, map, freeze](exercises/rec-06-nested-objects/README.md) | Beginner | Objects and arrays together, leaves vs containers | `nested.js` |
| 7 | ★ [Deep clone (with cycles)](exercises/rec-07-deep-clone/README.md) | Intermediate | Deep copies, Date / Map / Set, cycles with a WeakMap | `deepClone.js` |
| 8 | ★ [Deep equality](exercises/rec-08-deep-equal/README.md) | Intermediate | Comparing two structures in parallel | `deepEqual.js` |
| 9 | [Object paths: flatten and unflatten](exercises/rec-09-object-paths/README.md) | Intermediate | Carrying a path (prefix) down the recursion | `paths.js` |

#### Stage 3 · Trees

| # | Exercise | Level | New idea | You edit |
|---|----------|-------|----------|----------|
| 10 | [Trees: count, sum, depth, leaves](exercises/rec-10-tree-basics/README.md) | Beginner | Tree nodes and children, the shape of every tree recursion | `tree.js` |
| 11 | [Tree search: find, breadcrumbs, filter a menu](exercises/rec-11-tree-search/README.md) | Intermediate | Returning early, building a path, pruning a tree | `menu.js` |
| 12 | ★ [Flat rows to a tree, and back](exercises/rec-12-build-tree/README.md) | Intermediate | Building a tree from parent ids, then flattening it | `categories.js` |
| 13 | ★ [Binary search trees: insert, in-order, validate, invert](exercises/rec-13-binary-trees/README.md) | Intermediate | left / right, in-order traversal, passing bounds down | `bst.js` |

#### Stage 4 · Branching recursion

| # | Exercise | Level | New idea | You edit |
|---|----------|-------|----------|----------|
| 14 | [Memoization: from exponential to linear](exercises/rec-14-memoization/README.md) | Intermediate | Overlapping subproblems, caching results, `memoize(fn)` | `memo.js` |
| 15 | ★ [Subsets, permutations, combinations](exercises/rec-15-subsets-permutations/README.md) | Intermediate | Choose / don't choose: generating every possibility | `combinatorics.js` |
| 16 | ★ [Generate valid strings: parentheses and phone words](exercises/rec-16-generate/README.md) | Intermediate | Backtracking with constraints: only build valid candidates | `generate.js` |
| 17 | ★ [Coin change: count the ways, find the fewest](exercises/rec-17-coin-change/README.md) | Advanced | Recursion + memoization on a real problem, choosing the state | `coins.js` |
| 18 | ★ [Grids: flood fill and counting islands](exercises/rec-18-flood-fill/README.md) | Intermediate | Recursing in four directions, marking visited cells | `grid.js` |
| 19 | [N-Queens: backtracking with pruning](exercises/rec-19-n-queens/README.md) | Advanced | Place, recurse, undo; pruning the search tree | `queens.js` |

#### Stage 5 · Divide and conquer

| # | Exercise | Level | New idea | You edit |
|---|----------|-------|----------|----------|
| 20 | ★ [Divide and conquer: binary search and merge sort](exercises/rec-20-divide-conquer/README.md) | Intermediate | Split in half, solve each half, combine | `sorting.js` |

#### Stage 6 · Real-world recursion

| # | Exercise | Level | New idea | You edit |
|---|----------|-------|----------|----------|
| 21 | ★ [Write your own JSON.stringify](exercises/rec-21-stringify/README.md) | Advanced | Recursion that follows the shape of a format; cycles; edge cases | `stringify.js` |
| 22 | ★ [A calculator: recursive descent parsing](exercises/rec-22-calculator/README.md) | Advanced | Mutual recursion, grammars, precedence and associativity | `calc.js` |
| 23 | [Async recursion: crawl a tree API, fetch every page](exercises/rec-23-async-recursion/README.md) | Advanced | Recursion with promises, parallel children, cursor pagination | `crawl.js` |
| 24 | [Too deep for recursion: explicit stacks and trampolines](exercises/rec-24-stack-safety/README.md) | Advanced | Stack overflow, converting recursion to iteration, trampolines | `deep.js` |

#### Stage 7 · Recursion in React

| # | Exercise | Level | New idea | You edit |
|---|----------|-------|----------|----------|
| 25 | [Recursive components: a file explorer](exercises/rec-25-file-tree/README.md) | Intermediate | A component that renders itself, state per node | `FileTree.jsx` |
| 26 | ★ [Nested checkboxes with indeterminate parents](exercises/rec-26-checkbox-tree/README.md) | Advanced | Derived state over a tree, recursive updates, `indeterminate` | `CheckboxTree.jsx` |

## Two ways to do the workshop

Both use the same briefs and the same tests, so a solution that passes in one
passes in the other.

### A. In the browser (LeetCode-style)

```bash
npm install
npm run dev          # then open http://localhost:5173
```

One page with everything:

- **Left:** the exercise list, grouped by stage, with ✓ / ✗ for each.
- **Middle:** the brief.
- **Right:** a code editor, and below it **Test results** and a live **Preview**
  of your component.

The editor auto-imports like VS Code: type `useState`, pick it from the
suggestion list with `Tab` or `Enter`, and `import { useState } from 'react'` is
added at the top of the file (or merged into the import that is already there).

Press **▶ Run tests** (or `Ctrl`/`⌘` + `Enter`) to grade. You get **Accepted** or
**Wrong Answer**, with every requirement listed as ✓/✗ and the reason for each
failure. **Reset** restores the starter code; **Solution** shows the reference
answer.

Your code and scoreboard are saved in that browser's `localStorage`, separately
from the files in `exercises/`. Nothing leaves your machine: the code is
compiled and tested inside the page.

`npm run build` produces a fully static site in `dist/` that can be hosted
anywhere. `.github/workflows/pages.yml` publishes it to GitHub Pages once this
is on the default branch and Pages is set to "GitHub Actions" in the repo
settings.

### B. In VS Code + terminal

Requires Node 20+.

```bash
npm install
npm run progress
```

1. **Read** the brief: `exercises/NN-name/README.md`. It is the spec, so the exact
   button text, labels and props it asks for matter.
2. **Code** the starter file in the same folder.
3. **Grade** it:

   ```bash
   npm run check 3        # React set A, exercise 3
   npm run check r2-3     # React set B, exercise 3
   npm run check tw-1     # Tailwind, exercise 1
   npm run check ts-5     # TypeScript, exercise 5
   npm run check rec-2    # Recursion, exercise 2
   ```

   You get each requirement listed as ✓/×, then a final verdict:

   ```
    PASS  03 List state: shopping list  (8/8 tests)
   ```

4. **Track** your scoreboard:

   ```bash
   npm run progress
   ```

| Command | What it does |
|---------|--------------|
| `npm run check react-a` (or `react-b`, `tailwind`, `typescript`, `recursion`) | Grade a whole area |
| `npm run check all` | Grade every exercise |
| `npm run watch 3` | Re-grade exercise 3 every time you save |
| `npm run verify-solutions` | Run the grader against the reference solutions (proves the tests are fair) |
| `npx playwright install chromium` | One-time: a browser for grading the Tailwind exercises from the terminal |

To start an exercise over: `git checkout -- exercises/03-list-state`.
While `npm run dev` is running, `http://localhost:5173/playground/` renders the
React set A components from your `exercises/` files so you can click around.
(For everything else, use the browser workshop's Preview tab.)

## Interview-style practice tips

- **Time-box the ★ problems.** Real rounds give 20–45 min. Aim for: Beginner
  15 min, Intermediate 25 min, Advanced 40 min. Warm-ups should take 5–15 min.
- **Talk out loud** while you code, as you would with an interviewer.
  Especially on #13 (why `memo` alone isn't enough) and #15 (explain each bug).
- **Read the failing test name, not the test file.** The test names are
  written as requirements. Treat `tests/` as the hidden grader, and only open it
  if you're truly stuck.
- Each brief ends with three collapsed sections. Open them in this order, and
  only as far as you need: **Hint** (a nudge), **Topics to read** (links to the
  relevant pages of the official React docs), **Full explainer** (the concepts
  behind the problem and how the solution works; spoilers).
- The terminal scoreboard is stored in `.progress.json` (git-ignored); the
  browser scoreboard in `localStorage`.

## Layout

```
exercises/   ← briefs + starter code (edit these in terminal mode)
tests/       ← the grader, shared by both modes
solutions/   ← reference solutions. ⚠️ Spoilers! Look only after you pass or give up.
web/         ← the browser workshop (UI, in-browser compiler and test runner)
playground/  ← renders your local exercises/ files (terminal mode)
scripts/     ← the terminal CLI (browser-check.js grades Tailwind exercises headlessly)
```

## Under the hood

- Terminal mode: **Vitest** + **jsdom** + **React Testing Library** + **user-event**.
- Browser mode: the editor code is compiled with **Sucrase** and the same test
  files run in a throw-away `<iframe>` against the real DOM, using a small
  harness (`web/runner/harness.js`) that provides Vitest's `describe` / `test` /
  `expect` / `vi` on top of `@vitest/expect`, `@vitest/spy` and
  `@sinonjs/fake-timers`.
- TypeScript exercises: `tests/ts.js` runs the TypeScript compiler (5.9, in
  Node for the CLI and inside the page in the browser) on your file plus small
  type-test snippets, with `strict` on and an exact `Equal<A, B>` check, so
  inferred types are verified precisely and `any` doesn't pass.
- Tailwind exercises: Tailwind v4's compiler runs in the page. Like
  Tailwind's real scanner, it reads your **source code** for class names (so a
  class built at runtime, `bg-${color}-600`, gets no CSS here either). The tests
  read `getComputedStyle` in a real browser, resize the frame to check
  breakpoints, and compare colors against Tailwind's own palette rendered on a
  hidden page (`tests/tw.js`). From the terminal, `scripts/browser-check.js`
  drives the same runner in headless Chromium through Playwright.
- Timer exercises (14–18) use fake timers, so they run instantly and
  also check that you **clean up**: no leaked or stacked timers.
- Tests import the code under test through the `@ex` alias (see
  `vite.config.js`): your files in terminal mode, the editor contents in the
  browser, and `solutions/` for `verify-solutions`.
