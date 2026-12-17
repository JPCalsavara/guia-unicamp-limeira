import React from 'react';
import { resolveIcon, type IconKey } from '@/content/icons';
import styles from './ContentSection.module.scss';

interface ContentSectionProps {
  id: string;
  frame: 'card' | 'none';
  icon?: IconKey;
  iconSize?: number;
  title?: string;
  subtitle?: string;
  className?: string;
  style?: React.CSSProperties;
  // Elemento exibido antes do cartao, como o selo de etapa da jornada
  before?: React.ReactNode;
  children: React.ReactNode;
}

// Secao de conteudo das paginas de guia. A aparencia e ajustada pela pagina
// por meio dos tokens de componente --section-*.
export function ContentSection({
  id,
  frame,
  icon,
  iconSize = 22,
  title,
  subtitle,
  className,
  style,
  before,
  children,
}: ContentSectionProps) {
  const sectionClass = `${styles.sectionBlock} ${className ?? ''}`.trim();

  if (frame === 'none') {
    return (
      <section id={id} className={sectionClass} style={style}>
        {before}
        {children}
      </section>
    );
  }

  const Icon = icon ? resolveIcon(icon) : null;
  const heading = (
    <>
      {title ? <h2 className={styles.cardTitle}>{title}</h2> : null}
      {subtitle ? <p className={styles.cardSubtitle}>{subtitle}</p> : null}
    </>
  );

  return (
    <section id={id} className={sectionClass} style={style}>
      {before}
      <div className={styles.blockCard}>
        {Icon ? (
          <div className={styles.cardHeader}>
            <Icon size={iconSize} className={styles.headerIcon} />
            <div>{heading}</div>
          </div>
        ) : (
          heading
        )}
        {children}
      </div>
    </section>
  );
}
