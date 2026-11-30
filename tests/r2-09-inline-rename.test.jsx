import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EditableTitle from '@ex/r2-09-inline-rename/EditableTitle.jsx';

const rename = () => screen.getByRole('button', { name: 'Rename' });
const input = () => screen.getByLabelText('Title');
const heading = () => screen.getByRole('heading', { level: 2 });

function setup() {
  const user = userEvent.setup();
  const onSave = vi.fn();
  render(<EditableTitle initialTitle="Q3 roadmap" onSave={onSave} />);
  return { user, onSave };
}

describe('9 · useRef + useEffect: inline rename', () => {
  test('shows the title and a Rename button, without taking focus', () => {
    setup();
    expect(heading()).toHaveTextContent('Q3 roadmap');
    expect(rename()).not.toHaveFocus();
  });

  test('Rename shows a focused input with all text selected', async () => {
    const { user } = setup();
    await user.click(rename());
    expect(input()).toHaveValue('Q3 roadmap');
    expect(input()).toHaveFocus();
    expect(input().selectionStart).toBe(0);
    expect(input().selectionEnd).toBe('Q3 roadmap'.length);
  });

  test('Enter saves the trimmed title and returns focus to Rename', async () => {
    const { user, onSave } = setup();
    await user.click(rename());
    await user.keyboard('  Q4 plan  {Enter}');
    expect(heading()).toHaveTextContent('Q4 plan');
    expect(onSave).toHaveBeenCalledWith('Q4 plan');
    expect(rename()).toHaveFocus();
  });

  test('Escape cancels and returns focus to Rename', async () => {
    const { user, onSave } = setup();
    await user.click(rename());
    await user.keyboard('Something else{Escape}');
    expect(heading()).toHaveTextContent('Q3 roadmap');
    expect(onSave).not.toHaveBeenCalled();
    expect(rename()).toHaveFocus();
  });

  test('an empty title cancels instead of saving', async () => {
    const { user, onSave } = setup();
    await user.click(rename());
    await user.clear(input());
    await user.keyboard('   {Enter}');
    expect(heading()).toHaveTextContent('Q3 roadmap');
    expect(onSave).not.toHaveBeenCalled();
  });

  test('renaming again starts from the current title', async () => {
    const { user } = setup();
    await user.click(rename());
    await user.keyboard('First{Enter}');
    await user.click(rename());
    expect(input()).toHaveValue('First');
  });
});
