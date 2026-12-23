import { Briefcase, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { experienceItems } from '@/data/experience';

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-[var(--color-border)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="experience-heading"
            eyebrow="Experience & Education"
            title="Background and timeline"
          />
        </Reveal>

        <ol className="relative ml-3 space-y-6 border-l border-[var(--color-border)] pl-6 sm:ml-4 sm:pl-9">
          {experienceItems.map((item, index) => {
            const isEducation = item.type === 'education';
            return (
              <li key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[33px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--color-accent)] bg-[var(--color-bg)] sm:-left-[45px]"
                />
                <Reveal delay={index * 0.06}>
                  <Card className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <Badge variant={isEducation ? 'neutral' : 'accent'}>
                        {isEducation ? (
                          <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {isEducation ? 'Education' : 'Experience'}
                      </Badge>

                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-text-muted)]">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.period}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-[var(--color-text)]">
                      {item.role}
                    </h3>

                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-[var(--color-accent-text)]">
                      <span>{item.organization}</span>
                      {item.location && (
                        <span className="inline-flex items-center gap-1 text-[var(--color-text-muted)] font-normal">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.location}
                        </span>
                      )}
                    </div>

                    {item.summary && (
                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)]">
                        {item.summary}
                      </p>
                    )}
                  </Card>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
