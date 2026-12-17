import React from 'react';
import { Github, Linkedin } from 'lucide-react';
import type { PresenceCardsBlock } from '@/content/schema';
import styles from './PresenceCards.module.scss';

// Diretrizes de presenca profissional por plataforma.
export function PresenceCards({ items }: Omit<PresenceCardsBlock, 'type'>) {
  return (
    <div className={styles.presenceGrid}>
      {items.map((item) => (
        <div key={item.title} className={styles.presenceCard}>
          <div className={styles.presenceHeader}>
            {item.icon === 'linkedin' ? (
              <Linkedin size={20} className={styles.linkedinIcon} />
            ) : (
              <Github size={20} className={styles.githubIcon} />
            )}
            <h3 className={styles.presenceTitle}>{item.title}</h3>
          </div>
          <ul className={styles.presenceList}>
            {item.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
