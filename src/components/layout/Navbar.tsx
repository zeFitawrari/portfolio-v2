import { useEffect, useRef } from 'react';
import { Menu, Moon, Sun } from 'lucide-react';
import { profile } from '@/data/profile';
import {
  useActiveSection,
  useMobileMenuOpen,
  useToggleMobileMenu,
  useToggleTheme,
} from '@/store/useUIStore';

export function Navbar() {
  const activeSection = useActiveSection();
  const mobileMenuOpen = useMobileMenuOpen();
  const toggleMobileMenu = useToggleMobileMenu();
  const toggleTheme = useToggleTheme();
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = progressRef.current;
      if (!el) return;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      el.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-3">
        <div className="navbar-glass relative flex h-16 items-center justify-between rounded-full border border-[var(--color-border)] px-4 sm:px-5 shadow-sm">
          <a
            href="#hero"
            className="inline-flex min-h-11 items-center gap-2.5 rounded-full px-1.5 font-display text-base font-bold tracking-tight text-[var(--color-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-text)]"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-accent-btn)] text-xs font-bold text-[var(--color-on-accent)]">
              {profile.shortName}
            </span>
            <span>{profile.name}</span>
          </a>

          <nav aria-label="Primary navigation" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {profile.nav.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      aria-current={isActive ? 'location' : undefined}
                      className={`relative inline-flex min-h-11 items-center rounded-full px-3.5 text-sm font-medium transition-[color,background-color,border-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-text)] ${
                        isActive
                          ? 'bg-[var(--color-accent-soft)] border border-[var(--color-accent-border)] text-[var(--color-accent-text)]'
                          : 'border border-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-text-muted)] transition-colors duration-200 hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-text)]"
            >
              <Sun className="theme-icon-sun h-5 w-5" aria-hidden="true" />
              <Moon className="theme-icon-moon h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={toggleMobileMenu}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-text)] transition-colors duration-200 hover:bg-[var(--color-surface-elevated)] lg:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-text)]"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={progressRef}
        aria-hidden="true"
        style={{ transform: 'scaleX(0)' }}
        className="pointer-events-none fixed inset-x-0 top-0 h-[2px] origin-left bg-[var(--color-accent)] will-change-transform"
      />
    </header>
  );
}
