import React from 'react';
import { resolveIcon } from '@/content/icons';
import type { SubheadingBlock } from '@/content/schema';
import styles from './Subheading.module.scss';

// Subtitulo interno de uma secao, com icone e descricao.
export function Subheading({ id, icon, title, description }: Omit<SubheadingBlock, 'type'>) {
  const Icon = resolveIcon(icon);
  return (
    <div id={id} className={styles.subheading}>
      <Icon size={20} className={styles.icon} />
      <div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
}
