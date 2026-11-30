import { cn } from './cn.js';

// A teammate's first attempt. In DevTools the class attribute looks right
// (an indigo background, a hover color, padding), yet the button shows up
// unstyled. Find out why (see README.md), then finish the component.

const COLORS = { primary: 'indigo', danger: 'red' };
const PADDING = { sm: 3, md: 4, lg: 6 };

export default function Button({ variant = 'primary', size = 'md', className, ...props }) {
  const color = COLORS[variant];
  return (
    <button
      className={`bg-${color}-600 hover:bg-${color}-700 px-${PADDING[size]} text-white ${className}`}
      {...props}
    />
  );
}
