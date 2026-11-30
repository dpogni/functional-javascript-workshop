# 1 · Quantity stepper

**Stage:** 1 · State & props · **Level:** Beginner · **Topic:** Hooks & state · **File:** `QuantityStepper.jsx` · ★ Interview problem

**Builds on:** nothing: start here. **Set A twin:** #1 Counter with reset.  
**New here:** clamping a value between bounds while keeping every click, including several clicks React batches into one render.

The "add to cart" quantity control: minus, a number, plus. Small, but the
bounds and the batching are where people slip.

## Your task

`export default function QuantityStepper({ initial = 1, min = 1, max = 10 })`

- Shows the quantity in an element with `data-testid="quantity"`.
- A button with `aria-label="Decrease quantity"` and one with
  `aria-label="Increase quantity"` (their text can be `−` and `+`), and a
  **Reset** button that returns to `initial`.
- The quantity never leaves `min`…`max`. **Decrease** is `disabled` at `min`,
  **Increase** at `max`.
- Clicks batched into one render all count, but still respect the bounds:
  three increments batched together from 9 (with `max` 10) end at **10**.

## Check it

Press **▶ Run tests**, or `npm run check r2-1`.

<details><summary>Hint</summary>

`setQuantity((q) => Math.min(max, q + 1))`. The updater gets the latest
value even when several clicks are processed together, and clamping inside it
keeps every intermediate result in range.
</details>

<details><summary>Topics to read (official React docs)</summary>

- [State: a component's memory](https://react.dev/learn/state-a-components-memory)
- [Queueing a series of state updates](https://react.dev/learn/queueing-a-series-of-state-updates)
- [`useState` reference](https://react.dev/reference/react/useState)
</details>

<details><summary>Full explainer (spoilers)</summary>

**One solution**

```jsx
const [quantity, setQuantity] = useState(initial);
<button aria-label="Decrease quantity" disabled={quantity <= min}
        onClick={() => setQuantity((q) => Math.max(min, q - 1))}>−</button>
<span data-testid="quantity">{quantity}</span>
<button aria-label="Increase quantity" disabled={quantity >= max}
        onClick={() => setQuantity((q) => Math.min(max, q + 1))}>+</button>
<button onClick={() => setQuantity(initial)}>Reset</button>
```

**Why clamp inside the updater**

Batched clicks are processed one after another: 9 → 10 → 10 → 10. Clamping
in the updater keeps each step in range. `setQuantity(quantity + 1)` would
read the same stale `quantity` three times (ending at 10 here by luck, but
losing clicks elsewhere). Disabling the button isn't enough: it only updates
after the render, and a batch happens before it.

**Defence in depth**

The disabled state is for users (and screen readers announce it); the clamp
is for correctness. Interviewers like seeing both, as in Set A's counter.
</details>
