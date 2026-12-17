import React from 'react';
import { resolveIcon } from '@/content/icons';
import type { CompanySectorsBlock } from '@/content/schema';
import styles from './CompanySectors.module.scss';

const modeClass = {
  remote: styles.remoto,
  hybrid: styles.hibrido,
  onsite: styles.presencial,
  flexible: styles.flexivel,
} as const;

// Setores de empresas com cartoes por empresa e modelo de trabalho.
export function CompanySectors({ items }: Omit<CompanySectorsBlock, 'type'>) {
  return (
    <div className={styles.companySectorsContainer}>
      {items.map((sector) => {
        const Icon = resolveIcon(sector.icon);
        return (
          <div key={sector.title} id={sector.id} className={styles.companySectorBlock}>
            <div className={styles.companySectorHeader}>
              <Icon size={20} className={styles.companySectorIcon} aria-hidden="true" />
              <div className={styles.companySectorTitleGroup}>
                <h3 className={styles.companySectorTitle}>{sector.title}</h3>
                <p className={styles.companySectorSubtitle}>{sector.subtitle}</p>
              </div>
            </div>

            <div className={styles.companyCardsGrid}>
              {sector.companies.map((company) => (
                <div key={company.name} className={styles.companyEntityCard}>
                  <div className={styles.companyEntityHeader}>
                    <h4 className={styles.companyName}>{company.name}</h4>
                    <span className={`${styles.companyWorkBadge} ${modeClass[company.mode.tone]}`}>
                      {company.mode.label}
                    </span>
                  </div>
                  <p className={styles.companyDesc}>{company.text}</p>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
