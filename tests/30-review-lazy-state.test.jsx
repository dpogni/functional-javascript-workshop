import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SettingsPanel from '@ex/30-review-lazy-state/SettingsPanel.jsx';
import { getStoreStats, lastSaved, resetStore } from '@ex/30-review-lazy-state/settingsStore.js';

const search = () => screen.getByLabelText('Search settings');
const notifications = () => screen.getByLabelText('Notifications');
const fontSize = () => screen.getByLabelText('Font size');
const theme = () => screen.getByRole('button', { name: /^Theme:/ });

beforeEach(() => resetStore());

describe('30 · Code review: settings panel', () => {
  test('shows the saved settings', () => {
    resetStore({ theme: 'dark', fontSize: 20, notifications: false });
    render(<SettingsPanel />);
    expect(notifications()).not.toBeChecked();
    expect(fontSize()).toHaveValue(20);
    expect(theme()).toHaveTextContent('Theme: dark');
  });

  test('uses the defaults when nothing is saved', () => {
    render(<SettingsPanel />);
    expect(notifications()).toBeChecked();
    expect(fontSize()).toHaveValue(16);
    expect(theme()).toHaveTextContent('Theme: light');
  });

  test('changing a setting updates the panel', () => {
    render(<SettingsPanel />);
    fireEvent.click(notifications());
    expect(notifications()).not.toBeChecked();
    fireEvent.click(theme());
    expect(theme()).toHaveTextContent('Theme: dark');
    fireEvent.change(fontSize(), { target: { value: '18' } });
    expect(fontSize()).toHaveValue(18);
  });

  test('loads the saved settings once, however often the panel re-renders', async () => {
    const user = userEvent.setup();
    render(<SettingsPanel />);
    await user.type(search(), 'font');
    await user.clear(search());
    fireEvent.click(theme());
    expect(getStoreStats().loads).toBe(1);
  });

  test('saves the new settings whenever one changes', () => {
    render(<SettingsPanel />);
    fireEvent.change(fontSize(), { target: { value: '18' } });
    expect(lastSaved()).toEqual({ theme: 'light', fontSize: 18, notifications: true });
    fireEvent.click(notifications());
    expect(lastSaved()).toEqual({ theme: 'light', fontSize: 18, notifications: false });
  });

  test('does not save again when nothing changed', async () => {
    const user = userEvent.setup();
    render(<SettingsPanel />);
    const before = getStoreStats().saves;
    expect(before).toBeLessThanOrEqual(1);
    await user.type(search(), 'the');
    expect(getStoreStats().saves).toBe(before);
  });

  test('search filters the settings shown', async () => {
    const user = userEvent.setup();
    render(<SettingsPanel />);
    await user.type(search(), 'FONT');
    expect(fontSize()).toBeInTheDocument();
    expect(screen.queryByLabelText('Notifications')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^Theme:/ })).not.toBeInTheDocument();
  });
});
