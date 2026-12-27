import React from 'react';
import styles from './Flow.module.scss';

export type FlowGap = 'sm' | 'md' | 'lg' | 'xl';

interface FlowProps {
  id?: string;
  // sm entre linhas de uma lista, md entre itens, lg entre blocos, xl entre subsecoes
  gap?: FlowGap;
  className?: string;
  children: React.ReactNode;
}

// Coluna com espacamento vertical padronizado entre os filhos.
export function Flow({ id, gap = 'lg', className, children }: FlowProps) {
  return (
    <div id={id} className={`${styles.flow} ${styles[gap]} ${className ?? ''}`.trim()}>
      {children}
    </div>
  );
}
