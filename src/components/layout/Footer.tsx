import { profile } from '@/data/profile';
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

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)]/40 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-base font-bold text-[var(--color-text)]">
            {profile.name}
          </p>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            {profile.location} · &copy; {year}
          </p>
        </div>

        <nav aria-label="Footer social links" className="flex items-center gap-2">
          {profile.socials.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              title={social.label}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-muted)] transition-colors duration-200 hover:border-[var(--color-accent-text)] hover:text-[var(--color-accent-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-text)]"
            >
              {renderSocialIcon(social.icon)}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
