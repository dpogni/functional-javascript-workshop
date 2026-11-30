import { useState } from 'react';

export default function QuantityStepper({ initial = 1, min = 1, max = 10 }) {
  const [quantity, setQuantity] = useState(initial);

  return (
    <div>
      <button
        aria-label="Decrease quantity"
        disabled={quantity <= min}
        onClick={() => setQuantity((q) => Math.max(min, q - 1))}
      >
        −
      </button>
      <span data-testid="quantity">{quantity}</span>
      <button
        aria-label="Increase quantity"
        disabled={quantity >= max}
        onClick={() => setQuantity((q) => Math.min(max, q + 1))}
      >
        +
      </button>
      <button onClick={() => setQuantity(initial)}>Reset</button>
    </div>
  );
}
