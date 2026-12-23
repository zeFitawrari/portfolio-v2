interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  id?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  id,
  align = 'left',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl mb-12 ${alignment}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-text)] mb-3">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-text)] leading-[1.15]"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
