import React from 'react';
import Image from 'next/image';
import type { FigureBlock } from '@/content/schema';
import styles from './Figure.module.scss';

// Imagem ilustrativa com legenda.
export function Figure({ image, caption }: Omit<FigureBlock, 'type'>) {
  return (
    <div className={styles.mapContainer}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        className={styles.mapImage}
        loading="lazy"
      />
      <span className={styles.mapCaption}>{caption}</span>
    </div>
  );
}
