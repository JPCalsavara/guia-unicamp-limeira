'use client';

import React from 'react';
import { GuidePage } from '@/components/layout/GuidePage/GuidePage';
import { ContentSection } from '@/components/layout/ContentSection/ContentSection';
import { BlockList } from '@/components/blocks/BlockRenderer/BlockRenderer';
import { getPageTopics } from '@/data/contentCatalog';
import { useGuidePage } from '@/content/useGuidePage';
import styles from './campus.module.scss';

const campusTopics = getPageTopics('campus');

export default function CampusPage() {
  const content = useGuidePage('campus');
  return (
    <GuidePage
      header={content.header}
      sidebarTitle={content.sidebarTitle}
      topics={campusTopics}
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
