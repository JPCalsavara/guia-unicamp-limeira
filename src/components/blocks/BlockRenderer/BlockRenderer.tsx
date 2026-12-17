import React from 'react';
import { MapMoradia } from '@/components/MapMoradia/MapMoradia';
import { OrganizationDirectory } from '@/components/OrganizationDirectory/OrganizationDirectory';
import { PartnerShowcase } from '@/components/PartnerShowcase/PartnerShowcase';
import { PromptBox } from '@/components/PromptBox/PromptBox';
import { ShareWhatsAppButton } from '@/components/ShareWhatsAppButton/ShareWhatsAppButton';
import { Alert } from '@/components/blocks/Alert/Alert';
import { ExpandableCards } from '@/components/blocks/ExpandableCards/ExpandableCards';
import { Figure } from '@/components/blocks/Figure/Figure';
import { LinkPanel } from '@/components/blocks/LinkPanel/LinkPanel';
import { PromptAutomation } from '@/components/blocks/PromptAutomation/PromptAutomation';
import { RuleCards } from '@/components/blocks/RuleCards/RuleCards';
import { Subheading } from '@/components/blocks/Subheading/Subheading';
import { ActionCards } from '@/components/blocks/ActionCards/ActionCards';
import { Callout } from '@/components/blocks/Callout/Callout';
import { ChannelCards } from '@/components/blocks/ChannelCards/ChannelCards';
import { ComparisonTable } from '@/components/blocks/ComparisonTable/ComparisonTable';
import { DirectoryCards } from '@/components/blocks/DirectoryCards/DirectoryCards';
import { FeatureCards } from '@/components/blocks/FeatureCards/FeatureCards';
import { Gallery } from '@/components/blocks/Gallery/Gallery';
import { HousingCards } from '@/components/blocks/HousingCards/HousingCards';
import { InfoCards } from '@/components/blocks/InfoCards/InfoCards';
import { LeadText } from '@/components/blocks/LeadText/LeadText';
import { LinkCards } from '@/components/blocks/LinkCards/LinkCards';
import { ListCards } from '@/components/blocks/ListCards/ListCards';
import { MethodCards } from '@/components/blocks/MethodCards/MethodCards';
import { NoteCards } from '@/components/blocks/NoteCards/NoteCards';
import { NumberedList } from '@/components/blocks/NumberedList/NumberedList';
import { PlaceCards } from '@/components/blocks/PlaceCards/PlaceCards';
import { TextCardGrid } from '@/components/blocks/TextCardGrid/TextCardGrid';
import type { BlockSpacing, ContentBlock } from '@/content/schema';
import { AlertCard } from '@/components/blocks/AlertCard/AlertCard';
import { CaseStudy } from '@/components/blocks/CaseStudy/CaseStudy';
import { CopyTemplate } from '@/components/blocks/CopyTemplate/CopyTemplate';
import { DataTable } from '@/components/blocks/DataTable/DataTable';
import { DocLinks } from '@/components/blocks/DocLinks/DocLinks';
import { DocumentCards } from '@/components/blocks/DocumentCards/DocumentCards';
import { Group } from '@/components/blocks/Group/Group';
import { HighlightCards } from '@/components/blocks/HighlightCards/HighlightCards';
import { LinkBanner } from '@/components/blocks/LinkBanner/LinkBanner';
import { MatrixTable } from '@/components/blocks/MatrixTable/MatrixTable';
import { NumberedSteps } from '@/components/blocks/NumberedSteps/NumberedSteps';
import { Paragraph } from '@/components/blocks/Paragraph/Paragraph';
import { PhaseCards } from '@/components/blocks/PhaseCards/PhaseCards';
import { ProgramCards } from '@/components/blocks/ProgramCards/ProgramCards';
import { ReferenceLinks } from '@/components/blocks/ReferenceLinks/ReferenceLinks';
import { ResourceCards } from '@/components/blocks/ResourceCards/ResourceCards';
import { ScholarshipCards } from '@/components/blocks/ScholarshipCards/ScholarshipCards';
import { SectionHeading } from '@/components/blocks/SectionHeading/SectionHeading';
import { StepCards } from '@/components/blocks/StepCards/StepCards';
import { StepGuide } from '@/components/blocks/StepGuide/StepGuide';
import { StrategyPanel } from '@/components/blocks/StrategyPanel/StrategyPanel';
import { SubsectionHeader } from '@/components/blocks/SubsectionHeader/SubsectionHeader';
import { TimelineCards } from '@/components/blocks/TimelineCards/TimelineCards';
import { AcademicCalendar } from '@/components/AcademicCalendar/AcademicCalendar';
import { BsiTadsModule } from '@/components/BsiTadsModule/BsiTadsModule';
import { ChecklistFormatura } from '@/components/ChecklistFormatura/ChecklistFormatura';
import { CurriculumGrids } from '@/components/CurriculumGrids/CurriculumGrids';
import { SectionCard } from '@/components/layout/ContentSection/ContentSection';


const domainComponents = {
  AcademicCalendar,
  ChecklistFormatura,
  CurriculumGrids,
  MapMoradia,
  OrganizationDirectory,
  PartnerShowcase,
  PromptBox,
} as const;

function spacingStyle(spacing?: BlockSpacing): React.CSSProperties | undefined {
  if (!spacing) return undefined;
  return { marginTop: spacing.top, marginBottom: spacing.bottom };
}

// Traduz um bloco do conteudo para o componente que o apresenta.
export function BlockRenderer({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case 'textCardGrid':
      return <TextCardGrid items={block.items} />;
    case 'methodCards':
      return <MethodCards items={block.items} />;
    case 'comparisonTable':
      return (
        <ComparisonTable
          ariaLabel={block.ariaLabel}
          negativeLabel={block.negativeLabel}
          positiveLabel={block.positiveLabel}
          rows={block.rows}
        />
      );
    case 'channelCards':
      return <ChannelCards items={block.items} />;
    case 'gallery':
      return <Gallery items={block.items} />;
    case 'leadText':
      return <LeadText text={block.text} />;
    case 'featureCards':
      return <FeatureCards items={block.items} />;
    case 'actionCards':
      return <ActionCards items={block.items} />;
    case 'infoCards':
      return <InfoCards items={block.items} />;
    case 'numberedList':
      return <NumberedList id={block.id} title={block.title} subtitle={block.subtitle} items={block.items} />;
    case 'linkCards':
      return <LinkCards items={block.items} />;
    case 'housingCards':
      return <HousingCards items={block.items} />;
    case 'callout':
      return <Callout tone={block.tone} title={block.title} items={block.items} />;
    case 'placeCards':
      return <PlaceCards items={block.items} />;
    case 'listCards':
      return <ListCards id={block.id} items={block.items} />;
    case 'noteCards':
      return <NoteCards items={block.items} />;
    case 'directoryCards':
      return <DirectoryCards items={block.items} />;
    case 'ruleCards':
      return <RuleCards id={block.id} items={block.items} />;
    case 'linkPanel':
      return <LinkPanel icon={block.icon} title={block.title} description={block.description} actions={block.actions} />;
    case 'figure':
      return <Figure image={block.image} caption={block.caption} />;
    case 'alert':
      return <Alert tone={block.tone} icon={block.icon} title={block.title} text={block.text} />;
    case 'subheading':
      return <Subheading id={block.id} icon={block.icon} title={block.title} description={block.description} />;
    case 'expandableCards':
      return <ExpandableCards id={block.id} headingLevel={block.headingLevel} items={block.items} />;
    case 'promptAutomation': {
      const { type: _type, ...props } = block;
      return <PromptAutomation {...props} />;
    }
    case 'shareWhatsApp':
      return <ShareWhatsAppButton title={block.title} sectionId={block.sectionId} customMessage={block.message} />;
    case 'card':
      return (
        <SectionCard
          id={block.id}
          icon={block.icon}
          title={block.title}
          subtitle={block.subtitle}
          style={spacingStyle(block.spacing)}
        >
          <BlockList blocks={block.blocks} />
        </SectionCard>
      );
    case 'group':
      return (
        <Group
          id={block.id}
          variant={block.variant}
          title={block.title}
          description={block.description}
          style={spacingStyle(block.spacing)}
        >
          <BlockList blocks={block.blocks} />
        </Group>
      );
    case 'sectionHeading':
      return (
        <SectionHeading
          id={block.id}
          variant={block.variant}
          icon={block.icon}
          title={block.title}
          style={spacingStyle(block.spacing)}
        />
      );
    case 'subsectionHeader':
      return <SubsectionHeader icon={block.icon} title={block.title} subtitle={block.subtitle} />;
    case 'paragraph':
      return <Paragraph text={block.text} style={spacingStyle(block.spacing)} />;
    case 'highlightCards':
      return (
        <HighlightCards
          id={block.id}
          headingLevel={block.headingLevel}
          items={block.items}
          style={spacingStyle(block.spacing)}
        />
      );
    case 'linkBanner':
      return (
        <LinkBanner
          title={block.title}
          description={block.description}
          action={block.action}
          style={spacingStyle(block.spacing)}
        />
      );
    case 'stepGuide': {
      const { type: _type, ...props } = block;
      return <StepGuide {...props} />;
    }
    case 'alertCard': {
      const { type: _type, ...props } = block;
      return <AlertCard {...props} />;
    }
    case 'resourceCards':
      return <ResourceCards items={block.items} />;
    case 'stepCards':
      return <StepCards source={block.source} badgePrefix={block.badgePrefix} />;
    case 'referenceLinks':
      return <ReferenceLinks items={block.items} />;
    case 'dataTable':
      return <DataTable ariaLabel={block.ariaLabel} columns={block.columns} rows={block.rows} source={block.source} />;
    case 'matrixTable':
      return <MatrixTable id={block.id} columns={block.columns} rows={block.rows} />;
    case 'copyTemplate': {
      const { type: _type, spacing, ...props } = block;
      return <CopyTemplate {...props} style={spacingStyle(spacing)} />;
    }
    case 'timelineCards':
      return <TimelineCards id={block.id} items={block.items} />;
    case 'numberedSteps':
      return <NumberedSteps items={block.items} />;
    case 'documentCards':
      return <DocumentCards items={block.items} />;
    case 'strategyPanel': {
      const { type: _type, ...props } = block;
      return <StrategyPanel {...props} />;
    }
    case 'phaseCards':
      return <PhaseCards items={block.items} />;
    case 'caseStudy':
      return (
        <CaseStudy id={block.id} icon={block.icon} title={block.title} tags={block.tags}>
          <BlockList blocks={block.blocks} />
        </CaseStudy>
      );
    case 'docLinks':
      return <DocLinks items={block.items} />;
    case 'programCards':
      return <ProgramCards labels={block.labels} />;
    case 'scholarshipCards':
      return <ScholarshipCards labels={block.labels} />;
    case 'component': {
      if (block.name === 'BsiTadsModule') {
        return <BsiTadsModule variant={block.variant} />;
      }
      const Component = domainComponents[block.name];
      return <Component />;
    }
    default: {
      const unknownBlock: never = block;
      throw new Error(`Bloco de conteudo sem renderizador: ${JSON.stringify(unknownBlock)}`);
    }
  }
}

export function BlockList({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => (
        <BlockRenderer key={`${block.type}-${index}`} block={block} />
      ))}
    </>
  );
}
