import { MoonIcon, SunIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';

/**
 * No React state: the `dark` class on <html> is the single source of truth,
 * set before paint by the inline script in BaseLayout. Icons switch by CSS,
 * so there is nothing to hydrate and nothing to flash.
 */
export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.classList.contains('dark') ? 'light' : 'dark';
    root.classList.toggle('dark', next === 'dark');

    try {
      localStorage.setItem('theme', next);
    } catch {
      // Private browsing: the toggle still works for this page view.
    }
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggle}
      aria-label="Toggle colour theme"
      title="Toggle colour theme"
    >
      <SunIcon className="dark:hidden" />
      <MoonIcon className="hidden dark:block" />
    </Button>
  );
}
