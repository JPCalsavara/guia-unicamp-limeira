import React from 'react';
import { internshipVsTraineeData, marketVsResearchData } from '@/data/careerExpanded';
import type { ComparisonDataset, ComparisonMatrixBlock } from '@/content/schema';
import styles from './ComparisonMatrix.module.scss';

// Linhas de cada conjunto de src/data, com o criterio na primeira celula.
const datasets: Record<ComparisonDataset, string[][]> = {
  internshipVsTrainee: internshipVsTraineeData.map((row) => [row.criterion, row.estagio, row.trainee, row.junior]),
  marketVsResearch: marketVsResearchData.map((row) => [row.criterion, row.mercado, row.pesquisa]),
};

// Matriz comparativa lida de um conjunto de dados de carreira.
export function ComparisonMatrix({ source, columns }: Omit<ComparisonMatrixBlock, 'type'>) {
  return (
    <div className={styles.comparisonTableWrapper}>
      <table className={styles.comparisonTable}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {datasets[source].map(([criterion, ...cells], index) => (
            <tr key={index}>
              <td>
                <strong>{criterion}</strong>
              </td>
              {cells.map((cell, cellIndex) => (
                <td key={cellIndex}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
