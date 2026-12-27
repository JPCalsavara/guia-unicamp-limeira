// Catalogo completo da biblioteca. O teste component_library garante que
// todo componente de src/components aparece em alguma entrada.
import type { CategoryDoc, ComponentDoc } from '../types';
import { blockDocs } from './blocks';
import { domainDocs } from './domain';
import { layoutDocs } from './layout';
import { muralDocs } from './mural';
import { navigationDocs } from './navigation';
import { preferencesDocs } from './preferences';

export const CATEGORIES: CategoryDoc[] = [
  {
    id: 'blocos',
    title: 'Blocos de conteúdo',
    description: 'Peças que os documentos JSON de src/content usam para montar as páginas. Cada uma corresponde a um tipo do contrato em src/content/schema.ts.',
  },
  {
    id: 'layout',
    title: 'Layout de página',
    description: 'Esqueletos e seções que organizam os blocos em páginas de guia.',
  },
  {
    id: 'navegacao',
    title: 'Navegação',
    description: 'Cabeçalho, rodapé, sumários, busca e filtros de jornada.',
  },
  {
    id: 'preferencias',
    title: 'Preferências e utilitários',
    description: 'Acessibilidade, perfil do estudante, compartilhamento e cartões genéricos.',
  },
  {
    id: 'mural',
    title: 'Mural de dúvidas',
    description: 'Peças do mural comunitário em /duvidas.',
  },
  {
    id: 'academico',
    title: 'Acadêmico e campus',
    description: 'Componentes de domínio que trazem o próprio conteúdo de src/data.',
  },
  {
    id: 'carreira',
    title: 'Carreira',
    description: 'Componentes de domínio da página de carreira.',
  },
];

export const COMPONENT_DOCS: ComponentDoc[] = [
  ...blockDocs,
  ...layoutDocs,
  ...navigationDocs,
  ...preferencesDocs,
  ...muralDocs,
  ...domainDocs,
];

export function getComponentDoc(id: string): ComponentDoc | undefined {
  return COMPONENT_DOCS.find((doc) => doc.id === id);
}
