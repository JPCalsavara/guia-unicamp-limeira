import React from 'react';
import { resolveIcon } from '@/content/icons';
import type { CaseStudyBlock } from '@/content/schema';
import styles from './CaseStudy.module.scss';

const tagClass = { brand: styles.tagBlue, accent: styles.tagGreen, amber: styles.tagAmber } as const;

// Estudo de caso com titulo, etiquetas e blocos de conteudo proprios.
export function CaseStudy({
  id,
  icon,
  title,
  tags,
  children,
}: Omit<CaseStudyBlock, 'type' | 'blocks'> & { children: React.ReactNode }) {
  const Icon = resolveIcon(icon);
  return (
    <div id={id} className={styles.potsdamCaseBox}>
      <div className={styles.potsdamHeader}>
        <div className={styles.potsdamTitle}>
          <Icon size={20} className={styles.potsdamIcon} />
          <span>{title}</span>
        </div>
        <div className={styles.potsdamMeta}>
          {tags.map((tag) => (
            <span key={tag.label} className={`${styles.pillTag} ${tagClass[tag.tone]}`}>
              {tag.label}
            </span>
          ))}
        </div>
      </div>
      {children}
    </div>
  );
}
