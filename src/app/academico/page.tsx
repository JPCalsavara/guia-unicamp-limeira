'use client';

import React from 'react';
import { GuidePage } from '@/components/layout/GuidePage/GuidePage';
import { ContentSection } from '@/components/layout/ContentSection/ContentSection';
import { BlockList } from '@/components/blocks/BlockRenderer/BlockRenderer';
import { JourneyFilter } from '@/components/JourneyFilter/JourneyFilter';
import { JourneyStageHeader } from '@/components/JourneyStageHeader/JourneyStageHeader';
import { SecondarySectionsToggle } from '@/components/SecondarySectionsToggle/SecondarySectionsToggle';
import { MobileTopicPills } from '@/components/MobileTopicPills/MobileTopicPills';
import { useJourneyStage } from '@/hooks/useJourneyStage';
import { useSectionCoordinator } from '@/sectionCoordinator/useSectionCoordinator';
import { getPageTopics } from '@/data/contentCatalog';
import { getGuidePage } from '@/content';
import styles from './academico.module.scss';

const content = getGuidePage('academico');
const academicTopics = getPageTopics('academico');

// Etapa da jornada de cada secao, lida do conteudo da pagina
const sectionStages = new Map(
  content.sections.flatMap((section) => (section.stage ? [[section.id, section.stage] as const] : []))
);

export default function AcademicoPage() {
  const { stage: journeyStage, selectStage: setJourneyStage } = useJourneyStage('all');
  const { hasSecondarySections, getSectionProps, priorityHeaderProps, secondaryToggleProps } =
    useSectionCoordinator({
      journeyStage,
      sections: content.sections.flatMap((section) =>
        section.stage ? [{ id: section.id, stage: section.stage.key }] : []
      ),
    });

  const isHighlighted = (sectionId: string) =>
    journeyStage !== 'all' && sectionStages.get(sectionId)?.key === journeyStage;

  const displayedTopics =
    journeyStage === 'all'
      ? academicTopics
      : [
          ...academicTopics.filter((topic) => isHighlighted(topic.id)),
          ...academicTopics.filter((topic) => !isHighlighted(topic.id)),
        ];

  const renderStageBadge = (sectionId: string) => {
    const stage = sectionStages.get(sectionId);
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
      topics={displayedTopics}
      className={styles.page}
      beforeContent={
        <>
          <MobileTopicPills topics={displayedTopics} />
          <JourneyFilter currentStage={journeyStage} onSelectStage={setJourneyStage} pageContext="academico" />
          {journeyStage !== 'all' && (
            <div id="trilha-prioritaria" style={priorityHeaderProps.style}>
              <JourneyStageHeader stage={journeyStage} pageContext="academico" onReset={() => setJourneyStage('all')} />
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
