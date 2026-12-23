import { Globe, GraduationCap, Layers, MapPin } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { profile } from '@/data/profile';
import about400 from '@/assets/images/about-400.webp';
import about640 from '@/assets/images/about-640.webp';

const HIGHLIGHTS = [
  {
    icon: MapPin,
    label: 'Based in',
    value: profile.location,
  },
  {
    icon: GraduationCap,
    label: 'Education',
    value: 'BSc Computer Science, Unity University',
  },
  {
    icon: Layers,
    label: 'Focus',
    value: 'Full Stack Web, Mobile & UI/UX',
  },
  {
    icon: Globe,
    label: 'Language',
    value: profile.language,
  },
] as const;

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-[var(--color-border)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="about-heading"
            eyebrow={profile.about.eyebrow}
            title={profile.about.heading}
          />
        </Reveal>

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <div className="mx-auto max-w-sm overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-md">
              <img
                src={about640}
                srcSet={`${about400} 400w, ${about640} 640w`}
                sizes="(max-width: 640px) 340px, 384px"
                width={640}
                height={640}
                loading="lazy"
                decoding="async"
                alt={`${profile.name} working at his desk`}
                className="block h-auto w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7 space-y-8">
            <p className="text-lg sm:text-xl leading-relaxed text-[var(--color-text)]">
              {profile.about.body}
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <Card key={item.label} className="p-4 sm:p-5">
                    <div className="flex items-start gap-3.5">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-accent-text)] border border-[var(--color-accent-border)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-medium uppercase tracking-wider text-[var(--color-text-muted)]">
                          {item.label}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[var(--color-text)]">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
