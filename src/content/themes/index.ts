// Registro dos temas visuais, mantido junto do conteudo.
//
// Ha dois niveis de tema:
//   temas de grupo, como engenharias e fca, em src/content/themes/<tema>.json,
//   com a identidade visual comum a varios cursos;
//   temas de curso, em src/content/themes/cursos/<curso>.json, um por curso,
//   com id igual ao do curso. Cada um estende um tema de grupo pelo campo
//   extends e, por enquanto, nao troca nenhum token.
//
// Para dar identidade propria a um curso, acrescente tokens no JSON dele:
// os tokens do curso vencem os do grupo. Para soltar o curso do grupo,
// remova o extends. Os tokens validos sao os de THEMABLE_TOKENS em
// src/modules/theme/contract.ts.
//
// Para criar um tema, crie o JSON e registre o import em themeDocuments.
// Para ligar um curso a um tema, acrescente o par em courseThemes. Curso sem
// entrada usa o tema base do portal.
//
// O teste de acessibilidade cromatica confere o contraste WCAG de cada tema,
// ja com os tokens herdados.
import type { CourseId } from '@/data/courses';
import ambiental from './ambiental.json';
import engenharias from './engenharias.json';
import fca from './fca.json';
import engAmbiental from './cursos/eng-ambiental.json';
import engTelecomunicacoes from './cursos/eng-telecomunicacoes.json';
import engTransportes from './cursos/eng-transportes.json';
import saneamentoAmbiental from './cursos/saneamento-ambiental.json';
import engManufatura from './cursos/eng-manufatura.json';
import engProducao from './cursos/eng-producao.json';
import administracao from './cursos/administracao.json';
import admPublica from './cursos/adm-publica.json';
import cienciasEsporte from './cursos/ciencias-esporte.json';
import gestaoAgronegocio from './cursos/gestao-agronegocio.json';
import gestaoComercioInternacional from './cursos/gestao-comercio-internacional.json';
import gestaoPoliticasPublicas from './cursos/gestao-politicas-publicas.json';
import nutricao from './cursos/nutricao.json';

export const themeDocuments: unknown[] = [
  // Temas de grupo. O tema ambiental nao esta ligado a curso, mas segue
  // disponivel na biblioteca de componentes.
  ambiental,
  engenharias,
  fca,
  // Temas de curso
  engAmbiental,
  engTelecomunicacoes,
  engTransportes,
  saneamentoAmbiental,
  engManufatura,
  engProducao,
  administracao,
  admPublica,
  cienciasEsporte,
  gestaoAgronegocio,
  gestaoComercioInternacional,
  gestaoPoliticasPublicas,
  nutricao,
];

export const courseThemes: Partial<Record<CourseId, string>> = {
  'eng-ambiental': 'eng-ambiental',
  'eng-telecomunicacoes': 'eng-telecomunicacoes',
  'eng-transportes': 'eng-transportes',
  'saneamento-ambiental': 'saneamento-ambiental',
  'eng-manufatura': 'eng-manufatura',
  'eng-producao': 'eng-producao',
  'administracao': 'administracao',
  'adm-publica': 'adm-publica',
  'ciencias-esporte': 'ciencias-esporte',
  'gestao-agronegocio': 'gestao-agronegocio',
  'gestao-comercio-internacional': 'gestao-comercio-internacional',
  'gestao-politicas-publicas': 'gestao-politicas-publicas',
  'nutricao': 'nutricao',
};
