import React from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import type { LinksBlock } from '@/content/schema';
import { Grid } from '@/components/blocks/Grid/Grid';
import styles from './Links.module.scss';

type LinkItem = LinksBlock['items'][number];

function LinkBody({ item, external }: { item: LinkItem; external: boolean }) {
  const Icon = external ? ExternalLink : ArrowRight;
  return (
    <>
      <span className={styles.header}>
        <span className={styles.title}>{item.title}</span>
        <Icon size={16} className={styles.icon} aria-hidden="true" />
      </span>
      {item.description ? <span className={styles.description}>{item.description}</span> : null}
      {item.meta ? <span className={styles.meta}>{item.meta}</span> : null}
    </>
  );
}

// Lista de links para fontes e documentos oficiais. Enderecos internos usam
// o roteador; os demais abrem em nova janela.
export function Links({ items }: Omit<LinksBlock, 'type'>) {
  return (
    <Grid columns={2}>
      {items.map((item) => {
        const internal = item.href.startsWith('/');
        return internal ? (
          <Link key={item.href} href={item.href} className={styles.card}>
            <LinkBody item={item} external={false} />
          </Link>
        ) : (
          <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" className={styles.card}>
            <LinkBody item={item} external />
          </a>
        );
      })}
    </Grid>
  );
}
