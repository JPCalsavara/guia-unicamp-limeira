// Temas validados e resolucao de curso para tema.
import { isCourseId, type CourseId } from '@/data/courses';
import { courseThemes, themeDocuments } from '@/content/themes';
import { resolveThemeInheritance, validateTheme, type ThemeDefinition } from './contract';

function loadThemes(documents: unknown[]): readonly ThemeDefinition[] {
  const themes = documents.map((doc, index) => validateTheme(doc, `src/content/themes, posicao ${index}`));
  const ids = new Set<string>();
  themes.forEach((theme) => {
    if (ids.has(theme.id)) throw new Error(`Tema duplicado: ${theme.id}`);
    ids.add(theme.id);
  });
  Object.entries(courseThemes).forEach(([course, themeId]) => {
    if (!isCourseId(course)) throw new Error(`Curso desconhecido no registro de temas: ${course}`);
    if (!ids.has(themeId as string)) throw new Error(`Curso ${course} aponta para tema inexistente: ${themeId}`);
  });
  return resolveThemeInheritance(themes);
}

export const THEMES: readonly ThemeDefinition[] = loadThemes(themeDocuments);

// Mapa simples de curso para tema, usado tambem pelo script anterior a pintura.
export const COURSE_THEME_MAP: Readonly<Record<string, string>> = { ...courseThemes } as Record<string, string>;

export function getThemeIdForCourse(course: CourseId | null | undefined): string | null {
  if (!course) return null;
  return COURSE_THEME_MAP[course] ?? null;
}

export function getTheme(id: string): ThemeDefinition | undefined {
  return THEMES.find((theme) => theme.id === id);
}
