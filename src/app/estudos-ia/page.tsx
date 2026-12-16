'use client';

import React from 'react';
import { GuidePage } from '@/components/layout/GuidePage/GuidePage';
import { ContentSection } from '@/components/layout/ContentSection/ContentSection';
import { BlockList } from '@/components/blocks/BlockRenderer/BlockRenderer';
import { getPageTopics } from '@/data/contentCatalog';
import { getGuidePage } from '@/content';
import styles from './estudos-ia.module.scss';

const content = getGuidePage('estudos-ia');
const aiTopics = getPageTopics('estudos-ia');

export default function EstudosIaPage() {
  return (
    <GuidePage
      header={content.header}
      sidebarTitle={content.sidebarTitle}
      topics={aiTopics}
      className={styles.page}
    >
      {content.sections.map((section) => (
        <ContentSection
          key={section.id}
          id={section.id}
          frame={section.frame}
          icon={section.icon}
          title={section.title}
          subtitle={section.subtitle}
        >
          <BlockList blocks={section.blocks} />
        </ContentSection>
      ))}
    </GuidePage>
  );
}
