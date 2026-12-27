'use client';

import React from 'react';
import { DocSidebar, type TopicItem } from '@/components/DocSidebar/DocSidebar';
import { PageHeader } from '@/components/layout/PageHeader/PageHeader';
import type { PageHeaderContent } from '@/content/schema';
import styles from './GuidePage.module.scss';

interface GuidePageProps {
  header: PageHeaderContent;
  sidebarTitle?: string;
  topics: TopicItem[];
  // Classe da pagina que ajusta os tokens de componente --guide-* e --section-*
  className?: string;
  // Elementos exibidos acima das secoes, como filtros de jornada
  beforeContent?: React.ReactNode;
  // Elementos exibidos depois das secoes, como o alternador de topicos secundarios
  afterContent?: React.ReactNode;
  children: React.ReactNode;
}

// Esqueleto compartilhado das paginas de guia: cabecalho, sumario lateral
// e area principal de secoes.
export function GuidePage({
  header,
  sidebarTitle,
  topics,
  className,
  beforeContent,
  afterContent,
  children,
}: GuidePageProps) {
  return (
    <div className={`${styles.container} ${className ?? ''}`.trim()}>
      <PageHeader content={header} />

      <div className={styles.contentWithSidebar}>
        <aside className={styles.sidebarAside}>
          <DocSidebar topics={topics} title={sidebarTitle} />
        </aside>

        <div className={styles.mainContentArea}>
          {beforeContent}
          {children}
          {afterContent}
        </div>
      </div>
    </div>
  );
}
