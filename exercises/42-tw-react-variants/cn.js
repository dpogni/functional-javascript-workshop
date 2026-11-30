// The usual helper in Tailwind + React codebases (shadcn/ui popularised it).
// clsx: joins class names and drops falsy ones, e.g. cn(base, isOn && on, { [extra]: hasExtra })
// twMerge: resolves Tailwind conflicts so the LAST one wins (two padding classes → the later one stays)
// You don't need to change this file.
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
