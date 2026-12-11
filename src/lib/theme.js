const STORAGE_KEY = 'rakesh-portfolio-theme';

/**
 * Read the saved theme safely inside try/catch, falling back to system
 * preference and defaulting to dark.
 * @returns {'dark' | 'light'}
 */
export function getInitialTheme() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // localStorage may be blocked in private browsing or strict security modes
  }

  if (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: light)').matches
  ) {
    return 'light';
  }

  return 'dark';
}

/**
 * Apply the theme attribute to <html> and persist safely.
 * @param {'dark' | 'light'} theme
 */
export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors so the toggle keeps working in memory
  }
}
