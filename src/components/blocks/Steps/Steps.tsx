import React from 'react';
import { stepDatasets } from '@/content/datasets';
import type { StepsBlock } from '@/content/schema';
import { Grid } from '@/components/blocks/Grid/Grid';
import styles from './Steps.module.scss';

interface StepView {
  id?: string;
  marker: string;
  title: string;
  text: string;
  detail?: string;
}

function toSteps({ items, source }: Pick<StepsBlock, 'items' | 'source'>): StepView[] {
  if (source) {
    return stepDatasets[source.dataset].map((step) => ({
      marker: `${source.badgePrefix} ${step.stepNumber}`,
      title: step.title,
      text: step.description,
      detail: step.detail,
    }));
  }
  return (items ?? []).map((item, index) => ({
    id: item.id,
    marker: item.badge ?? String(index + 1),
    title: item.title,
    text: item.text,
    detail: item.detail,
  }));
}

// Etapas, fases ou periodos em sequencia. O marcador e o selo do item, o
// prefixo do conjunto de dados seguido do numero ou, na falta dos dois, o
// numero da etapa.
export function Steps({ id, headingLevel = 'h4', items, source }: Omit<StepsBlock, 'type'>) {
  const Heading = headingLevel;
  const steps = toSteps({ items, source });
  return (
    <Grid id={id} columns={3}>
      {steps.map((step) => (
        <div key={step.title} id={step.id} className={styles.step}>
          <span className={styles.marker}>{step.marker}</span>
          <Heading className={styles.title}>{step.title}</Heading>
          <p className={styles.text}>{step.text}</p>
          {step.detail ? <p className={styles.detail}>{step.detail}</p> : null}
        </div>
      ))}
    </Grid>
  );
}
