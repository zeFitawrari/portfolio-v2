import { ArrowRight, Download, Mail, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { GitHubIcon, LinkedInIcon, XIcon } from '@/components/ui/BrandIcons';
import { profile } from '@/data/profile';
import hero400 from '@/assets/images/hero-400.webp';
import hero640 from '@/assets/images/hero-640.webp';
import hero800 from '@/assets/images/hero-800.webp';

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

export function Hero() {
  const cvAvailable = typeof __CV_AVAILABLE__ !== 'undefined' && __CV_AVAILABLE__;

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="hero-ambient relative py-10 sm:py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-7">
          <div className="hero-enter flex flex-wrap items-center gap-2.5">
            <Badge variant="accent">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {profile.location}
            </Badge>
            <Badge variant="subtle">{profile.hero.eyebrow}</Badge>
          </div>

          <h1 className="hero-enter-delay-1 mt-6 font-display text-4xl font-bold tracking-tight text-[var(--color-text)] sm:text-5xl lg:text-6xl leading-[1.08]">
            {profile.hero.headline}
          </h1>

          <p className="hero-enter-delay-2 mt-5 max-w-xl text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed">
            {profile.hero.subtext}
          </p>

          <div className="hero-enter-delay-2 mt-8 flex flex-wrap items-center gap-3">
            <Button href="#projects" variant="primary" size="lg">
              {profile.hero.ctaWork}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            {cvAvailable && (
              <Button
                href={profile.cvPath}
                download="Melese_Tesfa_CV.pdf"
                variant="secondary"
                size="lg"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {profile.hero.ctaCv}
              </Button>
            )}

            <Button href="#contact" variant="secondary" size="lg">
              <Mail className="h-4 w-4" aria-hidden="true" />
              {profile.hero.ctaContact}
            </Button>
          </div>

          <div className="hero-enter-delay-2 mt-8 flex items-center gap-2">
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
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[320px] sm:max-w-[380px]">
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-[1.75rem] bg-gradient-to-tr from-[var(--color-accent)]/25 via-transparent to-sky-400/15 blur-xl"
            />
            <div className="relative overflow-hidden rounded-[1.5rem] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-xl">
              <img
                src={hero640}
                srcSet={`${hero400} 400w, ${hero640} 640w, ${hero800} 800w`}
                sizes="(max-width: 640px) 320px, 380px"
                width={640}
                height={853}
                alt={`${profile.name} portrait`}
                fetchPriority="high"
                decoding="async"
                className="block h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
