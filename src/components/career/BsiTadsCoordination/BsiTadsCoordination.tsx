import React from 'react';
import { bsiVsTadsCoordinatorData } from '@/data/careerExpanded';
import { SectionCard } from '@/components/layout/ContentSection/ContentSection';
import matrixStyles from '@/components/blocks/ComparisonMatrix/ComparisonMatrix.module.scss';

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
      <div id="comparativo-matrizes-tempo" className={matrixStyles.comparisonTableWrapper}>
        <table className={matrixStyles.comparisonTable}>
          <thead>
            <tr>
              <th>Eixo Avaliado</th>
              <th>Bacharelado em Sistemas de Informação</th>
              <th>Tecnologia em Análise e Desenvolvimento de Sistemas</th>
              <th>Orientacao da Coordenacao</th>
            </tr>
          </thead>
          <tbody>
            {bsiVsTadsCoordinatorData.comparativos.map((row, idx) => (
              <tr key={idx}>
                <td>
                  <strong>{row.eixo}</strong>
                </td>
                <td>{row.bsi}</td>
                <td>{row.tads}</td>
                <td style={{ color: 'var(--color-accent)', fontWeight: 600 }}>{row.recomendacaoCoordenador}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionCard>
  );
}
