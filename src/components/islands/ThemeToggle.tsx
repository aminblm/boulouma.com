import { MoonIcon, SunIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { toggleTheme } from '@/lib/theme';

/**
 * No React state: the `dark` class on <html> is the single source of truth,
 * set before paint by the inline script in BaseLayout. Icons switch by CSS,
 * so there is nothing to hydrate and nothing to flash.
 */
export default function ThemeToggle() {
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => toggleTheme()}
      aria-label="Toggle colour theme"
      title="Toggle colour theme (t)"
      className="size-8"
    >
      <SunIcon className="size-4 dark:hidden" />
      <MoonIcon className="hidden size-4 dark:block" />
    </Button>
  );
}
