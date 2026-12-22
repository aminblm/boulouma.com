import { useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import { SearchIcon } from 'lucide-react';
import { navigate } from 'astro:transitions/client';

import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { fuzzyMatch, parseRecent } from '@/lib/palette';
import { toggleTheme } from '@/lib/theme';
import { cn } from '@/lib/utils';

export interface PaletteItem {
  id: string;
  label: string;
  hint?: string;
  group: string;
  href?: string;
  action?: 'toggle-theme' | 'copy-email' | 'print';
}

interface PaletteMatch {
  item: PaletteItem;
  indices: number[];
  score: number;
}

interface Props {
  items: PaletteItem[];
  email: string;
}

const GROUP_ORDER = ['Recent', 'Navigate', 'On this page', 'Writing', 'Projects', 'Actions'];

const RECENT_KEY = 'palette:recent';
const RECENT_LIMIT = 5;

const SHORTCUTS = [
  ['⌘K / Ctrl+K', 'Open the command palette'],
  ['/', 'Open the command palette'],
  ['?', 'Show keyboard shortcuts'],
  ['g h', 'Go home'],
  ['g w', 'Go to writing'],
  ['g p', 'Go to projects'],
  ['g a', 'Go to about'],
  ['g r', 'Go to resume'],
  ['t', 'Toggle the colour theme'],
  ['esc', 'Close a dialog'],
];

function Highlight({ text, indices }: { text: string; indices: number[] }) {
  if (indices.length === 0) return <>{text}</>;

  const marked = new Set(indices);

  return (
    <>
      {Array.from(text).map((char, index) =>
        marked.has(index) ? (
          <mark key={index} className="bg-transparent font-medium text-accent">
            {char}
          </mark>
        ) : (
          <span key={index}>{char}</span>
        ),
      )}
    </>
  );
}

export default function CommandPalette({ items, email }: Props) {
  const [open, setOpen] = useState(false);
  const [keysOpen, setKeysOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const pendingG = useRef(0);
  const listRef = useRef<HTMLUListElement>(null);

  const results = useMemo<PaletteMatch[]>(() => {
    const q = query.trim();

    if (!q) {
      const recent = recentIds
        .map((id) => items.find((item) => item.id === id))
        .filter((item): item is PaletteItem => item !== undefined)
        .map((item) => ({ item: { ...item, group: 'Recent' }, indices: [], score: 0 }));

      const rest = items
        .filter((item) => !recentIds.includes(item.id))
        .map((item) => ({ item, indices: [], score: 0 }));

      return [...recent, ...rest];
    }

    return items
      .map((item): PaletteMatch | null => {
        const labelMatch = fuzzyMatch(item.label, q);
        if (labelMatch) {
          return { item, indices: labelMatch.indices, score: labelMatch.score + 10 };
        }

        const hintMatch = item.hint ? fuzzyMatch(item.hint, q) : null;
        if (hintMatch) {
          return { item, indices: [], score: hintMatch.score };
        }

        const groupMatch = fuzzyMatch(item.group, q);
        if (groupMatch) {
          return { item, indices: [], score: groupMatch.score - 10 };
        }

        return null;
      })
      .filter((entry): entry is PaletteMatch => entry !== null)
      .sort((a, b) => b.score - a.score);
  }, [items, query, recentIds]);

  const grouped = useMemo(() => {
    if (query.trim()) return null;

    const map = new Map<string, PaletteItem[]>();
    for (const { item } of results) {
      const list = map.get(item.group) ?? [];
      list.push(item);
      map.set(item.group, list);
    }

    return [...map.entries()].sort(
      (a, b) => GROUP_ORDER.indexOf(a[0]) - GROUP_ORDER.indexOf(b[0]),
    );
  }, [results, query]);

  // Keyboard order must match what is on screen, which is the grouped list.
  const ordered = useMemo(
    () =>
      grouped
        ? grouped.flatMap(([, groupItems]) => groupItems)
        : results.map((entry) => entry.item),
    [grouped, results],
  );

  const indicesById = useMemo(
    () => new Map(results.map((entry) => [entry.item.id, entry.indices])),
    [results],
  );

  useEffect(() => {
    if (open) {
      setQuery('');
      setActive(0);
      setRecentIds(parseRecent(localStorage.getItem(RECENT_KEY), RECENT_LIMIT));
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
      const element = target as HTMLElement | null;
      if (!element) return false;
      return (
        element.tagName === 'INPUT' ||
        element.tagName === 'TEXTAREA' ||
        element.isContentEditable
      );
    }

    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((value) => !value);
        return;
      }

      if (open || keysOpen) return;
      if (isTyping(event.target)) return;

      if (event.key === '/') {
        event.preventDefault();
        setOpen(true);
        return;
      }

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
          r: '/resume',
        };
        const target = routes[event.key.toLowerCase()];
        if (target) {
          event.preventDefault();
          pendingG.current = 0;
          navigate(target);
        }
      }
    }

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, keysOpen]);

  function remember(id: string) {
    const next = [
      id,
      ...parseRecent(localStorage.getItem(RECENT_KEY), RECENT_LIMIT).filter(
        (value) => value !== id,
      ),
    ].slice(0, RECENT_LIMIT);
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    } catch {
      // Private browsing: recents just don't persist.
    }
    setRecentIds(next);
  }

  function run(item: PaletteItem) {
    remember(item.id);

    if (item.action === 'copy-email') {
      navigator.clipboard?.writeText(email).catch(() => {
        // Clipboard unavailable: the mailto link in the footer still works.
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

    if (item.action === 'print') {
      // Let the dialog unmount before the print dialog snapshots the page.
      window.setTimeout(() => window.print(), 150);
      return;
    }

    if (item.href?.startsWith('#')) {
      const target = document.getElementById(item.href.slice(1));
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      target?.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
      return;
    }

    if (item.href) {
      if (item.href.startsWith('http')) window.location.assign(item.href);
      else navigate(item.href);
    }
  }

  function onInputKey(event: ReactKeyboardEvent<HTMLInputElement>) {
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

  function renderItem(item: PaletteItem) {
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
          <span className="truncate">
            <Highlight text={item.label} indices={indicesById.get(item.id) ?? []} />
          </span>
          {item.hint && (
            <span className="shrink-0 text-[0.6875rem] text-muted">{item.hint}</span>
          )}
        </button>
      </li>
    );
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
        <span className="hidden sm:inline-block">
          <kbd className="kbd">⌘K</kbd>
        </span>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showClose={false}
          className="border-accent/25 p-0 shadow-[0_0_60px_-20px_var(--accent)]"
          aria-describedby={undefined}
        >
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
            {ordered.length === 0 && (
              <li className="px-4 py-6 font-mono text-xs text-muted">
                no matches for <span className="text-foreground">"{query}"</span>
              </li>
            )}

            {grouped
              ? grouped.map(([group, groupItems]) => (
                  <li key={group}>
                    <p className="px-4 pt-3 pb-1 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted">
                      {group}
                    </p>
                    <ul>{groupItems.map(renderItem)}</ul>
                  </li>
                ))
              : ordered.map(renderItem)}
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
