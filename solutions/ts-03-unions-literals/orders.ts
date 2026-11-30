export const STATUSES = ['pending', 'paid', 'shipped', 'delivered', 'cancelled'] as const;

// One list, used both at runtime and as a type.
export type OrderStatus = (typeof STATUSES)[number];

export type Order = {
  id: string;
  status: OrderStatus;
  lines: [string, number][];
};

export function canCancel(status: OrderStatus): boolean {
  return status === 'pending' || status === 'paid';
}

export function nextStatus(status: OrderStatus): OrderStatus | null {
  switch (status) {
    case 'pending':
      return 'paid';
    case 'paid':
      return 'shipped';
    case 'shipped':
      return 'delivered';
    default:
      return null;
  }
}

export function parseLine(line: string): [string, number] {
  const [sku, qty] = line.split(':');
  return [sku, Number(qty)];
}

export function summarize(order: Order): string {
  const items = order.lines.reduce((sum, [, qty]) => sum + qty, 0);
  return `Order ${order.id}: ${items} item(s), ${order.status}`;
}
