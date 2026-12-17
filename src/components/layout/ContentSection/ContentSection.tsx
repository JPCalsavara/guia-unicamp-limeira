import React from 'react';
import { resolveIcon, type IconKey } from '@/content/icons';
import styles from './ContentSection.module.scss';

interface ContentSectionProps {
  id: string;
  frame: 'card' | 'intro' | 'none';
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
  iconSize,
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

  if (frame === 'intro') {
    return (
      <section id={id} className={sectionClass} style={style}>
        {before}
        <div className={styles.sectionIntro}>
          <div className={styles.introHeader}>
            {Icon ? <Icon size={iconSize ?? 24} className={styles.headerIcon} /> : null}
            <div>{heading}</div>
          </div>
        </div>
        {children}
      </section>
    );
  }

  return (
    <section id={id} className={sectionClass} style={style}>
      {before}
      <div className={styles.blockCard}>
        {Icon ? (
          <div className={styles.cardHeader}>
            <Icon size={iconSize ?? 22} className={styles.headerIcon} />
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
