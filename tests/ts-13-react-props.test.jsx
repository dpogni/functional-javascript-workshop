import { render, screen, fireEvent, renderHook, act } from '@testing-library/react';
import { Button, Badge, Card } from '@ex/ts-13-react-props/components.tsx';
import { typeChecker } from './ts.js';

const { fileCompiles, compiles, code, rawCode } = typeChecker('ts-13-react-props', 'components.tsx');

describe('13 · Typing props: Button, Badge, Card', () => {
  test('your file compiles under strict mode', () => fileCompiles());
  test('Button accepts native button props, typed', () =>
    compiles(`
      import { Button } from './components';
      const a = <Button onClick={(e) => { const el: HTMLButtonElement = e.currentTarget; }} disabled aria-label="Save" type="submit">Save</Button>;
      const b = <Button variant="danger" size="sm" icon={<span>!</span>}>Delete</Button>;
      // @ts-expect-error not a variant
      const c = <Button variant="link">x</Button>;
      // @ts-expect-error not a size
      const d = <Button size="xl">x</Button>;
      // @ts-expect-error buttons don't have href
      const e = <Button href="/x">x</Button>;
    `)
  );

  test('ButtonVariant and ButtonProps are exported', () =>
    compiles(`
      import type { ButtonVariant, ButtonProps } from './components';
      type _1 = Expect<Equal<ButtonVariant, 'primary' | 'secondary' | 'danger'>>;
      type _2 = Expect<Equal<ButtonProps['variant'], ButtonVariant | undefined>>;
      type _3 = Expect<Equal<ButtonProps['size'], 'sm' | 'md' | 'lg' | undefined>>;
    `)
  );

  test('Badge requires tone and children', () =>
    compiles(`
      import { Badge } from './components';
      const a = <Badge tone="success">Paid</Badge>;
      // @ts-expect-error children are required
      const b = <Badge tone="info" />;
      // @ts-expect-error tone is required
      const c = <Badge>New</Badge>;
      // @ts-expect-error not a tone
      const d = <Badge tone="danger">x</Badge>;
    `)
  );

  test('Card: string title, optional footer, required children', () =>
    compiles(`
      import { Card } from './components';
      const a = <Card title="Usage">body</Card>;
      const b = <Card title="Usage" footer={<a href="/x">More</a>}>body</Card>;
      // @ts-expect-error title must be a string
      const c = <Card title={1}>body</Card>;
      // @ts-expect-error children are required
      const d = <Card title="x" />;
    `)
  );

  test('the components still render', () => {
    const onClick = vi.fn();
    render(
      <>
        <Button onClick={onClick}>Save</Button>
        <Badge tone="info">New</Badge>
        <Card title="Usage" footer="Updated today">42 calls</Card>
      </>
    );
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveAttribute('data-variant', 'primary');
    expect(button).toHaveAttribute('data-size', 'md');
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getByText('New')).toHaveAttribute('data-tone', 'info');
    expect(screen.getByRole('heading', { name: 'Usage' })).toBeInTheDocument();
    expect(screen.getByText('Updated today')).toBeInTheDocument();
  });
});
