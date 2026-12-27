import React from 'react';
import { BadgeCheck } from 'lucide-react';
import type { MuralAnswer } from '@/data/mural';
import styles from './mural.module.scss';
import text from '@/content/ui/mural.json';

interface OfficialAnswerProps {
  answer: MuralAnswer;
}

export function OfficialAnswer({ answer }: OfficialAnswerProps) {
  return (
    <div
      className={styles.officialAnswer}
      role="note"
      aria-label={text.officialAnswer.ariaLabel}
    >
      <span className={styles.officialBadge}>
        <BadgeCheck size={14} aria-hidden="true" />
        <span>{text.officialAnswer.label}</span>
      </span>
      <span className={styles.officialRole}>{answer.authorRole}</span>
      <p className={styles.officialText}>{answer.conteudo}</p>
    </div>
  );
}
