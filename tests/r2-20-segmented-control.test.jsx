import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SegmentedControl from '@ex/r2-20-segmented-control/SegmentedControl.jsx';

const OPTIONS = ['Day', 'Week', 'Month'];
const radio = (name) => screen.getByRole('radio', { name });
const checked = () => screen.getAllByRole('radio').filter((r) => r.getAttribute('aria-checked') === 'true').map((r) => r.textContent);

describe('20 · Refs to many elements: segmented control', () => {
  test('a labelled radiogroup; uncontrolled starts on the first option', () => {
    render(<SegmentedControl label="Range" options={OPTIONS} />);
    expect(screen.getByRole('radiogroup', { name: 'Range' })).toBeInTheDocument();
    expect(checked()).toEqual(['Day']);
    expect(screen.getAllByRole('radio').map((r) => r.tabIndex)).toEqual([0, -1, -1]);
  });

  test('clicking selects and reports', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<SegmentedControl label="Range" options={OPTIONS} onChange={onChange} />);
    await user.click(radio('Month'));
    expect(checked()).toEqual(['Month']);
    expect(onChange).toHaveBeenCalledWith('Month');
    expect(screen.getAllByRole('radio').map((r) => r.tabIndex)).toEqual([-1, -1, 0]);
  });

  test('arrows select and focus, wrapping in both directions', async () => {
    const user = userEvent.setup();
    render(<SegmentedControl label="Range" options={OPTIONS} />);
    await user.click(radio('Day'));
    await user.keyboard('{ArrowRight}');
    expect(checked()).toEqual(['Week']);
    expect(radio('Week')).toHaveFocus();
    await user.keyboard('{ArrowDown}{ArrowDown}');
    expect(checked()).toEqual(['Day']);
    await user.keyboard('{ArrowLeft}');
    expect(checked()).toEqual(['Month']);
    expect(radio('Month')).toHaveFocus();
    await user.keyboard('{ArrowUp}');
    expect(checked()).toEqual(['Week']);
  });

  test('Home and End jump to the first and last option', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<SegmentedControl label="Range" options={OPTIONS} onChange={onChange} />);
    await user.click(radio('Week'));
    await user.keyboard('{End}');
    expect(checked()).toEqual(['Month']);
    await user.keyboard('{Home}');
    expect(checked()).toEqual(['Day']);
    expect(radio('Day')).toHaveFocus();
    expect(onChange).toHaveBeenLastCalledWith('Day');
  });

  test('controlled: shows `value` and only changes when the parent does', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { rerender } = render(<SegmentedControl label="Range" options={OPTIONS} value="Week" onChange={onChange} />);
    expect(checked()).toEqual(['Week']);
    await user.click(radio('Month'));
    expect(onChange).toHaveBeenCalledWith('Month');
    expect(checked()).toEqual(['Week']);
    rerender(<SegmentedControl label="Range" options={OPTIONS} value="Month" onChange={onChange} />);
    expect(checked()).toEqual(['Month']);
  });

  test('controlled by a real parent', async () => {
    const user = userEvent.setup();
    function Parent() {
      const [range, setRange] = useState('Month');
      return <SegmentedControl label="Range" options={OPTIONS} value={range} onChange={setRange} />;
    }
    render(<Parent />);
    await user.click(radio('Month'));
    await user.keyboard('{ArrowRight}');
    expect(checked()).toEqual(['Day']);
  });
});
