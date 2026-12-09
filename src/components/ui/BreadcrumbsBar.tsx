import Link from 'next/link';
import { Fragment } from 'react';
import { Container } from '@/components/ui/Container';
import { buildBreadcrumbJsonLd, type BreadcrumbItem } from '@/lib/seo';
import styles from './BreadcrumbsBar.module.css';

interface BreadcrumbsBarProps {
  items: readonly BreadcrumbItem[];
}

export function BreadcrumbsBar({ items }: BreadcrumbsBarProps) {
  const schema = buildBreadcrumbJsonLd(items);

  return (
    <div className={styles.bar}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Container>
        <nav aria-label="Breadcrumb">
          <ol className={styles.list}>
            {items.map((item, idx) => {
              const isLast = idx === items.length - 1;
              return (
                <Fragment key={`${item.label}-${idx}`}>
                  {idx > 0 && (
                    <li className={styles.separator} aria-hidden="true">
                      /
                    </li>
                  )}
                  <li className={styles.item}>
                    {!isLast && item.href ? (
                      <Link href={item.href} className={styles.link}>
                        {item.label}
                      </Link>
                    ) : (
                      <span className={styles.current} aria-current="page">
                        {item.label}
                      </span>
                    )}
                  </li>
                </Fragment>
              );
            })}
          </ol>
        </nav>
      </Container>
    </div>
  );
}
