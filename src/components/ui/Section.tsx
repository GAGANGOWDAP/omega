import type { ReactNode } from 'react';

interface SectionProps {
  id?: string;
  children: ReactNode;
  surface?: 'white' | 'cream' | 'dark';
  className?: string;
}

export function Section({ id, children, surface = 'white', className = '' }: SectionProps) {
  const surfaceBg =
    surface === 'dark'
      ? 'var(--color-black)'
      : surface === 'cream'
        ? 'var(--color-cream)'
        : 'var(--color-white)';

  const surfaceColor = surface === 'dark' ? 'var(--ink-on-dark)' : 'var(--ink-primary)';

  return (
    <section
      id={id}
      className={`omega-section ${className}`.trim()}
      style={{ backgroundColor: surfaceBg, color: surfaceColor }}
    >
      {children}
    </section>
  );
}
