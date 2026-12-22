import React from 'react';
import { bsiVsTadsCoordinatorData } from '@/data/careerExpanded';
import { SectionCard } from '@/components/layout/ContentSection/ContentSection';
import { Table } from '@/components/blocks/Table/Table';

// Comparativo entre BSI e TADS com orientacao da coordenacao,
// lido de src/data/careerExpanded.
export function BsiTadsCoordination() {
  return (
    <SectionCard
      icon="graduation-cap"
      iconSize={24}
      title={bsiVsTadsCoordinatorData.title}
      subtitle={bsiVsTadsCoordinatorData.description}
    >
      <Table
        id="comparativo-matrizes-tempo"
        columns={[
          { label: 'Eixo Avaliado' },
          { label: 'Bacharelado em Sistemas de Informação' },
          { label: 'Tecnologia em Análise e Desenvolvimento de Sistemas' },
          { label: 'Orientacao da Coordenacao', tone: 'accent' },
        ]}
        rows={bsiVsTadsCoordinatorData.comparativos.map((row) => ({
          header: row.eixo,
          cells: [{ text: row.bsi }, { text: row.tads }, { text: row.recomendacaoCoordenador }],
        }))}
      />
    </SectionCard>
  );
}
