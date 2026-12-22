import { useEffect, useState } from 'react';
import { ChevronDownIcon } from 'lucide-react';

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';

export interface TocHeading {
  depth: number;
  slug: string;
  text: string;
}

export default function TableOfContents({ headings }: { headings: TocHeading[] }) {
  const [active, setActive] = useState<string>('');
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const targets = headings
      .map((heading) => document.getElementById(heading.slug))
      .filter((el): el is HTMLElement => el !== null);

    if (targets.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }

        const first = headings.find((heading) => visible.has(heading.slug));
        if (first) setActive(first.slug);
      },
      { rootMargin: '-88px 0px -66% 0px' },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <CollapsibleTrigger className="flex w-full items-center justify-between font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-muted transition-colors hover:text-foreground">
        On this page
        <ChevronDownIcon
          className={cn('size-3.5 transition-transform', open && 'rotate-180')}
        />
      </CollapsibleTrigger>
      <CollapsibleContent className="mt-3">
        <nav aria-label="Table of contents">
          <ul className="space-y-1.5 border-l border-border text-sm">
            {headings.map((heading) => (
              <li key={heading.slug}>
                <a
                  href={`#${heading.slug}`}
                  aria-current={active === heading.slug ? 'true' : undefined}
                  className={cn(
                    '-ml-px block border-l py-0.5 leading-snug transition-colors',
                    heading.depth === 2 ? 'pl-3' : 'pl-6 text-[0.8125rem]',
                    active === heading.slug
                      ? 'border-accent text-accent'
                      : 'border-transparent text-muted hover:text-foreground',
                  )}
                >
                  {heading.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </CollapsibleContent>
    </Collapsible>
  );
}
