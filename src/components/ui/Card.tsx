import type { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  interactive?: boolean;
  className?: string;
}

export function Card({
  children,
  interactive = false,
  className = '',
  ...rest
}: CardProps) {
  return (
    <div
      className={`rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] transition-[transform,box-shadow,border-color,background-color] duration-300 ${
        interactive ? 'card-interactive' : ''
      } ${className}`.trim()}
      {...rest}
    >
      {children}
    </div>
  );
}
