import React from 'react';
import { careerSurveyData } from '@/data/careerExpanded';
import { SectionCard } from '@/components/layout/ContentSection/ContentSection';
import { ActionButton } from '@/components/blocks/ActionButton/ActionButton';

// Pesquisa salarial de referencia, lida de src/data/careerExpanded.
export function SalarySurvey() {
  return (
    <SectionCard
      icon="dollar-sign"
      iconSize={24}
      title={careerSurveyData.title}
      subtitle={<>Consulte o mapeamento consolidado do mercado nacional realizado pelo {careerSurveyData.source}.</>}
    >
      <div style={{ marginBottom: '1.5rem' }}>
        <ActionButton
          action={{ label: 'Acessar Relatório da Pesquisa Salarial 2026', href: careerSurveyData.url, external: true }}
        />
      </div>

      <div>
        <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
          <strong>Nota:</strong> Em conformidade com as diretrizes do projeto (ADR 0004), dados brutos e voláteis de salários não são transcritos diretamente no Guia. Consulte o relatório oficial no link acima para obter informações atualizadas sobre faixas salariais, regimes de contratação e retorno sobre o investimento de tecnologias.
        </p>
      </div>
    </SectionCard>
  );
}
