// Registro do conteudo por curso, mantido e auditado pela equipe de conteudo.
//
// Pagina do curso em /cursos/<curso>:
//   crie src/content/courses/<curso>/curso.json no formato GuidePageContent e
//   registre o import em coursePages. Curso sem arquivo usa a pagina base
//   src/content/base/pages/curso.json.
//
// Ajustes nas paginas gerais, como /academico ou /carreira:
//   crie src/content/courses/<curso>/<pagina>.json no formato GuidePageOverride
//   e registre em courseOverrides. Sem entrada, vale o conteudo base.
//
// Em todos os textos, {curso}, {sigla} e {unidade} sao trocados pelos dados do
// catalogo em src/content/data/courses.json.
import type { CourseId } from '@/data/courses';
import type { GuidePageContent, GuidePageOverride } from '../schema';
import type { GuidePageSlug } from '../index';
import bsiPage from './bsi/curso.json';
import tadsPage from './tads/curso.json';
import engAmbientalPage from './eng-ambiental/curso.json';
import engTelecomunicacoesPage from './eng-telecomunicacoes/curso.json';
import engTransportesPage from './eng-transportes/curso.json';
import saneamentoAmbientalPage from './saneamento-ambiental/curso.json';
import iaCienciaDadosPage from './ia-ciencia-dados/curso.json';

export const coursePages: Partial<Record<CourseId, GuidePageContent>> = {
  bsi: bsiPage as GuidePageContent,
  tads: tadsPage as GuidePageContent,
  'eng-ambiental': engAmbientalPage as GuidePageContent,
  'eng-telecomunicacoes': engTelecomunicacoesPage as GuidePageContent,
  'eng-transportes': engTransportesPage as GuidePageContent,
  'saneamento-ambiental': saneamentoAmbientalPage as GuidePageContent,
  'ia-ciencia-dados': iaCienciaDadosPage as GuidePageContent,
};

export const courseOverrides: Partial<Record<CourseId, Partial<Record<GuidePageSlug, GuidePageOverride>>>> = {};
