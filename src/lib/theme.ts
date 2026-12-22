/**
 * Flips the `dark` class on <html> and remembers the choice.
 * The class is the single source of truth; the pre-paint script in
 * BaseLayout sets it before first render.
 */
export function toggleTheme(): 'dark' | 'light' {
  const root = document.documentElement;
  const next = root.classList.contains('dark') ? 'light' : 'dark';

  root.classList.toggle('dark', next === 'dark');

  try {
    localStorage.setItem('theme', next);
  } catch {
    // Private browsing: the toggle still applies for this page view.
  }

  return next;
}
