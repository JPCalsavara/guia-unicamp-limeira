import React from 'react';
import { resolveIcon } from '@/content/icons';
import type { SectionLeadBlock } from '@/content/schema';
import sectionStyles from '@/components/layout/ContentSection/ContentSection.module.scss';
import styles from './SectionLead.module.scss';

// Abertura de secao sem cartao, com icone, titulo e subtitulo.
export function SectionLead({ icon, title, subtitle }: Omit<SectionLeadBlock, 'type'>) {
  const Icon = resolveIcon(icon);
  return (
    <div className={styles.latexHeader}>
      <Icon size={22} className={sectionStyles.headerIcon} />
      <div>
        <h2 className={styles.latexTitle}>{title}</h2>
        <p className={styles.latexSubtitle}>{subtitle}</p>
      </div>
    </div>
  );
}
