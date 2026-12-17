'use client';

import React from 'react';
import { GuidePage } from '@/components/layout/GuidePage/GuidePage';
import { ContentSection } from '@/components/layout/ContentSection/ContentSection';
import { BlockList } from '@/components/blocks/BlockRenderer/BlockRenderer';
import type { GuidePageContent } from '@/content/schema';

// Pagina de um curso: o sumario lateral sai das proprias secoes do documento.
export function CoursePageView({ content }: { content: GuidePageContent }) {
  const topics = content.sections
    .filter((section) => section.title)
    .map((section) => ({ id: section.id, title: section.title as string }));

  return (
    <GuidePage header={content.header} sidebarTitle={content.sidebarTitle} topics={topics}>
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
