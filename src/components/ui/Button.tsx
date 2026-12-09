import Link from 'next/link';
import type { ReactNode } from 'react';
import styles from './Button.module.css';

type ButtonVariant = 'primary' | 'dark' | 'amber' | 'outline' | 'outlineOnDark';

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  className = '',
}: ButtonLinkProps) {
  return (
    <Link href={href} className={`${styles.btn} ${styles[variant]} ${className}`.trim()}>
      {children}
    </Link>
  );
}
