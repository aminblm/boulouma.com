import { useEffect, useMemo, useRef, useState } from 'react';
import { SearchIcon } from 'lucide-react';

import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { toggleTheme } from '@/lib/theme';
import { cn } from '@/lib/utils';

export interface PaletteItem {
  id: string;
  label: string;
  hint?: string;
  group: string;
  href?: string;
  action?: 'toggle-theme' | 'copy-email';
}

interface Props {
  items: PaletteItem[];
  email: string;
}

const GROUP_ORDER = ['Navigate', 'Writing', 'Projects', 'Actions'];

const SHORTCUTS = [
  ['⌘K / Ctrl+K', 'Open the command palette'],
  ['?', 'Show keyboard shortcuts'],
  ['g h', 'Go home'],
  ['g w', 'Go to writing'],
  ['g p', 'Go to projects'],
  ['g a', 'Go to about'],
  ['t', 'Toggle the colour theme'],
  ['esc', 'Close a dialog'],
];

export default function CommandPalette({ items, email }: Props) {
  const [open, setOpen] = useState(false);
  const [keysOpen, setKeysOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const pendingG = useRef(0);
  const listRef = useRef<HTMLUListElement>(null);

  const ordered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? items.filter((item) =>
          `${item.group} ${item.label} ${item.hint ?? ''}`.toLowerCase().includes(q),
        )
      : items;

    return [...filtered].sort(
      (a, b) => GROUP_ORDER.indexOf(a.group) - GROUP_ORDER.indexOf(b.group),
    );
  }, [items, query]);

  const grouped = useMemo(() => {
    const map = new Map<string, PaletteItem[]>();
    for (const item of ordered) {
      const list = map.get(item.group) ?? [];
      list.push(item);
      map.set(item.group, list);
    }
    return [...map.entries()];
  }, [ordered]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActive(0);
    }
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    listRef.current
      ?.querySelector('[data-active="true"]')
      ?.scrollIntoView({ block: 'nearest' });
  }, [active, ordered]);

  useEffect(() => {
    function isTyping(target: EventTarget | null) {
      const el = target as HTMLElement | null;
      if (!el) return false;
      return el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable;
    }

    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((value) => !value);
        return;
      }

      if (isTyping(event.target)) return;

      if (event.key === '?') {
        event.preventDefault();
        setKeysOpen(true);
        return;
      }

      if (event.key === 't') {
        toggleTheme();
        return;
      }

      if (event.key === 'g') {
        pendingG.current = Date.now();
        return;
      }

      if (pendingG.current && Date.now() - pendingG.current < 1200) {
        const routes: Record<string, string> = {
          h: '/',
          w: '/writing',
          p: '/projects',
          a: '/about',
        };
        const target = routes[event.key.toLowerCase()];
        if (target) {
          event.preventDefault();
          pendingG.current = 0;
          window.location.assign(target);
        }
      }
    }

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  function run(item: PaletteItem) {
    if (item.action === 'copy-email') {
      navigator.clipboard?.writeText(email).catch(() => {
        // Clipboard unavailable: fall back to selecting nothing; mailto is in the footer.
      });
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
      return;
    }

    setOpen(false);

    if (item.action === 'toggle-theme') {
      toggleTheme();
      return;
    }

    if (item.href) {
      window.location.assign(item.href);
    }
  }

  function onInputKey(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((index) => Math.min(index + 1, ordered.length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((index) => Math.max(index - 1, 0));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const item = ordered[active];
      if (item) run(item);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open command palette"
        className="inline-flex h-8 items-center gap-2 rounded-md px-2 font-mono text-[0.6875rem] text-muted transition-colors hover:bg-accent-soft hover:text-accent"
      >
        <SearchIcon className="size-3.5" />
        <span className="hidden sm:inline">search</span>
        <kbd className="kbd hidden sm:inline-block">⌘K</kbd>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent showClose={false} className="p-0" aria-describedby={undefined}>
          <DialogTitle className="sr-only">Command palette</DialogTitle>

          <div className="flex items-center gap-3 border-b border-border px-4 py-3">
            <span className="font-mono text-sm text-accent">&gt;</span>
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={onInputKey}
              placeholder="type a command or search…"
              aria-label="Search commands"
              className="w-full bg-transparent font-mono text-sm outline-none placeholder:text-muted/70"
            />
          </div>

          <ul ref={listRef} className="max-h-[50vh] overflow-y-auto py-2" role="listbox">
            {grouped.length === 0 && (
              <li className="px-4 py-6 font-mono text-xs text-muted">
                no matches for <span className="text-foreground">"{query}"</span>
              </li>
            )}

            {grouped.map(([group, groupItems]) => (
              <li key={group}>
                <p className="px-4 pt-3 pb-1 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted">
                  {group}
                </p>
                <ul>
                  {groupItems.map((item) => {
                    const index = ordered.indexOf(item);
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          data-active={index === active}
                          onMouseEnter={() => setActive(index)}
                          onClick={() => run(item)}
                          className={cn(
                            'flex w-full items-baseline justify-between gap-4 px-4 py-2 text-left font-mono text-[0.8125rem] transition-colors',
                            index === active
                              ? 'bg-accent-soft text-accent'
                              : 'text-foreground hover:bg-accent-soft/50',
                          )}
                        >
                          <span className="truncate">{item.label}</span>
                          {item.hint && (
                            <span className="shrink-0 text-[0.6875rem] text-muted">{item.hint}</span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between border-t border-border px-4 py-2 font-mono text-[0.625rem] text-muted">
            <span>
              <span className="text-foreground">↑↓</span> navigate ·{' '}
              <span className="text-foreground">↵</span> select ·{' '}
              <span className="text-foreground">esc</span> close
            </span>
            {copied && <span className="text-accent">email copied ✓</span>}
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={keysOpen} onOpenChange={setKeysOpen}>
        <DialogContent aria-describedby={undefined}>
          <div className="border-b border-border px-5 py-3">
            <DialogTitle>
              <span className="text-accent">?</span> keyboard shortcuts
            </DialogTitle>
          </div>
          <dl className="grid gap-2 px-5 py-4 font-mono text-xs">
            {SHORTCUTS.map(([keys, description]) => (
              <div key={keys} className="flex items-baseline justify-between gap-4">
                <dt className="shrink-0 text-foreground">
                  {keys.split(' ').map((key, index) => (
                    <span key={`${key}-${index}`}>
                      {index > 0 && ' '}
                      <kbd className="kbd">{key}</kbd>
                    </span>
                  ))}
                </dt>
                <dd className="text-right text-muted">{description}</dd>
              </div>
            ))}
          </dl>
        </DialogContent>
      </Dialog>
    </>
  );
}
