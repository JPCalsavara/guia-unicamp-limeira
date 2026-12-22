import React from 'react';
import Image from 'next/image';
import type { MediaBlock } from '@/content/schema';
import { Grid } from '@/components/blocks/Grid/Grid';
import styles from './Media.module.scss';

type MediaItem = MediaBlock['items'][number];

function MediaFigure({ item, single }: { item: MediaItem; single: boolean }) {
  return (
    <figure className={single ? `${styles.figure} ${styles.single}` : styles.figure}>
      <div className={styles.frame}>
        <Image
          src={item.image.src}
          alt={item.image.alt}
          width={item.image.width}
          height={item.image.height}
          className={styles.image}
          loading="lazy"
        />
      </div>
      {item.tag || item.title || item.description || item.caption ? (
        <figcaption className={styles.caption}>
          {item.tag ? <span className={styles.tag}>{item.tag}</span> : null}
          {item.title ? <h3 className={styles.title}>{item.title}</h3> : null}
          {item.description ? <p className={styles.description}>{item.description}</p> : null}
          {item.caption ? <span className={styles.captionText}>{item.caption}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}

// Imagens com legenda. Um item ocupa a largura toda; varios formam uma grade
// de duas colunas.
export function Media({ items }: Omit<MediaBlock, 'type'>) {
  if (items.length === 1) {
    return <MediaFigure item={items[0]} single />;
  }
  return (
    <Grid columns={2}>
      {items.map((item) => (
        <MediaFigure key={item.image.src} item={item} single={false} />
      ))}
    </Grid>
  );
}
