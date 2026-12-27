import React from 'react';
import type { TableBlock, TableCell, TableColumn, TableRow } from '@/content/schema';
import { tableDatasets } from '@/content/datasets';
import styles from './Table.module.scss';

function Cell({ cell }: { cell: TableCell }) {
  return (
    <>
      {cell.pill ? <span className={`${styles.pill} ${styles[cell.pill.tone]}`}>{cell.pill.label}</span> : null}
      {cell.text ? <span>{cell.text}</span> : null}
      {cell.note ? <p className={styles.note}>{cell.note}</p> : null}
    </>
  );
}

// Tabela com rolagem horizontal no celular. A primeira celula de cada linha
// pode ser o cabecalho da linha; colunas e etiquetas aceitam tom.
export function Table({
  id,
  ariaLabel,
  columns,
  rows,
}: {
  id?: string;
  ariaLabel?: string;
  columns: TableColumn[];
  rows: TableRow[];
}) {
  return (
    <div id={id} className={styles.wrapper}>
      <table className={styles.table} aria-label={ariaLabel}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.label} scope="col" className={column.tone ? styles[`col-${column.tone}`] : undefined}>
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={row.header ?? rowIndex}>
              {row.header ? <th scope="row">{row.header}</th> : null}
              {row.cells.map((cell, index) => (
                <td key={index}>
                  <Cell cell={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Bloco de tabela: linhas do conteudo ou de um conjunto de src/data.
export function TableBlockView({ id, ariaLabel, columns, rows, source }: Omit<TableBlock, 'type'>) {
  return <Table id={id} ariaLabel={ariaLabel} columns={columns} rows={source ? tableDatasets(source) : (rows ?? [])} />;
}
