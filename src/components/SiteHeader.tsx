'use client';

import { useState } from 'react';
import { AppConfig } from '@/utils/AppConfig';

const NAV_LINKS = [
  { href: '#projects', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#safety', label: 'Safety' },
] as const;

export function SiteHeader({ onOpenEstimate }: { onOpenEstimate: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#D5D2CA] bg-[#F4F3F0]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-18 max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="#top"
          className="inline-flex items-center gap-3 text-[#15181B]"
          aria-label="Ironwood Builders home"
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="32" height="32" fill="#15181B" />
            <path d="M7 8H25V11H18V21H25V24H7V21H14V11H7V8Z" fill="#F4F3F0" />
            <rect x="7" y="14.5" width="4" height="3" fill="#C77D20" />
            <rect x="21" y="14.5" width="4" height="3" fill="#C77D20" />
          </svg>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.45rem] font-bold tracking-[0.01em] text-[#15181B]">
              IRONWOOD
            </span>
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5F666E]">
              Builders · Denver
            </span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#15181B] transition-colors hover:text-[#8F540D]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <a
            href="#contact"
            className="tabular-nums text-sm font-medium text-[#4A5056] transition-colors hover:text-[#15181B]"
          >
            {AppConfig.phone}
          </a>
          <button
            type="button"
            onClick={onOpenEstimate}
            className="inline-flex h-11 items-center justify-center rounded-[2px] bg-[#C77D20] px-5 text-sm font-semibold text-[#15181B] transition-colors hover:bg-[#D88C2C]"
          >
            Request a Bid
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          className="inline-flex h-11 w-11 items-center justify-center border border-[#D5D2CA] bg-[#FFFFFF] text-[#15181B] md:hidden"
        >
          <span className="sr-only">Toggle navigation menu</span>
          {menuOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          )}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[#D5D2CA] bg-[#FFFFFF] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#ECEAE4]">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-base font-medium text-[#15181B]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenEstimate();
            }}
            className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-[2px] bg-[#C77D20] px-5 text-sm font-semibold text-[#15181B]"
          >
            Request a Bid
          </button>
        </nav>
      )}
    </header>
  );
}
