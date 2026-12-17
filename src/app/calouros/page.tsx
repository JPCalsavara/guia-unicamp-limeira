'use client';

import React from 'react';
import { GuidePage } from '@/components/layout/GuidePage/GuidePage';
import { ContentSection } from '@/components/layout/ContentSection/ContentSection';
import { BlockList } from '@/components/blocks/BlockRenderer/BlockRenderer';
import { getPageTopics } from '@/data/contentCatalog';
import { useGuidePage } from '@/content/useGuidePage';
import styles from './calouros.module.scss';

const calourosTopics = getPageTopics('calouros');

export default function CalourosPage() {
  const content = useGuidePage('calouros');
  return (
    <GuidePage
      header={content.header}
      sidebarTitle={content.sidebarTitle}
      topics={calourosTopics}
      className={styles.page}
    >
      {content.sections.map((section) => (
        <ContentSection
          key={section.id}
          id={section.id}
          frame={section.frame}
          icon={section.icon}
          iconSize={24}
          title={section.title}
          subtitle={section.subtitle}
        >
          <BlockList blocks={section.blocks} />
        </ContentSection>
      ))}
    </GuidePage>
  );
}
