import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import type { CollaborationGalleryItem } from '@/data/collaborations';
import styles from './CollaborationGallery.module.css';

interface CollaborationGalleryProps {
  items: readonly CollaborationGalleryItem[];
  collaborationTitle: string;
}

export function CollaborationGallery({ items, collaborationTitle }: CollaborationGalleryProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section
      className={styles.gallerySection}
      aria-label={`${collaborationTitle} event photography gallery`}
    >
      <Container>
        <div className={styles.grid}>
          {items.map((item) => (
            <div key={item.src} className={styles.card}>
              <div className={styles.imageFrame}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="eager"
                  sizes="(max-width: 600px) 92vw, (max-width: 1024px) 45vw, 30vw"
                  className={styles.image}
                />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
