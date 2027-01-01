const themeEvent = 'portfolio-theme-change';

export function subscribeToTheme(onChange: () => void) {
  window.addEventListener(themeEvent, onChange);
  return () => window.removeEventListener(themeEvent, onChange);
}

export function isDarkMode() {
  return document.documentElement.dataset.theme === 'dark';
}

export function changeTheme(dark: boolean) {
  const theme = dark ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem('portfolio-theme', theme);
  } catch {
    // The switch still works when browser storage is unavailable.
  }
  window.dispatchEvent(new Event(themeEvent));
}
