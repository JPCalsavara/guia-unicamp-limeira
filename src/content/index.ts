// Ponto unico de acesso ao conteudo do Guia.
// Hoje serve o conteudo base em JSON. A personalizacao por curso entra aqui,
// sobrepondo o conteudo do curso ao conteudo base.
import calouros from './base/pages/calouros.json';
import campus from './base/pages/campus.json';
import estudosIa from './base/pages/estudos-ia.json';
import { isIconKey } from './icons';
import type { ContentBlock, GuidePageContent } from './schema';

export type GuidePageSlug = 'calouros' | 'campus' | 'estudos-ia';

const KNOWN_BLOCKS: ReadonlySet<ContentBlock['type']> = new Set<ContentBlock['type']>([
  'textCardGrid',
  'methodCards',
  'comparisonTable',
  'channelCards',
  'gallery',
  'leadText',
  'featureCards',
  'actionCards',
  'infoCards',
  'numberedList',
  'linkCards',
  'housingCards',
  'callout',
  'placeCards',
  'listCards',
  'noteCards',
  'directoryCards',
  'ruleCards',
  'linkPanel',
  'figure',
  'alert',
  'subheading',
  'expandableCards',
  'promptAutomation',
  'shareWhatsApp',
  'component',
]);

// Coleta todos os valores de campos chamados icon para validar as chaves.
function collectIcons(value: unknown, found: string[] = []): string[] {
  if (Array.isArray(value)) {
    value.forEach((item) => collectIcons(item, found));
  } else if (value && typeof value === 'object') {
    Object.entries(value as Record<string, unknown>).forEach(([key, child]) => {
      if (key === 'icon' && typeof child === 'string') {
        found.push(child);
      } else {
        collectIcons(child, found);
      }
    });
  }
  return found;
}

export function validateGuidePage(raw: unknown): GuidePageContent {
  const page = raw as GuidePageContent;
  if (!page || typeof page.slug !== 'string' || !Array.isArray(page.sections)) {
    throw new Error('Documento de pagina de guia invalido');
  }
  page.sections.forEach((section) => {
    section.blocks.forEach((block) => {
      if (!KNOWN_BLOCKS.has(block.type)) {
        throw new Error(`Bloco desconhecido ${String(block.type)} na secao ${section.id}`);
      }
    });
  });
  collectIcons(page).forEach((icon) => {
    if (!isIconKey(icon)) {
      throw new Error(`Icone desconhecido ${icon} na pagina ${page.slug}`);
    }
  });
  return page;
}

const guidePages: Record<GuidePageSlug, GuidePageContent> = {
  calouros: validateGuidePage(calouros),
  campus: validateGuidePage(campus),
  'estudos-ia': validateGuidePage(estudosIa),
};

export function getGuidePage(slug: GuidePageSlug): GuidePageContent {
  return guidePages[slug];
}

export const guidePageSlugs = Object.keys(guidePages) as GuidePageSlug[];
