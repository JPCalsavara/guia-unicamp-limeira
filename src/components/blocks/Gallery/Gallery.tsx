import React from 'react';
import Image from 'next/image';
import type { GalleryBlock } from '@/content/schema';
import styles from './Gallery.module.scss';

// Galeria de fotos com etiqueta, titulo e descricao.
export function Gallery({ items }: Omit<GalleryBlock, 'type'>) {
  return (
    <div className={styles.galleryGrid}>
      {items.map((item) => (
        <div key={item.title} className={styles.galleryCard}>
          <div className={styles.galleryImageWrapper}>
            <Image
              src={item.image.src}
              alt={item.image.alt}
              width={item.image.width}
              height={item.image.height}
              className={styles.galleryImage}
            />
          </div>
          <div className={styles.galleryMeta}>
            <span className={styles.galleryTag}>{item.tag}</span>
            <h3 className={styles.galleryTitle}>{item.title}</h3>
            <p className={styles.galleryDesc}>{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
