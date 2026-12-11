'use client';

import { useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface SpecialtyTab {
  id: string;
  label: string;
  count: string;
}

/**
 * Accessible tabs (WAI-ARIA tabs pattern, automatic activation).
 * Panels are rendered on the server and passed in; only visibility switches here.
 */
export function SpecialtyTabs({ tabs, panels, label }: { tabs: SpecialtyTab[]; panels: ReactNode[]; label: string }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const focusTab = (i: number) => {
    const n = (i + tabs.length) % tabs.length;
    setActive(n);
    refs.current[n]?.focus();
  };

  return (
    <div className="grid-12 gap-y-6">
      <div
        role="tablist"
        aria-label={label}
        aria-orientation="vertical"
        className="col-span-4 -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] pb-1 [scrollbar-width:none] lg:col-span-4 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0"
      >
        {tabs.map((tab, i) => {
          const selected = i === active;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              id={`spec-tab-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`spec-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                  e.preventDefault();
                  focusTab(i + 1);
                } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                  e.preventDefault();
                  focusTab(i - 1);
                } else if (e.key === 'Home') {
                  e.preventDefault();
                  focusTab(0);
                } else if (e.key === 'End') {
                  e.preventDefault();
                  focusTab(tabs.length - 1);
                }
              }}
              className={cn(
                'group relative flex shrink-0 items-center gap-4 rounded-full px-5 py-3 text-left transition-colors duration-200',
                'lg:rounded-[1rem] lg:px-6 lg:py-5',
                selected ? 'bg-navy text-white' : 'bg-white text-navy shadow-[inset_0_0_0_1px_var(--color-line)] hover:bg-tint lg:bg-transparent lg:shadow-none',
              )}
            >
              <span className={cn('font-num hidden text-[0.8125rem] lg:inline', selected ? 'text-ice' : 'text-teal')}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="font-serif text-[1.125rem] leading-tight whitespace-nowrap lg:text-[1.75rem]">{tab.label}</span>
              <span className={cn('ml-auto hidden text-[0.8125rem] lg:inline', selected ? 'text-ice' : 'text-charcoal')}>{tab.count}</span>
            </button>
          );
        })}
      </div>

      <div className="col-span-4 lg:col-span-8">
        {tabs.map((tab, i) => (
          <div
            key={tab.id}
            id={`spec-panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`spec-tab-${tab.id}`}
            hidden={i !== active}
            tabIndex={0}
            className={cn('rounded-[var(--radius-media)] outline-offset-4', i === active && 'panel-in')}
          >
            {panels[i]}
          </div>
        ))}
      </div>
    </div>
  );
}
