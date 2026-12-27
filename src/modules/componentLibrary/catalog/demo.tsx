import React from 'react';
import { Info } from 'lucide-react';
import styles from './demo.module.scss';

// Aviso para componentes globais que ja estao montados no layout da pagina.
export function LiveElsewhere({ text }: { text: string }) {
  return (
    <p className={styles.notice}>
      <Info size={18} aria-hidden="true" />
      <span>{text}</span>
    </p>
  );
}

// Botao neutro usado pelos exemplos para abrir modais e disparar acoes.
export function OpenButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" className={styles.button} onClick={onClick}>
      {label}
    </button>
  );
}
