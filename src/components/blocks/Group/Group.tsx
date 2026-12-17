import React from 'react';
import type { GroupBlock } from '@/content/schema';
import styles from './Group.module.scss';

// Agrupa blocos sob uma ancora. O modo divided abre o grupo com borda,
// titulo e descricao.
export function Group({
  id,
  variant = 'plain',
  title,
  description,
  style,
  children,
}: Omit<GroupBlock, 'type' | 'blocks' | 'spacing'> & { style?: React.CSSProperties; children: React.ReactNode }) {
  if (variant === 'divided') {
    return (
      <div id={id} className={styles.eletivasArea} style={style}>
        {title ? <h3 className={styles.eletivasTitle}>{title}</h3> : null}
        {description ? <p className={styles.eletivasDesc}>{description}</p> : null}
        {children}
      </div>
    );
  }
  return (
    <div id={id} style={style}>
      {children}
    </div>
  );
}
