'use client';

import React from 'react';
import styles from './JourneyFilter.module.scss';
import text from '@/content/ui/journeyFilter.json';
import { resolveIcon, type IconKey } from '@/content/icons';

export type JourneyStage = 'all' | 'calouro' | 'meio' | 'formando';

interface JourneyFilterProps {
  currentStage: JourneyStage;
  onSelectStage: (stage: JourneyStage) => void;
  pageContext: 'academico' | 'carreira';
}

interface StageOption {
  key: JourneyStage;
  label: string;
  badge: string;
  description: string;
  icon: IconKey;
}

const stages: StageOption[] = text.stages as StageOption[];

export function JourneyFilter({ currentStage, onSelectStage, pageContext }: JourneyFilterProps) {
  const handleStageClick = (stageKey: JourneyStage) => {
    onSelectStage(stageKey);
    if (stageKey !== 'all') {
      setTimeout(() => {
        const el = document.getElementById('trilha-prioritaria');
        if (el) {
          const yOffset = -85;
          const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 100);
    }
  };

  return (
    <section className={styles.journeyContainer} aria-label={text.ariaLabel}>
      <div className={styles.journeyHeader}>
        <span className={styles.journeyTag}>{text.tag}</span>
        <h2 className={styles.journeyTitle}>{text.title}</h2>
        <p className={styles.journeySubtitle}>
          {text.subtitle[pageContext]}
        </p>
      </div>

      <div className={styles.stageGrid} role="group" aria-label={text.optionsAriaLabel}>
        {stages.map((stage) => {
          const Icon = resolveIcon(stage.icon);
          const isActive = currentStage === stage.key;

          return (
            <button
              key={stage.key}
              type="button"
              onClick={() => handleStageClick(stage.key)}
              className={`${styles.stageCard} ${isActive ? styles.stageActive : ''}`}
              aria-pressed={isActive}
            >
              <div className={styles.cardTop}>
                <div className={`${styles.iconWrap} ${isActive ? styles.iconWrapActive : ''}`}>
                  <Icon size={18} aria-hidden="true" />
                </div>
                <span className={styles.stageBadge}>{stage.badge}</span>
              </div>

              <span className={styles.stageLabel}>{stage.label}</span>
              <span className={styles.stageDesc}>{stage.description}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
