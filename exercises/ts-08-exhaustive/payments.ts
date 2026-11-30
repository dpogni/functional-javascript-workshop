// TODO: add the crypto method and make both switches exhaustive (see README.md).

export type Payment =
  | { method: 'card'; last4: string }
  | { method: 'paypal'; email: string }
  | { method: 'bank'; iban: string };

export function describePayment(payment: Payment): string {
  switch (payment.method) {
    case 'card':
      return `Card ending ${payment.last4}`;
    case 'paypal':
      return `PayPal (${payment.email})`;
    case 'bank':
      return `Bank transfer ${payment.iban.slice(-4)}`;
    default:
      return 'Other';
  }
}

export function feePercent(payment: Payment): number {
  switch (payment.method) {
    case 'card':
      return 2.9;
    case 'paypal':
      return 3.4;
    default:
      return 0;
  }
}
