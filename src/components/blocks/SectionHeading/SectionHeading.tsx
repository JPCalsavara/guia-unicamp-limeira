import React from 'react';
import { resolveIcon } from '@/content/icons';
import type { SectionHeadingBlock } from '@/content/schema';
import styles from './SectionHeading.module.scss';

// Titulo de subtopico dentro de uma secao.
export function SectionHeading({
  id,
  variant = 'category',
  icon,
  title,
  style,
}: Omit<SectionHeadingBlock, 'type' | 'spacing'> & { style?: React.CSSProperties }) {
  if (variant === 'minor') {
    return (
      <h4 id={id} className={styles.minor} style={style}>
        {title}
      </h4>
    );
  }
  const Icon = icon ? resolveIcon(icon) : null;
  return (
    <h3 id={id} className={styles.categoryTitle} style={style}>
      {Icon ? <Icon size={18} /> : null}
      {title}
    </h3>
  );
}
