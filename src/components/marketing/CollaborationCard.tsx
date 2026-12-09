import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { CollaborationEntry } from '@/data/collaborations';
import styles from './CollaborationCard.module.css';

interface CollaborationCardProps {
  item: CollaborationEntry;
}

export function CollaborationCard({ item }: CollaborationCardProps) {
  return (
    <Link
      href={`/collaborations/${item.slug}`}
      className={styles.card}
      aria-label={`${item.title} — View collaboration`}
    >
      {item.coverImage && (
        <div className={styles.mediaWrap}>
          <Image
            src={item.coverImage.src}
            alt={item.coverImage.alt}
            width={item.coverImage.width}
            height={item.coverImage.height}
            sizes="(max-width: 680px) 92vw, 440px"
            className={styles.mediaImg}
          />
        </div>
      )}

      <div className={styles.body}>
        <h3 className={styles.title}>{item.title}</h3>

        <div className={styles.footerRow}>
          <span className={styles.ctaLabel}>View Collaboration</span>
          <ArrowRight size={16} className={styles.arrowIcon} aria-hidden="true" />
        </div>
      </div>
    </Link>
  );
}
