import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CommandInput from '@ex/r2-19-command-history/CommandInput.jsx';

const input = () => screen.getByLabelText('Command');
const history = () => within(screen.getByRole('list', { name: 'History' })).queryAllByRole('listitem').map((li) => li.textContent);

async function setup(commands = []) {
  const user = userEvent.setup();
  const onRun = vi.fn();
  render(<CommandInput onRun={onRun} />);
  for (const c of commands) await user.type(input(), `${c}{Enter}`);
  return { user, onRun };
}

describe('19 · Keyboard events: command history', () => {
  test('Enter runs the trimmed command, records it and clears the input', async () => {
    const { user, onRun } = await setup();
    await user.type(input(), '  git status  {Enter}');
    expect(onRun).toHaveBeenCalledWith('git status');
    expect(history()).toEqual(['git status']);
    expect(input()).toHaveValue('');
  });

  test('blank input runs nothing', async () => {
    const { user, onRun } = await setup();
    await user.type(input(), '   {Enter}');
    expect(onRun).not.toHaveBeenCalled();
    expect(history()).toEqual([]);
  });

  test('ArrowUp walks back through history, stopping at the oldest', async () => {
    const { user } = await setup(['ls', 'cd src', 'npm test']);
    await user.keyboard('{ArrowUp}');
    expect(input()).toHaveValue('npm test');
    await user.keyboard('{ArrowUp}');
    expect(input()).toHaveValue('cd src');
    await user.keyboard('{ArrowUp}{ArrowUp}{ArrowUp}');
    expect(input()).toHaveValue('ls');
  });

  test('ArrowDown walks forward; past the newest it clears', async () => {
    const { user } = await setup(['ls', 'cd src']);
    await user.keyboard('{ArrowUp}{ArrowUp}');
    expect(input()).toHaveValue('ls');
    await user.keyboard('{ArrowDown}');
    expect(input()).toHaveValue('cd src');
    await user.keyboard('{ArrowDown}');
    expect(input()).toHaveValue('');
  });

  test('arrow keys do nothing with an empty history', async () => {
    const { user } = await setup();
    await user.click(input());
    await user.keyboard('{ArrowUp}{ArrowDown}');
    expect(input()).toHaveValue('');
  });

  test('running a recalled command adds it again and resets the position', async () => {
    const { user, onRun } = await setup(['ls', 'pwd']);
    await user.keyboard('{ArrowUp}{ArrowUp}{Enter}');
    expect(onRun).toHaveBeenLastCalledWith('ls');
    expect(history()).toEqual(['ls', 'pwd', 'ls']);
    await user.keyboard('{ArrowUp}');
    expect(input()).toHaveValue('ls');
  });

  test('Escape clears the input and resets the position', async () => {
    const { user } = await setup(['ls', 'pwd']);
    await user.keyboard('{ArrowUp}{ArrowUp}{Escape}');
    expect(input()).toHaveValue('');
    await user.keyboard('{ArrowUp}');
    expect(input()).toHaveValue('pwd');
  });
});
