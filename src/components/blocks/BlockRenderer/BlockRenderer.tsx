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
import type { ContentBlock } from '@/content/schema';

const domainComponents = {
  MapMoradia,
  OrganizationDirectory,
  PartnerShowcase,
  PromptBox,
} as const;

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
      return <ExpandableCards id={block.id} items={block.items} />;
    case 'promptAutomation': {
      const { type: _type, ...props } = block;
      return <PromptAutomation {...props} />;
    }
    case 'shareWhatsApp':
      return <ShareWhatsAppButton title={block.title} sectionId={block.sectionId} customMessage={block.message} />;
    case 'component': {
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
