/**
 * @fileoverview Responsive navigation bar with mobile hamburger menu.
 * Provides main site navigation with active page highlighting,
 * semantic HTML, and full keyboard accessibility.
 */
'use client';

import React, { useState, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Wind, Home, CalendarDays, House, Leaf, BarChart3, Menu, X } from 'lucide-react';
import { ROUTES } from '@/shared/constants/app';

/** Navigation item definition */
interface NavItem {
  readonly label: string;
  readonly href: string;
  readonly icon: React.ElementType;
}

/** All navigation items in display order */
const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', href: ROUTES.HOME, icon: Home },
  { label: 'Daily Routines', href: ROUTES.ROUTINES, icon: CalendarDays },
  { label: 'Indoor Tips', href: ROUTES.INDOOR_TIPS, icon: House },
  { label: 'Alternatives', href: ROUTES.ALTERNATIVES, icon: Leaf },
  { label: 'Impact', href: ROUTES.IMPACT, icon: BarChart3 },
] as const;

/**
 * Responsive navigation bar with logo, desktop links, and mobile menu.
 *
 * @returns The main navigation bar component
 * @example
 * ```tsx
 * <Navbar />
 * ```
 */
export function Navbar(): React.JSX.Element {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-card)]">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3"
      >
        <Link
          href={ROUTES.HOME}
          className="flex items-center gap-2 text-xl font-bold text-[var(--color-primary)]"
          aria-label="BreatheSafe home"
        >
          <Wind className="h-6 w-6" aria-hidden="true" />
          <span>BreatheSafe</span>
        </Link>

        {/* Desktop navigation */}
        <ul className="hidden gap-1 md:flex" role="list">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[var(--color-primary)] text-[var(--color-primary-foreground)]'
                      : 'text-[var(--color-card-foreground)] hover:bg-[var(--color-muted)]'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile menu button */}
        <button
          type="button"
          className="rounded-lg p-2 text-[var(--color-card-foreground)] hover:bg-[var(--color-muted)] md:hidden"
          onClick={toggleMobileMenu}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {isMobileMenuOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile slide-out menu */}
      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-[var(--color-border)] bg-[var(--color-card)] px-4 pb-4 md:hidden"
          role="menu"
        >
          <ul className="flex flex-col gap-1 pt-2" role="list">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <li key={item.href} role="none">
                  <Link
                    href={item.href}
                    role="menuitem"
                    onClick={closeMobileMenu}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[var(--color-primary)] text-[var(--color-primary-foreground)]'
                        : 'text-[var(--color-card-foreground)] hover:bg-[var(--color-muted)]'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
