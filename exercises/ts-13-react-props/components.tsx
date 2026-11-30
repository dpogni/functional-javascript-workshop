// TODO: type these components' props (see README.md).

export function Button({ variant = 'primary', size = 'md', icon, children, type = 'button', ...rest }) {
  return (
    <button type={type} data-variant={variant} data-size={size} {...rest}>
      {icon}
      {children}
    </button>
  );
}

export function Badge({ tone, children }) {
  return <span data-tone={tone}>{children}</span>;
}

export function Card({ title, footer, children }) {
  return (
    <section>
      <h2>{title}</h2>
      <div>{children}</div>
      {footer && <footer>{footer}</footer>}
    </section>
  );
}
