// Busca nas paginas de guia um bloco real de cada tipo, para que a
// biblioteca mostre tambem como o componente aparece no portal.
import { getGuidePage, guidePageSlugs, type GuidePageSlug } from '@/content';
import type { ContentBlock } from '@/content/schema';

export interface RealBlock<T extends ContentBlock = ContentBlock> {
  block: T;
  slug: GuidePageSlug;
  sectionId: string;
  sectionTitle?: string;
}

function walk(blocks: ContentBlock[], visit: (block: ContentBlock) => boolean): ContentBlock | null {
  for (const block of blocks) {
    if (visit(block)) return block;
    const nested = 'blocks' in block && Array.isArray(block.blocks) ? walk(block.blocks, visit) : null;
    if (nested) return nested;
  }
  return null;
}

export function findRealBlock<K extends ContentBlock['type']>(
  type: K,
  predicate: (block: Extract<ContentBlock, { type: K }>) => boolean = () => true
): RealBlock<Extract<ContentBlock, { type: K }>> | null {
  for (const slug of guidePageSlugs) {
    const page = getGuidePage(slug);
    for (const section of page.sections) {
      const found = walk(
        section.blocks,
        (block) => block.type === type && predicate(block as Extract<ContentBlock, { type: K }>)
      );
      if (found) {
        return {
          block: found as Extract<ContentBlock, { type: K }>,
          slug,
          sectionId: section.id,
          sectionTitle: section.title,
        };
      }
    }
  }
  return null;
}

// Rotas em que um componente de dominio e usado pelo conteudo das paginas.
export function findDomainComponentRoutes(name: string): string[] {
  const routes: string[] = [];
  guidePageSlugs.forEach((slug) => {
    const page = getGuidePage(slug);
    page.sections.forEach((section) => {
      const found = walk(section.blocks, (block) => block.type === 'component' && block.name === name);
      if (found) routes.push(`/${slug}#${section.id}`);
    });
  });
  return routes;
}
