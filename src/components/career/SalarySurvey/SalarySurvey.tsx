import React from 'react';
import { careerSurveyData } from '@/data/careerExpanded';
import { SectionCard } from '@/components/layout/ContentSection/ContentSection';
import { ActionButton } from '@/components/blocks/ActionButton/ActionButton';
import text from '@/content/ui/salarySurvey.json';
import { fillTemplate } from '@/content/template';

// Pesquisa salarial de referencia, lida de src/data/careerExpanded.
export function SalarySurvey() {
  return (
    <SectionCard
      icon="dollar-sign"
      iconSize={24}
      title={careerSurveyData.title}
      subtitle={fillTemplate(text.subtitle, { fonte: careerSurveyData.source })}
    >
      <div style={{ marginBottom: '1.5rem' }}>
        <ActionButton
          action={{ label: text.action, href: careerSurveyData.url, external: true }}
        />
      </div>

      <div>
        <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
          <strong>{text.noteLabel}</strong> {text.note}
        </p>
      </div>
    </SectionCard>
  );
}
