'use client';

import { useSyncExternalStore } from 'react';
import { defaultTheme, themeIds, type Theme } from '../theme';

const system = '(prefers-color-scheme: dark)';
const changed = 'portfolio-theme-change';

function readTheme(): Theme {
  const active = document.documentElement.dataset.theme;
  return themeIds.find((theme) => theme === active) ??
    (window.matchMedia(system).matches ? 'night' : defaultTheme);
}

function subscribe(update: () => void) {
  const media = window.matchMedia(system);
  function syncStorage(event: StorageEvent) {
    if (event.key !== 'portfolio-theme' && event.key !== null) return;
    if (themeIds.some((theme) => theme === event.newValue)) {
      document.documentElement.dataset.theme = event.newValue!;
    } else {
      delete document.documentElement.dataset.theme;
    }
    update();
  }
  media.addEventListener('change', update);
  window.addEventListener(changed, update);
  window.addEventListener('storage', syncStorage);
  return () => {
    media.removeEventListener('change', update);
    window.removeEventListener(changed, update);
    window.removeEventListener('storage', syncStorage);
  };
}

export function ThemeSwitcher() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => defaultTheme);
  return (
    <label className="theme-picker micro">
      <span>Theme</span>
      <select value={theme} onChange={(event) => {
        const value = event.currentTarget.value as Theme;
        document.documentElement.dataset.theme = value;
        try { localStorage.setItem('portfolio-theme', value); } catch { /* Still apply this visit. */ }
        window.dispatchEvent(new Event(changed));
      }}>
        <option value="daylight">Daylight</option>
        <option value="night">Night flight</option>
        <option value="chalkboard">Chalkboard</option>
        <option value="clay">Clay court</option>
      </select>
    </label>
  );
}
