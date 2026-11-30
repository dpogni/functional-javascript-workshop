import type { ComponentPropsWithoutRef, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'danger';

// Everything a native <button> accepts, plus our own props.
export type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  icon?: ReactNode;
};

export function Button({ variant = 'primary', size = 'md', icon, children, type = 'button', ...rest }: ButtonProps) {
  return (
    <button type={type} data-variant={variant} data-size={size} {...rest}>
      {icon}
      {children}
    </button>
  );
}

export type BadgeProps = {
  tone: 'info' | 'success' | 'warning';
  children: ReactNode;
};

export function Badge({ tone, children }: BadgeProps) {
  return <span data-tone={tone}>{children}</span>;
}

export type CardProps = {
  title: string;
  footer?: ReactNode;
  children: ReactNode;
};

export function Card({ title, footer, children }: CardProps) {
  return (
    <section>
      <h2>{title}</h2>
      <div>{children}</div>
      {footer && <footer>{footer}</footer>}
    </section>
  );
}
