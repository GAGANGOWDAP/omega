import styles from './SectionHeader.module.css';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  onDark?: boolean;
  as?: 'h1' | 'h2' | 'h3';
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  onDark = false,
  as: Heading = 'h2',
}: SectionHeaderProps) {
  return (
    <div className={`${styles.header} ${align === 'center' ? styles.center : ''}`}>
      {eyebrow && (
        <span className={`omega-eyebrow ${onDark ? 'omega-eyebrow--on-dark' : ''}`}>
          {eyebrow}
        </span>
      )}
      <Heading className={`${styles.title} ${onDark ? styles.titleOnDark : ''}`}>
        {title}
      </Heading>
      {subtitle && (
        <p className={`${styles.subtitle} ${onDark ? styles.subtitleOnDark : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
