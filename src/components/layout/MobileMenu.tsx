import { useCallback, useRef } from 'react';
import { Moon, Sun, X } from 'lucide-react';
import { LazyMotion, MotionConfig, domAnimation, m, useReducedMotion } from 'motion/react';
import { profile } from '@/data/profile';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import {
  useActiveSection,
  useMobileMenuOpen,
  useSetMobileMenuOpen,
  useToggleTheme,
} from '@/store/useUIStore';
import { GitHubIcon, LinkedInIcon, XIcon } from '@/components/ui/BrandIcons';

function renderSocialIcon(icon: 'linkedin' | 'github' | 'x') {
  switch (icon) {
    case 'linkedin':
      return <LinkedInIcon className="h-4 w-4" />;
    case 'github':
      return <GitHubIcon className="h-4 w-4" />;
    case 'x':
      return <XIcon className="h-4 w-4" />;
  }
}

export function MobileMenu() {
  const isOpen = useMobileMenuOpen();
  const setOpen = useSetMobileMenuOpen();
  const activeSection = useActiveSection();
  const toggleTheme = useToggleTheme();
  const prefersReducedMotion = useReducedMotion();
  const drawerRef = useRef<HTMLDivElement>(null);

  const handleClose = useCallback(() => setOpen(false), [setOpen]);
  useFocusTrap(drawerRef, isOpen, handleClose);

  if (!isOpen) return null;

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 lg:hidden"
        >
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            aria-hidden="true"
          />

          <m.div
            ref={drawerRef}
            initial={prefersReducedMotion ? { opacity: 1 } : { x: '100%' }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between border-l border-[var(--color-border)] bg-[var(--color-bg)] p-6 shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[var(--color-border)]">
                <span className="font-display text-base font-bold text-[var(--color-text)]">
                  {profile.name}
                </span>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-text-muted)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-text)]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile navigation links" className="mt-6">
                <ul className="space-y-1.5">
                  {profile.nav.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={item.href}
                          onClick={handleClose}
                          aria-current={isActive ? 'location' : undefined}
                          className={`flex min-h-11 items-center rounded-xl px-4 text-base font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-text)] ${
                            isActive
                              ? 'bg-[var(--color-accent-soft)] text-[var(--color-accent-text)] border border-[var(--color-accent-border)]'
                              : 'text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)]'
                          }`}
                        >
                          {item.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>

            <div className="space-y-4 border-t border-[var(--color-border)] pt-5">
              <button
                type="button"
                onClick={toggleTheme}
                className="flex min-h-11 w-full items-center justify-between rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 text-sm font-medium text-[var(--color-text)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-text)]"
              >
                <span>Switch theme</span>
                <span className="inline-flex items-center">
                  <Sun className="theme-icon-sun h-4 w-4 text-[var(--color-accent-text)]" aria-hidden="true" />
                  <Moon className="theme-icon-moon h-4 w-4 text-[var(--color-accent-text)]" aria-hidden="true" />
                </span>
              </button>

              <div className="flex items-center gap-2">
                {profile.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-accent-text)] hover:text-[var(--color-accent-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-text)]"
                  >
                    {renderSocialIcon(social.icon)}
                  </a>
                ))}
              </div>
            </div>
          </m.div>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
