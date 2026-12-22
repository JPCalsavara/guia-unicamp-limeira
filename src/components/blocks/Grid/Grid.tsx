import React from 'react';
import styles from './Grid.module.scss';

export type GridColumns = 1 | 2 | 3;

// Grade responsiva compartilhada pelos blocos: uma coluna no celular e ate
// tres no desktop.
export function Grid({
  columns = 3,
  id,
  className,
  children,
}: {
  columns?: GridColumns;
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div id={id} className={[styles.grid, styles[`cols${columns}`], className].filter(Boolean).join(' ')}>
      {children}
    </div>
  );
}
