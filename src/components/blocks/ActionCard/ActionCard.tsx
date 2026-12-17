import React from 'react';
import { ExternalLink } from 'lucide-react';
import { resolveIcon } from '@/content/icons';
import type { ActionCardBlock } from '@/content/schema';
import sectionStyles from '@/components/layout/ContentSection/ContentSection.module.scss';
import { linkProps } from '../linkProps';
import styles from './ActionCard.module.scss';

const toneClass = { video: styles.videoActionButton, roadmap: styles.roadmapActionButton } as const;

// Cartao com acao principal no cabecalho e blocos proprios.
export function ActionCard({
  id,
  icon,
  title,
  subtitle,
  tone,
  action,
  children,
}: Omit<ActionCardBlock, 'type' | 'blocks'> & { children: React.ReactNode }) {
  const Icon = resolveIcon(icon);
  const ActionIcon = resolveIcon(action.icon);
  return (
    <div id={id} className={sectionStyles.blockCard}>
      <div className={styles.resourceHeader}>
        <div className={styles.resourceHeaderLeft}>
          <Icon size={22} className={sectionStyles.headerIcon} />
          <div>
            <h2 className={sectionStyles.cardTitle}>{title}</h2>
            <p className={sectionStyles.cardSubtitle}>{subtitle}</p>
          </div>
        </div>
        <a {...linkProps(action)} className={toneClass[tone]}>
          <ActionIcon size={18} />
          <span>{action.label}</span>
          <ExternalLink size={14} />
        </a>
      </div>
      {children}
    </div>
  );
}
