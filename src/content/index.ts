// Ponto unico de acesso ao conteudo do Guia.
// Hoje serve o conteudo base em JSON. A personalizacao por curso entra aqui,
// sobrepondo o conteudo do curso ao conteudo base.
import academico from './base/pages/academico.json';
import calouros from './base/pages/calouros.json';
import carreira from './base/pages/carreira.json';
import campus from './base/pages/campus.json';
import estudosIa from './base/pages/estudos-ia.json';
import home from './base/pages/home.json';
import curso from './base/pages/curso.json';
import cursos from './base/pages/cursos.json';
import { isIconKey } from './icons';
import type {
  ContentBlock,
  CoursesIndexContent,
  GuidePageContent,
  GuidePageOverride,
  HomePageContent,
} from './schema';
import { CAMPUSES, getCourse, type CourseId } from '@/data/courses';
import { courseOverrides, coursePages } from './courses';

export type GuidePageSlug = 'academico' | 'calouros' | 'carreira' | 'campus' | 'estudos-ia';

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
  'card',
  'group',
  'sectionHeading',
  'subsectionHeader',
  'paragraph',
  'highlightCards',
  'linkBanner',
  'stepGuide',
  'alertCard',
  'resourceCards',
  'stepCards',
  'referenceLinks',
  'dataTable',
  'matrixTable',
  'copyTemplate',
  'timelineCards',
  'numberedSteps',
  'documentCards',
  'strategyPanel',
  'phaseCards',
  'caseStudy',
  'docLinks',
  'programCards',
  'scholarshipCards',
  'periodTimeline',
  'showcase',
  'fairCards',
  'intakeCards',
  'skillCards',
  'challengePanel',
  'sectionLead',
  'actionCard',
  'pitchPanels',
  'presenceCards',
  'videoCards',
  'companySectors',
  'tipsCallout',
  'cloudCards',
  'panelCallout',
  'roadmapCards',
  'creatorCards',
  'leadParagraph',
  'minorHeading',
  'comparisonMatrix',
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
  const checkBlocks = (blocks: ContentBlock[], sectionId: string) => {
    blocks.forEach((block) => {
      if (!KNOWN_BLOCKS.has(block.type)) {
        throw new Error(`Bloco desconhecido ${String(block.type)} na secao ${sectionId}`);
      }
      if ('blocks' in block && Array.isArray(block.blocks)) {
        checkBlocks(block.blocks, sectionId);
      }
    });
  };
  page.sections.forEach((section) => checkBlocks(section.blocks, section.id));
  collectIcons(page).forEach((icon) => {
    if (!isIconKey(icon)) {
      throw new Error(`Icone desconhecido ${icon} na pagina ${page.slug}`);
    }
  });
  return page;
}

const guidePages: Record<GuidePageSlug, GuidePageContent> = {
  academico: validateGuidePage(academico),
  calouros: validateGuidePage(calouros),
  carreira: validateGuidePage(carreira),
  campus: validateGuidePage(campus),
  'estudos-ia': validateGuidePage(estudosIa),
};

// Aplica o ajuste de um curso sobre a pagina base sem alterar a base.
export function applyCourseOverride(base: GuidePageContent, override?: GuidePageOverride): GuidePageContent {
  if (!override) return base;
  const hidden = new Set(override.hiddenSections ?? []);
  const replacements = new Map((override.sections ?? []).map((section) => [section.id, section]));
  const sections = base.sections
    .filter((section) => !hidden.has(section.id))
    .map((section) => replacements.get(section.id) ?? section);
  const baseIds = new Set(base.sections.map((section) => section.id));
  (override.sections ?? []).forEach((section) => {
    if (!baseIds.has(section.id)) sections.push(section);
  });
  return validateGuidePage({
    ...base,
    header: { ...base.header, ...override.header },
    sidebarTitle: override.sidebarTitle ?? base.sidebarTitle,
    sections,
  });
}

const resolvedPages = new Map<string, GuidePageContent>();

// Sem curso, ou com um curso sem ajuste para a pagina, devolve o conteudo base.
export function getGuidePage(slug: GuidePageSlug, course?: CourseId | null): GuidePageContent {
  const override = course ? courseOverrides[course]?.[slug] : undefined;
  if (!course || !override) return guidePages[slug];
  const key = `${course}:${slug}`;
  let page = resolvedPages.get(key);
  if (!page) {
    page = applyCourseOverride(guidePages[slug], override);
    resolvedPages.set(key, page);
  }
  return page;
}

export const guidePageSlugs = Object.keys(guidePages) as GuidePageSlug[];

const homePage = home as HomePageContent;
collectIcons(homePage).forEach((icon) => {
  if (!isIconKey(icon)) {
    throw new Error(`Icone desconhecido ${icon} na pagina inicial`);
  }
});

export function getHomePage(): HomePageContent {
  return homePage;
}

// Troca {curso}, {sigla} e {unidade} em todos os textos de um documento.
export function fillCourseTokens<T>(value: T, course: CourseId): T {
  const { name, shortName, campus } = getCourse(course);
  const unit = CAMPUSES.find((item) => item.id === campus)?.name ?? '';
  const fill = (item: unknown): unknown => {
    if (typeof item === 'string') {
      return item.replaceAll('{curso}', name).replaceAll('{sigla}', shortName).replaceAll('{unidade}', unit);
    }
    if (Array.isArray(item)) return item.map(fill);
    if (item && typeof item === 'object') {
      return Object.fromEntries(Object.entries(item).map(([key, child]) => [key, fill(child)]));
    }
    return item;
  };
  return fill(value) as T;
}

const baseCoursePage = validateGuidePage(curso);
Object.values(coursePages).forEach((page) => validateGuidePage(page));

// Pagina do curso em /cursos/<curso>; sem documento proprio, usa a pagina base.
export function getCoursePage(course: CourseId): GuidePageContent {
  return fillCourseTokens(coursePages[course] ?? baseCoursePage, course);
}

export function hasOwnCoursePage(course: CourseId): boolean {
  return Boolean(coursePages[course]);
}

const coursesIndex = cursos as CoursesIndexContent;
collectIcons(coursesIndex).forEach((icon) => {
  if (!isIconKey(icon)) {
    throw new Error(`Icone desconhecido ${icon} no indice de cursos`);
  }
});

export function getCoursesIndex(): CoursesIndexContent {
  return coursesIndex;
}
