// Registro dos temas visuais, mantido junto do conteudo.
//
// Para criar um tema:
//   crie src/content/themes/<tema>.json com id, nome e os tokens a trocar,
//   escolhidos entre os de THEMABLE_TOKENS em src/modules/theme/contract.ts,
//   e registre o import em themeDocuments.
//
// Para ligar um curso a um tema, acrescente o par em courseThemes. Varios
// cursos podem usar o mesmo tema. Curso sem entrada usa o tema base do portal.
//
// O teste de acessibilidade cromatica confere o contraste WCAG de cada tema.
import type { CourseId } from '@/data/courses';
import ambiental from './ambiental.json';

export const themeDocuments: unknown[] = [ambiental];

export const courseThemes: Partial<Record<CourseId, string>> = {
  'eng-ambiental': 'ambiental',
};
