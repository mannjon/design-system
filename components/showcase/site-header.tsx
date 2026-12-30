'use client';

import * as React from 'react';
import { Layers, Moon, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';

export function SiteHeader({
  categories,
  onNavigate,
}: {
  categories: { id: string; name: string }[];
  onNavigate: (categoryId: string) => void;
}) {
  const [theme, setTheme] = React.useState<'dark' | 'light'>('dark');

  React.useEffect(() => {
    setTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light');
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.classList.toggle('dark', next === 'dark');
    try {
      localStorage.setItem('ds-theme', next);
    } catch {}
    setTheme(next);
  };

  const isLight = theme === 'light';

  return (
    <header className="site-header sticky top-0 z-50 w-full bg-background">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center gap-4 px-4">
        <a href="#" className="flex items-center gap-2.5" onClick={(e) => e.preventDefault()}>
          <span className="bg-primary text-primary-foreground flex size-9 items-center justify-center rounded-md">
            <Layers className="size-5" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-base font-semibold">Design System</span>
            <span className="text-muted-foreground text-xs">Apps tab · shared components</span>
          </span>
        </a>

        <nav className="ml-4 hidden items-center gap-1 md:flex" aria-label="Categories">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => onNavigate(c.id)}
              className="text-muted-foreground hover:bg-accent hover:text-accent-foreground rounded-md px-3 py-2 text-sm font-medium transition-colors"
            >
              {c.name}
            </button>
          ))}
        </nav>

        <button
          type="button"
          role="switch"
          aria-checked={isLight}
          onClick={toggleTheme}
          aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
          title={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
          className="border-border bg-secondary relative ml-auto flex h-9 w-[72px] shrink-0 items-center rounded-full border px-1 transition-colors"
        >
          <span
            className={cn(
              'bg-primary text-primary-foreground flex size-7 items-center justify-center rounded-full transition-transform',
              isLight ? 'translate-x-9' : 'translate-x-0'
            )}
          >
            {isLight ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </span>
          <span
            className={cn(
              'text-muted-foreground pointer-events-none absolute flex items-center',
              isLight ? 'left-2.5' : 'right-2.5'
            )}
          >
            {isLight ? <Moon className="size-4" /> : <Sun className="size-4" />}
          </span>
        </button>
      </div>
    </header>
  );
}

export { cn };
