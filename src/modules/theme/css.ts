// Gera o CSS dos temas a partir dos documentos validados.
// Cada tema vira um seletor de atributo que vale tanto no html, para o site
// inteiro, quanto em qualquer elemento, para aplicar o tema a um trecho.
// Temas de curso existem so no modo claro: o seletor exclui o html marcado
// com o modo escuro, que e unico para todos os cursos.
import { DERIVED_TOKENS, type ThemeDefinition } from './contract';

export const THEME_ATTRIBUTE = 'data-course-theme';
export const COLOR_MODE_ATTRIBUTE = 'data-theme';
export const DARK_MODE_VALUE = 'dark';

const LIGHT_ROOT = `:root:not([${COLOR_MODE_ATTRIBUTE}='${DARK_MODE_VALUE}'])`;

export function themeSelector(id: string): string {
  const attribute = `[${THEME_ATTRIBUTE}='${id}']`;
  return `${LIGHT_ROOT}${attribute},\n${LIGHT_ROOT} ${attribute}`;
}

export function buildThemeCss(themes: readonly ThemeDefinition[]): string {
  return themes
    .map((theme) => {
      // Aliases do tema base vem primeiro, para o tema poder sobrescreve-los.
      const declarations = { ...DERIVED_TOKENS, ...theme.tokens };
      const lines = Object.entries(declarations).map(([name, value]) => `  ${name}: ${value};`);
      // font-family e herdado ja resolvido do html; num escopo parcial precisa
      // ser declarado de novo para a fonte do tema valer no trecho.
      if (theme.tokens['--font-sans']) lines.push('  font-family: var(--font-sans);');
      const body = lines.join('\n');
      return `${themeSelector(theme.id)} {\n${body}\n}`;
    })
    .join('\n\n');
}
