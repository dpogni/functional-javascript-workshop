import { render, screen, fireEvent, renderHook, act } from '@testing-library/react';
import { List, Select } from '@ex/ts-17-generic-components/List.tsx';
import { typeChecker } from './ts.js';

const { fileCompiles, compiles, code, rawCode } = typeChecker('ts-17-generic-components', 'List.tsx');

describe('17 · Generic components: List & Select', () => {
  test('your file compiles under strict mode', () => fileCompiles());
  test('List infers the item type from items', () =>
    compiles(`
      import { List } from './List';
      type User = { id: number; name: string };
      const users: User[] = [];
      const a = <List items={users} getKey={(u) => u.id} renderItem={(u) => { type _1 = Expect<Equal<typeof u, User>>; return u.name; }} />;
      // @ts-expect-error typo in the property name
      const b = <List items={users} getKey={(u) => u.id} renderItem={(u) => u.nmae} />;
      // @ts-expect-error keys must be strings or numbers
      const c = <List items={users} getKey={(u) => u} renderItem={(u) => u.name} />;
    `)
  );

  test('ListProps and SelectProps are generic', () =>
    compiles(`
      import type { ListProps, SelectProps } from './List';
      import type { ReactNode } from 'react';
      type _1 = Expect<Equal<ListProps<number>['items'], readonly number[]>>;
      type _2 = Expect<Equal<ListProps<number>['renderItem'], (item: number, index: number) => ReactNode>>;
      type _3 = Expect<Equal<SelectProps<string>['value'], string | null>>;
      type _4 = Expect<Equal<SelectProps<string>['onChange'], (option: string) => void>>;
    `)
  );

  test('Select passes the typed option to onChange', () =>
    compiles(`
      import { Select } from './List';
      type Plan = { id: string; name: string; price: number };
      const plans: Plan[] = [];
      const a = (
        <Select
          label="Plan"
          options={plans}
          value={null}
          getLabel={(p) => p.name}
          getValue={(p) => p.id}
          onChange={(p) => { type _1 = Expect<Equal<typeof p, Plan>>; }}
        />
      );
      // @ts-expect-error value must be a Plan or null
      const b = <Select label="Plan" options={plans} value="pro" getLabel={(p) => p.name} getValue={(p) => p.id} onChange={() => {}} />;
    `)
  );

  test('no any', async () => {
    expect(await code()).not.toMatch(/\bany\b/);
  });

  test('List renders items, or the empty text', () => {
    const { rerender } = render(
      <List items={[{ id: 1, name: 'Ada' }, { id: 2, name: 'Grace' }]} getKey={(u) => u.id} renderItem={(u, i) => `${i + 1}. ${u.name}`} />
    );
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(['1. Ada', '2. Grace']);
    rerender(<List items={[]} getKey={() => 1} renderItem={() => null} />);
    expect(screen.getByText('Nothing here')).toBeInTheDocument();
  });

  test('Select calls onChange with the whole option', () => {
    const plans = [
      { id: 'free', name: 'Free' },
      { id: 'pro', name: 'Pro' },
    ];
    const onChange = vi.fn();
    render(<Select label="Plan" options={plans} value={plans[0]} getLabel={(p) => p.name} getValue={(p) => p.id} onChange={onChange} />);
    expect(screen.getByLabelText('Plan')).toHaveValue('free');
    fireEvent.change(screen.getByLabelText('Plan'), { target: { value: 'pro' } });
    expect(onChange).toHaveBeenCalledWith(plans[1]);
  });
});
