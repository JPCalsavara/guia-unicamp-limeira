import React from 'react';
import type { MatrixTableBlock } from '@/content/schema';
import styles from './MatrixTable.module.scss';

const tagClass = {
  allowed: styles.tagAllowed,
  forbidden: styles.tagForbidden,
  flexible: styles.tagFlexible,
} as const;

// Matriz de modalidades com etiqueta de compatibilidade e observacao.
export function MatrixTable({ id, columns, rows }: Omit<MatrixTableBlock, 'type'>) {
  return (
    <div id={id} className={styles.matrixWrapper}>
      <table className={styles.matrixTable}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name}>
              <td>
                <strong>{row.name}</strong>
              </td>
              <td>{row.duration}</td>
              <td>
                <span className={tagClass[row.compatibility.tone]}>{row.compatibility.tag}</span>
                <p className={styles.note}>{row.compatibility.note}</p>
              </td>
              <td>{row.details}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
