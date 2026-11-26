import { useEffect, useState } from 'react';
import { loadSettings, saveSettings } from './settingsStore.js';

// PR #482 · "Settings panel that remembers your choices" (reviewed and fixed)

const ROWS = ['Notifications', 'Font size', 'Theme'];

export default function SettingsPanel() {
  // Pass the function, don't call it: React runs it on the first render only.
  const [settings, setSettings] = useState(loadSettings);
  const [search, setSearch] = useState('');

  // Persist after the settings change, not on every render.
  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  // New object; never write into the current state object.
  const update = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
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
