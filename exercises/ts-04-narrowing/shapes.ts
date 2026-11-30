// TODO: replace the loose Shape type with a discriminated union, and type
// describeValue() (see README.md). This file doesn't compile yet.

export type Shape = {
  kind: string;
  radius?: number;
  width?: number;
  height?: number;
  base?: number;
};

export function area(shape: Shape): number {
  if (shape.kind === 'circle') return Math.PI * shape.radius ** 2;
  if (shape.kind === 'rect') return shape.width * shape.height;
  return (shape.base * shape.height) / 2;
}

export function describeValue(value) {
  if (typeof value === 'string') return `text "${value}"`;
  if (typeof value === 'number') return `number ${value.toFixed(2)}`;
  if (value instanceof Date) return `date ${value.toISOString().slice(0, 10)}`;
  return 'nothing';
}
