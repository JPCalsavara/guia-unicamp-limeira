// Registro dos ajustes de conteudo por curso.
// Cada curso pode sobrescrever partes de uma pagina com um JSON em
// src/content/courses/<curso>/<pagina>.json, registrado aqui. Cursos ou
// paginas sem entrada usam o conteudo base de src/content/base/pages.
// Os dados de cada curso chegam pela coleta da issue 61.
import type { CourseId } from '@/data/courses';
import type { GuidePageOverride } from '../schema';
import type { GuidePageSlug } from '../index';

export const courseOverrides: Partial<Record<CourseId, Partial<Record<GuidePageSlug, GuidePageOverride>>>> = {};
