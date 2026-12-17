'use client';

import React from 'react';
import { resolveIcon, type IconKey } from '@/content/icons';
import { useTopicTracker } from '@/hooks/useTopicTracker';
import { TopicActionContext } from './TopicActionContext';
import styles from './ContentSection.module.scss';

interface SectionCardProps {
  id?: string;
  icon?: IconKey;
  iconSize?: number;
  title?: string;
  subtitle?: React.ReactNode;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

// Cartao com cabecalho de icone, titulo e subtitulo. Usado pela secao e por
// cartoes aninhados dentro de secoes sem quadro.
export function SectionCard({ id, icon, iconSize, title, subtitle, style, children }: SectionCardProps) {
  const Icon = icon ? resolveIcon(icon) : null;
  const heading = (
    <>
      {title ? <h2 className={styles.cardTitle}>{title}</h2> : null}
      {subtitle ? <p className={styles.cardSubtitle}>{subtitle}</p> : null}
    </>
  );

  return (
    <div id={id} className={styles.blockCard} style={style}>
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
  );
}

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
  track?: { topicId: string; topicTitle: string };
  children: React.ReactNode;
}

type SectionBodyProps = Omit<ContentSectionProps, 'track'> & {
  sectionRef?: React.Ref<HTMLElement>;
};

function SectionBody({
  id,
  frame,
  icon,
  iconSize,
  title,
  subtitle,
  className,
  style,
  before,
  sectionRef,
  children,
}: SectionBodyProps) {
  const sectionClass = `${styles.sectionBlock} ${className ?? ''}`.trim();

  if (frame === 'none') {
    return (
      <section id={id} ref={sectionRef} className={sectionClass} style={style}>
        {before}
        {children}
      </section>
    );
  }

  if (frame === 'intro') {
    const Icon = icon ? resolveIcon(icon) : null;
    return (
      <section id={id} ref={sectionRef} className={sectionClass} style={style}>
        {before}
        <div className={styles.sectionIntro}>
          <div className={styles.introHeader}>
            {Icon ? <Icon size={iconSize ?? 24} className={styles.headerIcon} /> : null}
            <div>
              {title ? <h2 className={styles.cardTitle}>{title}</h2> : null}
              {subtitle ? <p className={styles.cardSubtitle}>{subtitle}</p> : null}
            </div>
          </div>
        </div>
        {children}
      </section>
    );
  }

  return (
    <section id={id} ref={sectionRef} className={sectionClass} style={style}>
      {before}
      <SectionCard icon={icon} iconSize={iconSize} title={title} subtitle={subtitle}>
        {children}
      </SectionCard>
    </section>
  );
}

function TrackedSection({ track, ...props }: SectionBodyProps & { track: { topicId: string; topicTitle: string } }) {
  const { ref, recordInteraction } = useTopicTracker(track);
  return (
    <TopicActionContext.Provider value={recordInteraction}>
      <SectionBody {...props} sectionRef={ref as React.Ref<HTMLElement>} />
    </TopicActionContext.Provider>
  );
}

// Secao de conteudo das paginas de guia. A aparencia e ajustada pela pagina
// por meio dos tokens de componente --section-*.
export function ContentSection({ track, ...props }: ContentSectionProps) {
  if (track) {
    return <TrackedSection track={track} {...props} />;
  }
  return <SectionBody {...props} />;
}
