import React from 'react';
import type { DataTableBlock, TableCell } from '@/content/schema';
import { padComparisonData } from '@/data/academic';
import styles from './DataTable.module.scss';

const toneClass = { brand: styles.tagBlue, accent: styles.tagGreen } as const;

function resolveRows({ rows, source }: Pick<DataTableBlock, 'rows' | 'source'>): { header: string; cells: TableCell[] }[] {
  if (source?.dataset === 'padComparison') {
    const [withLabel, withoutLabel] = source.pills;
    return padComparisonData.map((item) => ({
      header: item.criterion,
      cells: [
        { pill: { label: withLabel, tone: 'brand' }, text: item.withScholarship },
        { pill: { label: withoutLabel, tone: 'accent' }, text: item.withoutScholarship },
      ],
    }));
  }
  return rows ?? [];
}

// Tabela comparativa com cabecalho de linha e etiquetas opcionais nas celulas.
export function DataTable({ ariaLabel, columns, rows, source }: Omit<DataTableBlock, 'type'>) {
  return (
    <div className={styles.gdeTableContainer}>
      <table className={styles.gdeTable} aria-label={ariaLabel}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.label} scope="col" className={column.tone ? toneClass[column.tone] : undefined}>
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {resolveRows({ rows, source }).map((row) => (
            <tr key={row.header}>
              <th scope="row">{row.header}</th>
              {row.cells.map((cell, index) => (
                <td key={index}>
                  {cell.pill ? (
                    <>
                      <span className={`${styles.pillTag} ${toneClass[cell.pill.tone]}`}>{cell.pill.label}</span>{' '}
                      {cell.text}
                    </>
                  ) : (
                    cell.text
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
