export const themeIds = ['daylight', 'night', 'chalkboard', 'clay'] as const;
export type Theme = typeof themeIds[number];
export const defaultTheme: Theme = 'daylight';

// Set only an explicit preference before the stylesheet paints. CSS handles
// the system preference when there is no stored choice.
export const themeBootScript = `try {
  const theme = localStorage.getItem('portfolio-theme');
  if (${JSON.stringify(themeIds)}.includes(theme)) document.documentElement.dataset.theme = theme;
} catch {}`;
