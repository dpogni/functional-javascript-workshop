export type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'rect'; width: number; height: number }
  | { kind: 'triangle'; base: number; height: number };

export function area(shape: Shape): number {
  // Checking the discriminant (kind) narrows shape to one member per case.
  switch (shape.kind) {
    case 'circle':
      return Math.PI * shape.radius ** 2;
    case 'rect':
      return shape.width * shape.height;
    case 'triangle':
      return (shape.base * shape.height) / 2;
  }
}

export function describeValue(value: string | number | Date | null): string {
  if (typeof value === 'string') return `text "${value}"`;
  if (typeof value === 'number') return `number ${value.toFixed(2)}`;
  if (value instanceof Date) return `date ${value.toISOString().slice(0, 10)}`;
  return 'nothing'; // only null is left here
}
