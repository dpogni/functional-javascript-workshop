export type Payment =
  | { method: 'card'; last4: string }
  | { method: 'paypal'; email: string }
  | { method: 'bank'; iban: string }
  | { method: 'crypto'; wallet: string };

// Only `never` can be passed in: calls compile only when every case is handled.
export function assertNever(value: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(value)}`);
}

export function describePayment(payment: Payment): string {
  switch (payment.method) {
    case 'card':
      return `Card ending ${payment.last4}`;
    case 'paypal':
      return `PayPal (${payment.email})`;
    case 'bank':
      return `Bank transfer ${payment.iban.slice(-4)}`;
    case 'crypto':
      return `Crypto wallet ${payment.wallet.slice(0, 6)}…`;
    default:
      return assertNever(payment);
  }
}

export function feePercent(payment: Payment): number {
  switch (payment.method) {
    case 'card':
      return 2.9;
    case 'paypal':
      return 3.4;
    case 'bank':
      return 0;
    case 'crypto':
      return 1.5;
    default:
      return assertNever(payment);
  }
}
