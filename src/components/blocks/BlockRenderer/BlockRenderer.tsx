import React from 'react';
import { AcademicCalendar } from '@/components/AcademicCalendar/AcademicCalendar';
import { AiMarket } from '@/components/career/AiMarket/AiMarket';
import { BsiTadsCoordination } from '@/components/career/BsiTadsCoordination/BsiTadsCoordination';
import { BsiTadsModule } from '@/components/BsiTadsModule/BsiTadsModule';
import { CareerProjects } from '@/components/career/CareerProjects/CareerProjects';
import { CareerYMatrix } from '@/components/career/CareerYMatrix/CareerYMatrix';
import { ChecklistFormatura } from '@/components/ChecklistFormatura/ChecklistFormatura';
import { CompanyShowcase } from '@/components/career/CompanyShowcase/CompanyShowcase';
import { ComplementaryHoursCalculator } from '@/components/ComplementaryHoursCalculator/ComplementaryHoursCalculator';
import { CurriculumGrids } from '@/components/CurriculumGrids/CurriculumGrids';
import { HackathonPrograms } from '@/components/career/HackathonPrograms/HackathonPrograms';
import { LatexCodeBlock } from '@/components/LatexCodeBlock/LatexCodeBlock';
import { MapMoradia } from '@/components/MapMoradia/MapMoradia';
import { OrganizationDirectory } from '@/components/OrganizationDirectory/OrganizationDirectory';
import { PartnerShowcase } from '@/components/PartnerShowcase/PartnerShowcase';
import { PromptBox } from '@/components/PromptBox/PromptBox';
import { RemoteGlobalWork } from '@/components/career/RemoteGlobalWork/RemoteGlobalWork';
import { SalarySurvey } from '@/components/career/SalarySurvey/SalarySurvey';
import { SelectionTrail } from '@/components/career/SelectionTrail/SelectionTrail';
import { ShareWhatsAppButton } from '@/components/ShareWhatsAppButton/ShareWhatsAppButton';
import { Callout } from '@/components/blocks/Callout/Callout';
import { Cards } from '@/components/blocks/Cards/Cards';
import { CopyTemplate } from '@/components/blocks/CopyTemplate/CopyTemplate';
import { Heading } from '@/components/blocks/Heading/Heading';
import { Links } from '@/components/blocks/Links/Links';
import { Media } from '@/components/blocks/Media/Media';
import { Panel } from '@/components/blocks/Panel/Panel';
import { Paragraph } from '@/components/blocks/Paragraph/Paragraph';
import { PromptAutomation } from '@/components/blocks/PromptAutomation/PromptAutomation';
import { Steps } from '@/components/blocks/Steps/Steps';
import { TableBlockView } from '@/components/blocks/Table/Table';
import { Flow } from '@/components/blocks/Flow/Flow';
import type { ContentBlock } from '@/content/schema';

const domainComponents = {
  HackathonPrograms,
  CompanyShowcase,
  CareerProjects,
  SalarySurvey,
  RemoteGlobalWork,
  BsiTadsCoordination,
  AiMarket,
  CareerYMatrix,
  SelectionTrail,
  LatexCodeBlock,
  AcademicCalendar,
  ChecklistFormatura,
  MapMoradia,
  OrganizationDirectory,
  PartnerShowcase,
  PromptBox,
} as const;

// Traduz um bloco do conteudo para o componente que o apresenta.
export function BlockRenderer({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case 'callout': {
      const { type: _type, blocks, ...props } = block;
      return (
        <Callout {...props}>
          {blocks ? <BlockList blocks={blocks} /> : null}
        </Callout>
      );
    }
    case 'promptAutomation': {
      const { type: _type, ...props } = block;
      return <PromptAutomation {...props} />;
    }
    case 'shareWhatsApp':
      return <ShareWhatsAppButton title={block.title} sectionId={block.sectionId} customMessage={block.message} />;
    case 'cards': {
      const { type: _type, ...props } = block;
      return <Cards {...props} />;
    }
    case 'panel': {
      const { type: _type, blocks, ...props } = block;
      return (
        <Panel {...props}>
          <BlockList blocks={blocks} />
        </Panel>
      );
    }
    case 'heading': {
      const { type: _type, ...props } = block;
      return <Heading {...props} />;
    }
    case 'paragraph':
      return <Paragraph variant={block.variant} text={block.text} />;
    case 'steps': {
      const { type: _type, ...props } = block;
      return <Steps {...props} />;
    }
    case 'table': {
      const { type: _type, ...props } = block;
      return <TableBlockView {...props} />;
    }
    case 'media':
      return <Media items={block.items} />;
    case 'copyTemplate': {
      const { type: _type, ...props } = block;
      return <CopyTemplate {...props} />;
    }
    case 'links':
      return <Links items={block.items} />;
    case 'component': {
      if (block.name === 'BsiTadsModule') {
        return <BsiTadsModule variant={block.variant} />;
      }
      if (block.name === 'CurriculumGrids') {
        return <CurriculumGrids courseId={block.courseId} />;
      }
      if (block.name === 'ComplementaryHoursCalculator') {
        return <ComplementaryHoursCalculator courseId={block.courseId} />;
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

// Lista de blocos com o espacamento vertical padrao do site.
export function BlockList({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <Flow>
      {blocks.map((block, index) => (
        <BlockRenderer key={`${block.type}-${index}`} block={block} />
      ))}
    </Flow>
  );
}
