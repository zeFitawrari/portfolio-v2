import { Code2, Palette, Server, Smartphone } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { skillGroups, type SkillGroup } from '@/data/skills';

function renderGroupIcon(id: SkillGroup['id']) {
  switch (id) {
    case 'frontend':
      return <Code2 className="h-5 w-5" aria-hidden="true" />;
    case 'mobile':
      return <Smartphone className="h-5 w-5" aria-hidden="true" />;
    case 'backend':
      return <Server className="h-5 w-5" aria-hidden="true" />;
    case 'design':
      return <Palette className="h-5 w-5" aria-hidden="true" />;
  }
}

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-[var(--color-border)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="skills-heading"
            eyebrow="Skills"
            title="Tools and technologies I work with"
            subtitle="Organized by area across front-end interfaces, cross-platform mobile apps, back-end logic, and UI/UX design."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {skillGroups.map((group, index) => (
            <Reveal
              key={group.id}
              delay={index * 0.06}
              className={
                group.span === 'wide' ? 'md:col-span-7' : 'md:col-span-5'
              }
            >
              <Card interactive className="flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--color-accent-soft)] text-[var(--color-accent-text)] border border-[var(--color-accent-border)]">
                      {renderGroupIcon(group.id)}
                    </span>
                    <h3 className="font-display text-xl font-bold text-[var(--color-text)]">
                      {group.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm text-[var(--color-text-muted)] leading-relaxed">
                    {group.description}
                  </p>
                </div>

                <ul
                  aria-label={`${group.title} skills`}
                  className="mt-6 flex flex-wrap gap-2"
                >
                  {group.skills.map((skill) => (
                    <li key={skill}>
                      <Badge variant="neutral" className="px-3.5 py-1.5 text-sm">
                        {skill}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
