// TODO: use literal types, a derived union and a tuple (see README.md).

export const STATUSES = ['pending', 'paid', 'shipped', 'delivered', 'cancelled'];

export function canCancel(status) {
  return status === 'pending' || status === 'paid';
}

export function nextStatus(status) {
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

export function parseLine(line) {
  const [sku, qty] = line.split(':');
  return [sku, Number(qty)];
}

export function summarize(order) {
  const items = order.lines.reduce((sum, [, qty]) => sum + qty, 0);
  return `Order ${order.id}: ${items} item(s), ${order.status}`;
}
