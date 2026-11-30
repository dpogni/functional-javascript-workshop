import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import DropdownMenu from '@ex/r2-27-dropdown-menu/DropdownMenu.jsx';

const ITEMS = ['Rename', 'Duplicate', 'Delete'];
const trigger = () => screen.getByRole('button', { name: 'Actions' });
const menu = () => screen.queryByRole('menu');
const item = (name) => screen.getByRole('menuitem', { name });

function setup() {
  const user = userEvent.setup();
  const onSelect = vi.fn();
  render(
    <div>
      <DropdownMenu label="Actions" items={ITEMS} onSelect={onSelect} />
      <p>Somewhere else</p>
    </div>
  );
  return { user, onSelect };
}

describe('27 · Dropdown menu', () => {
  test('a closed menu button', () => {
    setup();
    expect(trigger()).toHaveAttribute('aria-haspopup', 'menu');
    expect(trigger()).toHaveAttribute('aria-expanded', 'false');
    expect(menu()).not.toBeInTheDocument();
  });

  test('opening shows the items and focuses the first; clicking again closes', async () => {
    const { user } = setup();
    await user.click(trigger());
    expect(trigger()).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getAllByRole('menuitem').map((b) => b.textContent)).toEqual(ITEMS);
    expect(item('Rename')).toHaveFocus();
    await user.click(trigger());
    expect(menu()).not.toBeInTheDocument();
  });

  test('arrows wrap; Home and End jump', async () => {
    const { user } = setup();
    await user.click(trigger());
    await user.keyboard('{ArrowDown}');
    expect(item('Duplicate')).toHaveFocus();
    await user.keyboard('{ArrowDown}{ArrowDown}');
    expect(item('Rename')).toHaveFocus();
    await user.keyboard('{ArrowUp}');
    expect(item('Delete')).toHaveFocus();
    await user.keyboard('{Home}');
    expect(item('Rename')).toHaveFocus();
    await user.keyboard('{End}');
    expect(item('Delete')).toHaveFocus();
  });

  test('Escape closes and returns focus to the trigger', async () => {
    const { user, onSelect } = setup();
    await user.click(trigger());
    await user.keyboard('{Escape}');
    expect(menu()).not.toBeInTheDocument();
    expect(trigger()).toHaveFocus();
    expect(onSelect).not.toHaveBeenCalled();
  });

  test('choosing an item selects it, closes and returns focus', async () => {
    const { user, onSelect } = setup();
    await user.click(trigger());
    await user.keyboard('{ArrowDown}{Enter}');
    expect(onSelect).toHaveBeenCalledWith('Duplicate');
    expect(menu()).not.toBeInTheDocument();
    expect(trigger()).toHaveFocus();
    await user.click(trigger());
    await user.click(item('Delete'));
    expect(onSelect).toHaveBeenLastCalledWith('Delete');
  });

  test('a press outside closes it; nothing listens while closed', async () => {
    const { user, onSelect } = setup();
    await user.click(trigger());
    fireEvent.mouseDown(screen.getByText('Somewhere else'));
    expect(menu()).not.toBeInTheDocument();
    const add = vi.spyOn(document, 'addEventListener');
    fireEvent.mouseDown(screen.getByText('Somewhere else'));
    expect(add).not.toHaveBeenCalled();
    expect(onSelect).not.toHaveBeenCalled();
  });

  test('cleans up its document listener when closed or unmounted', async () => {
    const user = userEvent.setup();
    const added = [];
    const removed = [];
    const realAdd = document.addEventListener.bind(document);
    const realRemove = document.removeEventListener.bind(document);
    vi.spyOn(document, 'addEventListener').mockImplementation((type, fn, ...rest) => {
      if (type === 'mousedown' || type === 'pointerdown' || type === 'click') added.push(fn);
      return realAdd(type, fn, ...rest);
    });
    vi.spyOn(document, 'removeEventListener').mockImplementation((type, fn, ...rest) => {
      if (type === 'mousedown' || type === 'pointerdown' || type === 'click') removed.push(fn);
      return realRemove(type, fn, ...rest);
    });
    const { unmount } = render(<DropdownMenu label="Actions" items={ITEMS} />);
    await user.click(trigger());
    await user.keyboard('{Escape}');
    await user.click(trigger());
    unmount();
    expect(added.length).toBeGreaterThan(0);
    expect(added.every((fn) => removed.includes(fn))).toBe(true);
  });
});
