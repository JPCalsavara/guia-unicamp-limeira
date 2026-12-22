import React from 'react';
import { resolveIcon } from '@/content/icons';
import type { CardItem, CardsBlock } from '@/content/schema';
import { cardDatasets } from '@/content/datasets';
import { ActionButton } from '@/components/blocks/ActionButton/ActionButton';
import { Grid, type GridColumns } from '@/components/blocks/Grid/Grid';
import { renderEmphasis } from '@/components/blocks/renderEmphasis';
import styles from './Cards.module.scss';

function paragraphsOf(text: CardItem['text']): string[] {
  if (!text) return [];
  return Array.isArray(text) ? text : [text];
}

// Cartao de conteudo. Todos os campos alem do titulo sao opcionais e aparecem
// na ordem: selo, titulo, metadado, texto, lista rotulada, pontos, etiquetas,
// detalhe expansivel e acoes.
export function Card({ item, headingLevel = 'h3' }: { item: CardItem; headingLevel?: 'h3' | 'h4' }) {
  const Heading = headingLevel;
  const Icon = item.icon ? resolveIcon(item.icon) : null;
  const List = item.ordered ? 'ol' : 'ul';
  const className = [styles.card, item.tone ? styles[`tone-${item.tone}`] : '', item.fullWidth ? styles.fullWidth : '']
    .filter(Boolean)
    .join(' ');
  return (
    <article id={item.id} className={className}>
      {Icon || item.badge ? (
        <div className={styles.top}>
          {Icon ? <Icon size={22} className={styles.icon} aria-hidden="true" /> : null}
          {item.badge ? (
            <span className={`${styles.badge} ${styles[`badge-${item.badge.tone ?? 'brand'}`]}`}>{item.badge.label}</span>
          ) : null}
        </div>
      ) : null}
      <Heading className={styles.title}>{item.title}</Heading>
      {item.meta ? <p className={styles.meta}>{item.meta}</p> : null}
      {paragraphsOf(item.text).map((paragraph) => (
        <p key={paragraph} className={styles.text}>
          {renderEmphasis(paragraph)}
        </p>
      ))}
      {item.steps ? (
        <List className={styles.steps}>
          {item.steps.map((step) => (
            <li key={step.label}>
              <strong>{step.label}</strong>
              {` ${step.text}`}
            </li>
          ))}
        </List>
      ) : null}
      {item.points ? (
        <ul className={styles.points}>
          {item.points.map((point) => (
            <li key={point}>{renderEmphasis(point)}</li>
          ))}
        </ul>
      ) : null}
      {item.tags ? (
        <div className={styles.tags}>
          {item.tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
            </span>
          ))}
        </div>
      ) : null}
      {item.detail ? (
        <details className={styles.detail}>
          <summary>{item.detail.label}</summary>
          <p>{renderEmphasis(item.detail.text)}</p>
        </details>
      ) : null}
      {item.actions ? (
        <div className={styles.actions}>
          {item.actions.map((action) => (
            <ActionButton key={action.href} action={action} icon={action.icon} variant="link" />
          ))}
        </div>
      ) : null}
    </article>
  );
}

function defaultColumns(count: number): GridColumns {
  if (count === 1) return 1;
  if (count === 2 || count === 4) return 2;
  return 3;
}

// Grade de cartoes com itens do conteudo ou de um conjunto de src/data. Sem
// columns, uma, duas ou tres colunas conforme a quantidade de itens.
export function Cards({
  id,
  columns,
  headingLevel,
  items: contentItems,
  source,
  style,
}: Omit<CardsBlock, 'type' | 'spacing'> & { style?: React.CSSProperties }) {
  const items = source ? cardDatasets(source) : (contentItems ?? []);
  return (
    <div style={style}>
      <Grid id={id} columns={columns ?? defaultColumns(items.length)}>
        {items.map((item) => (
          <Card key={item.id ?? item.title} item={item} headingLevel={headingLevel} />
        ))}
      </Grid>
    </div>
  );
}
