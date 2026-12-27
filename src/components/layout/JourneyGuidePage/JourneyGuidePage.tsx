'use client';

import React from 'react';
import type { TopicItem } from '@/components/DocSidebar/DocSidebar';
import { GuidePage } from '@/components/layout/GuidePage/GuidePage';
import { ContentSection } from '@/components/layout/ContentSection/ContentSection';
import { BlockList } from '@/components/blocks/BlockRenderer/BlockRenderer';
import { JourneyFilter } from '@/components/JourneyFilter/JourneyFilter';
import { JourneyStageHeader } from '@/components/JourneyStageHeader/JourneyStageHeader';
import { SecondarySectionsToggle } from '@/components/SecondarySectionsToggle/SecondarySectionsToggle';
import { MobileTopicPills } from '@/components/MobileTopicPills/MobileTopicPills';
import { useJourneyStage } from '@/hooks/useJourneyStage';
import { useSectionCoordinator } from '@/sectionCoordinator/useSectionCoordinator';
import type { GuidePageContent } from '@/content/schema';
import styles from './JourneyGuidePage.module.scss';

interface JourneyGuidePageProps {
  content: GuidePageContent;
  topics: TopicItem[];
  pageContext: 'academico' | 'carreira';
  // Classe da pagina que ajusta os tokens --guide-*, --section-* e --journey-*
  className?: string;
}

// Pagina de guia organizada pela etapa da jornada. A etapa selecionada destaca
// e prioriza as secoes correspondentes; as demais ficam recolhidas ao final.
export function JourneyGuidePage({ content, topics, pageContext, className }: JourneyGuidePageProps) {
  const { stage: journeyStage, selectStage: setJourneyStage } = useJourneyStage('all');

  const stageById = new Map(
    content.sections.flatMap((section) => (section.stage ? [[section.id, section.stage] as const] : []))
  );
  // Ordem das secoes com etapa selecionada; por padrao, a ordem do documento
  const orderedIds = content.journey?.order ?? content.sections.map((section) => section.id);

  const { hasSecondarySections, getSectionProps, priorityHeaderProps, secondaryToggleProps } =
    useSectionCoordinator({
      journeyStage,
      sections: orderedIds.flatMap((id) => {
        const stage = stageById.get(id);
        return stage ? [{ id, stage: stage.key }] : [];
      }),
    });

  const isHighlighted = (sectionId: string) =>
    journeyStage !== 'all' && stageById.get(sectionId)?.key === journeyStage;

  const displayedTopics =
    journeyStage === 'all'
      ? topics
      : [...topics.filter((topic) => isHighlighted(topic.id)), ...topics.filter((topic) => !isHighlighted(topic.id))];

  const renderStageBadge = (sectionId: string) => {
    const stage = stageById.get(sectionId);
    if (!stage) return null;
    return (
      <div className={styles.stageFocusBadge}>
        {isHighlighted(sectionId) ? `${content.journey?.highlightPrefix} ${stage.label}` : stage.label}
      </div>
    );
  };

  return (
    <GuidePage
      header={content.header}
      sidebarTitle={content.sidebarTitle}
      topics={displayedTopics}
      className={className}
      beforeContent={
        <>
          <MobileTopicPills topics={displayedTopics} />
          <JourneyFilter currentStage={journeyStage} onSelectStage={setJourneyStage} pageContext={pageContext} />
          {journeyStage !== 'all' && (
            <div id="trilha-prioritaria" style={priorityHeaderProps.style}>
              <JourneyStageHeader stage={journeyStage} pageContext={pageContext} onReset={() => setJourneyStage('all')} />
            </div>
          )}
        </>
      }
      afterContent={
        journeyStage !== 'all' &&
        hasSecondarySections && (
          <SecondarySectionsToggle
            isOpen={secondaryToggleProps.isOpen}
            onToggle={secondaryToggleProps.onToggle}
            count={secondaryToggleProps.count}
            title={content.journey?.secondaryTitle ?? ''}
            subtitle={content.journey?.secondarySubtitle ?? ''}
          />
        )
      }
    >
      {content.sections.map((section) => (
        <ContentSection
          key={section.id}
          id={section.id}
          frame={section.frame}
          icon={section.icon}
          title={section.title}
          subtitle={section.subtitle}
          track={section.track}
          className={`${styles.section} ${isHighlighted(section.id) ? styles.highlightStage : ''}`}
          style={getSectionProps(section.id).style}
          before={renderStageBadge(section.id)}
        >
          <BlockList blocks={section.blocks} />
        </ContentSection>
      ))}
    </GuidePage>
  );
}
