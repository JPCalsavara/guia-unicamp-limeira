import React from 'react';
import { resolveIcon } from '@/content/icons';
import type { HeadingBlock } from '@/content/schema';
import styles from './Heading.module.scss';

const TAGS = { 2: 'h2', 3: 'h3', 4: 'h4' } as const;

// Titulo interno de uma secao. O nivel define a tag e o tamanho; icone,
// subtitulo e divisor sao opcionais.
export function Heading({
  id,
  level = 3,
  icon,
  title,
  subtitle,
  divider,
  style,
}: Omit<HeadingBlock, 'type' | 'spacing'> & { style?: React.CSSProperties }) {
  const Tag = TAGS[level];
  const Icon = icon ? resolveIcon(icon) : null;
  const className = [styles.heading, styles[`level${level}`], divider ? styles.divider : ''].filter(Boolean).join(' ');
  return (
    <div id={id} className={className} style={style}>
      {Icon ? <Icon size={level === 4 ? 16 : 20} className={styles.icon} aria-hidden="true" /> : null}
      <div className={styles.text}>
        <Tag className={styles.title}>{title}</Tag>
        {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
      </div>
    </div>
  );
}
