import React from 'react';
import type { MinorHeadingBlock } from '@/content/schema';
import styles from './MinorHeading.module.scss';

// Titulo de subtopico com subtitulo opcional.
export function MinorHeading({ variant, title, subtitle, subtitleSpacing }: Omit<MinorHeadingBlock, 'type'>) {
  return (
    <>
      <h3 className={`${styles.title} ${styles[variant]}`}>{title}</h3>
      {subtitle ? (
        <p className={styles.subtitle} style={subtitleSpacing ? { marginBottom: subtitleSpacing } : undefined}>
          {subtitle}
        </p>
      ) : null}
    </>
  );
}
