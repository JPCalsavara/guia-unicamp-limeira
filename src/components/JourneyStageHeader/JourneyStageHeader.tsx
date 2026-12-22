'use client';

import React from 'react';
import { CheckCircle2, ListOrdered } from 'lucide-react';
import { JourneyStage } from '@/components/JourneyFilter/JourneyFilter';
import styles from './JourneyStageHeader.module.scss';
import content from '@/content/data/journeyStages.json';
import text from '@/content/ui/journeyStageHeader.json';
import { resolveIcon, type IconKey } from '@/content/icons';

interface StageMeta {
  title: string;
  subtitle: string;
  badge: string;
  icon: IconKey;
  goals: string[];
}

type StageSet = Record<Exclude<JourneyStage, 'all'>, StageMeta>;

const academicStageMeta: StageSet = content.academico as StageSet;

const careerStageMeta: StageSet = content.carreira as StageSet;

interface JourneyStageHeaderProps {
  stage: Exclude<JourneyStage, 'all'>;
  pageContext: 'academico' | 'carreira';
  onReset: () => void;
}

export function JourneyStageHeader({ stage, pageContext, onReset }: JourneyStageHeaderProps) {
  const meta = pageContext === 'academico' ? academicStageMeta[stage] : careerStageMeta[stage];
  const Icon = resolveIcon(meta.icon);

  return (
    <div className={styles.headerCard}>
      <div className={styles.headerTop}>
        <div className={styles.titleArea}>
          <div className={styles.stageIconBadge}>
            <Icon size={22} aria-hidden="true" />
          </div>
          <div className={styles.badgeAndTitle}>
            <span className={styles.stagePill}>{meta.badge}</span>
            <h2 className={styles.title}>{meta.title}</h2>
          </div>
        </div>

        <button
          type="button"
          onClick={onReset}
          className={styles.resetBtn}
          aria-label={text.resetAriaLabel}
        >
          {text.reset}
        </button>
      </div>

      <p className={styles.subtitle}>{meta.subtitle}</p>

      <div className={styles.goalsContainer}>
        <h3 className={styles.goalsHeading}>
          <ListOrdered size={15} aria-hidden="true" />
          <span>{text.goalsHeading}</span>
        </h3>
        <ul className={styles.goalsList}>
          {meta.goals.map((goal, idx) => (
            <li key={idx} className={styles.goalItem}>
              <CheckCircle2 size={15} className={styles.checkIcon} aria-hidden="true" />
              <span>{goal}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
