import React from 'react';
import { ExternalLink } from 'lucide-react';
import { resolveIcon } from '@/content/icons';
import type { ChallengePanelBlock } from '@/content/schema';
import sectionStyles from '@/components/layout/ContentSection/ContentSection.module.scss';
import { linkProps } from '../linkProps';
import styles from './ChallengePanel.module.scss';

// Painel de competicao com regras, impacto e portais de treino.
export function ChallengePanel({
  id,
  icon,
  title,
  subtitle,
  action,
  items,
  linksLabel,
  links,
}: Omit<ChallengePanelBlock, 'type'>) {
  const Icon = resolveIcon(icon);
  return (
    <div id={id} className={styles.maratonaBox}>
      <div className={styles.maratonaHeader}>
        <div className={styles.maratonaHeaderLeft}>
          <Icon size={22} className={sectionStyles.headerIcon} />
          <div>
            <h3 className={styles.maratonaTitle}>{title}</h3>
            <p className={styles.maratonaSubtitle}>{subtitle}</p>
          </div>
        </div>
        <a {...linkProps(action)} className={styles.maratonaActionBtn}>
          <span>{action.label}</span>
          <ExternalLink size={13} aria-hidden="true" />
        </a>
      </div>

      <div className={styles.maratonaGrid}>
        {items.map((item) => (
          <div key={item.title} className={styles.maratonaCard}>
            <h4 className={styles.maratonaCardTitle}>{item.title}</h4>
            <p>{item.text}</p>
          </div>
        ))}
      </div>

      <div className={styles.maratonaLinksRow}>
        <span className={styles.maratonaLinksLabel}>{linksLabel}</span>
        <div className={styles.maratonaChips}>
          {links.map((link) => (
            <a key={link.label} {...linkProps(link)} className={styles.maratonaChip}>
              <span>{link.label}</span>
              <ExternalLink size={11} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
