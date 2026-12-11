import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CheckboxTree from '@ex/rec-26-checkbox-tree/CheckboxTree.jsx';

const options = () => [
  {
    id: 'food',
    label: 'Food',
    children: [
      { id: 'fruit', label: 'Fruit', children: [{ id: 'apple', label: 'Apple' }, { id: 'banana', label: 'Banana' }, { id: 'cherry', label: 'Cherry' }] },
      {
        id: 'veg',
        label: 'Vegetables',
        children: [
          { id: 'carrot', label: 'Carrot' },
          { id: 'greens', label: 'Leafy greens', children: [{ id: 'kale', label: 'Kale' }, { id: 'spinach', label: 'Spinach' }] },
        ],
      },
    ],
  },
  { id: 'drinks', label: 'Drinks', children: [{ id: 'coffee', label: 'Coffee' }, { id: 'tea', label: 'Tea' }] },
  { id: 'water', label: 'Water' },
];

const box = (label) => screen.getByRole('checkbox', { name: label });
const state = (label) => {
  const el = box(label);
  return el.indeterminate ? 'some' : el.checked ? 'all' : 'none';
};

describe('26 · Nested checkboxes', () => {
  test('renders every option at every depth as a checkbox', () => {
    render(<CheckboxTree options={options()} />);
    for (const label of ['Food', 'Fruit', 'Apple', 'Vegetables', 'Leafy greens', 'Spinach', 'Drinks', 'Tea', 'Water']) {
      expect(box(label)).toBeInTheDocument();
    }
    expect(screen.getAllByRole('checkbox')).toHaveLength(14);
    expect(screen.getAllByRole('checkbox').every((el) => !el.checked && !el.indeterminate)).toBe(true);
  });

  test('defaultSelected: parents are derived from their leaves', () => {
    render(<CheckboxTree options={options()} defaultSelected={['apple', 'banana', 'cherry', 'kale', 'coffee', 'tea']} />);
    expect(state('Apple')).toBe('all');
    expect(state('Fruit')).toBe('all');
    expect(state('Leafy greens')).toBe('some');
    expect(state('Vegetables')).toBe('some');
    expect(state('Food')).toBe('some');
    expect(state('Drinks')).toBe('all');
    expect(state('Water')).toBe('none');
    expect(box('Food').checked).toBe(false);
  });

  test('clicking a leaf toggles it and updates every ancestor', async () => {
    const user = userEvent.setup();
    render(<CheckboxTree options={options()} />);
    await user.click(box('Spinach'));
    expect(state('Spinach')).toBe('all');
    expect(state('Leafy greens')).toBe('some');
    expect(state('Vegetables')).toBe('some');
    expect(state('Food')).toBe('some');
    await user.click(box('Kale'));
    expect(state('Leafy greens')).toBe('all');
    expect(state('Vegetables')).toBe('some');
    await user.click(box('Carrot'));
    expect(state('Vegetables')).toBe('all');
    await user.click(box('Spinach'));
    expect(state('Spinach')).toBe('none');
    expect(state('Leafy greens')).toBe('some');
    expect(state('Vegetables')).toBe('some');
  });

  test('clicking an unchecked or indeterminate parent selects all its leaves', async () => {
    const user = userEvent.setup();
    render(<CheckboxTree options={options()} defaultSelected={['kale']} />);
    await user.click(box('Vegetables'));
    for (const label of ['Vegetables', 'Carrot', 'Leafy greens', 'Kale', 'Spinach']) expect(state(label)).toBe('all');
    await user.click(box('Drinks'));
    expect(state('Coffee')).toBe('all');
    expect(state('Tea')).toBe('all');
  });

  test('clicking a fully checked parent clears all its leaves', async () => {
    const user = userEvent.setup();
    render(<CheckboxTree options={options()} defaultSelected={['apple', 'banana', 'cherry', 'carrot', 'kale', 'spinach']} />);
    expect(state('Food')).toBe('all');
    await user.click(box('Food'));
    for (const label of ['Food', 'Fruit', 'Apple', 'Vegetables', 'Leafy greens', 'Spinach']) expect(state(label)).toBe('none');
  });

  test('onChange gets the selected leaf ids, in tree order', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<CheckboxTree options={options()} onChange={onChange} />);
    await user.click(box('Water'));
    expect(onChange).toHaveBeenLastCalledWith(['water']);
    await user.click(box('Leafy greens'));
    expect(onChange).toHaveBeenLastCalledWith(['kale', 'spinach', 'water']);
    await user.click(box('Apple'));
    expect(onChange).toHaveBeenLastCalledWith(['apple', 'kale', 'spinach', 'water']);
    await user.click(box('Food'));
    expect(onChange).toHaveBeenLastCalledWith(['apple', 'banana', 'cherry', 'carrot', 'kale', 'spinach', 'water']);
    await user.click(box('Food'));
    expect(onChange).toHaveBeenLastCalledWith(['water']);
    expect(onChange).toHaveBeenCalledTimes(5);
  });

  test('works without onChange', async () => {
    const user = userEvent.setup();
    render(<CheckboxTree options={options()} />);
    await user.click(box('Tea'));
    expect(state('Drinks')).toBe('some');
  });
});
