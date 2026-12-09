import type { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  narrow?: boolean;
  className?: string;
}

export function Container({ children, narrow = false, className = '' }: ContainerProps) {
  const classes = ['omega-container', narrow ? 'omega-container--narrow' : '', className]
    .filter(Boolean)
    .join(' ');

  return <div className={classes}>{children}</div>;
}
