import { cn } from './cn.js';

// Every class is written out in full, so Tailwind's scanner can find it.
// Never build class names from pieces (`bg-${color}-600`): the scanner reads
// source code, not the running app, so those classes are never generated.

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-md font-medium ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ' +
  'disabled:cursor-not-allowed disabled:opacity-50';

const VARIANTS = {
  primary: 'bg-indigo-600 text-white enabled:hover:bg-indigo-700',
  secondary: 'border border-slate-300 bg-white text-slate-900 enabled:hover:bg-slate-50',
  danger: 'bg-red-600 text-white enabled:hover:bg-red-700',
  ghost: 'bg-transparent text-slate-700 enabled:hover:bg-slate-100',
};

const SIZES = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
};

export default function Button({ variant = 'primary', size = 'md', className, type = 'button', ...props }) {
  // cn = clsx + tailwind-merge: the caller's className comes last and wins conflicts.
  return <button type={type} className={cn(BASE, VARIANTS[variant], SIZES[size], className)} {...props} />;
}
