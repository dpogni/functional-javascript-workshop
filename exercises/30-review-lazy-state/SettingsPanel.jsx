import { useState } from 'react';
import { loadSettings, saveSettings } from './settingsStore.js';

// PR #482 · "Settings panel that remembers your choices"
// Review this code: add a `// REVIEW:` comment for each problem, then fix it.

const ROWS = ['Notifications', 'Font size', 'Theme'];

export default function SettingsPanel() {
  const [settings, setSettings] = useState(loadSettings());
  const [search, setSearch] = useState('');

  // Persist, so the settings survive a reload.
  saveSettings(settings);

  const update = (key, value) => {
    settings[key] = value;
    setSettings({ ...settings });
  };

  const q = search.trim().toLowerCase();
  const visible = ROWS.filter((row) => row.toLowerCase().includes(q));

  return (
    <section>
      <h1>Settings</h1>
      <label>
        Search settings <input value={search} onChange={(e) => setSearch(e.target.value)} />
      </label>
      <ul>
        {visible.includes('Notifications') && (
          <li>
            <label>
              <input
                type="checkbox"
                checked={settings.notifications}
                onChange={(e) => update('notifications', e.target.checked)}
              />{' '}
              Notifications
            </label>
          </li>
        )}
        {visible.includes('Font size') && (
          <li>
            <label>
              Font size{' '}
              <input
                type="number"
                min="10"
                max="32"
                value={settings.fontSize}
                onChange={(e) => update('fontSize', Number(e.target.value))}
              />
            </label>
          </li>
        )}
        {visible.includes('Theme') && (
          <li>
            <button onClick={() => update('theme', settings.theme === 'light' ? 'dark' : 'light')}>
              Theme: {settings.theme}
            </button>
          </li>
        )}
      </ul>
    </section>
  );
}
