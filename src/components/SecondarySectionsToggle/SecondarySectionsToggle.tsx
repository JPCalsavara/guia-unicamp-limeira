'use client';

import React from 'react';
import { ChevronDown, Layers } from 'lucide-react';
import styles from './SecondarySectionsToggle.module.scss';
import text from '@/content/ui/secondarySectionsToggle.json';
import { fillTemplate } from '@/content/template';

interface SecondarySectionsToggleProps {
  isOpen: boolean;
  onToggle: () => void;
  count: number;
  title?: string;
  subtitle?: string;
}

export function SecondarySectionsToggle({
  isOpen,
  onToggle,
  count,
  title = text.title,
  subtitle = text.subtitle,
}: SecondarySectionsToggleProps) {
  return (
    <div className={styles.wrapper} style={{ order: 10 }}>
      <button
        type="button"
        onClick={onToggle}
        className={styles.triggerCard}
        aria-expanded={isOpen}
      >
        <div className={styles.leftContent}>
          <div className={styles.iconBadge}>
            <Layers size={20} aria-hidden="true" />
          </div>
          <div className={styles.titleArea}>
            <h3 className={styles.title}>
              {fillTemplate(text.count, { titulo: title, total: count })}
            </h3>
            <p className={styles.subtitle}>{subtitle}</p>
          </div>
        </div>

        <div className={styles.rightAction}>
          <span className={styles.actionLabel}>
            {isOpen ? text.hide : text.show}
          </span>
          <ChevronDown
            size={18}
            className={`${styles.chevron} ${isOpen ? styles.rotated : ''}`}
            aria-hidden="true"
          />
        </div>
      </button>
    </div>
  );
}
