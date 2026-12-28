// Gera o CSS dos temas a partir dos documentos validados.
// Cada tema vira seletores de atributo que valem tanto no html, para o site
// inteiro, quanto em qualquer elemento, para aplicar o tema a um trecho.
// O modo escuro e unico e troca apenas as cores: cada tema gera um bloco de
// forma e tipografia, que vale nos dois modos, e um bloco de cores, que exclui
// o html marcado com o modo escuro.
import { appliesInDarkMode, DERIVED_TOKENS, type ThemableToken, type ThemeDefinition } from './contract';

export const THEME_ATTRIBUTE = 'data-course-theme';
export const COLOR_MODE_ATTRIBUTE = 'data-theme';
export const DARK_MODE_VALUE = 'dark';

const ANY_ROOT = ':root';
const LIGHT_ROOT = `:root:not([${COLOR_MODE_ATTRIBUTE}='${DARK_MODE_VALUE}'])`;

function selectorFor(root: string, id: string): string {
  const attribute = `[${THEME_ATTRIBUTE}='${id}']`;
  return `${root}${attribute},\n${root} ${attribute}`;
}

// Seletor do bloco de forma e tipografia, valido nos dois modos.
export function themeSelector(id: string): string {
  return selectorFor(ANY_ROOT, id);
}

// Seletor do bloco de cores, valido so no modo claro.
export function themeColorSelector(id: string): string {
  return selectorFor(LIGHT_ROOT, id);
}

function block(selector: string, lines: string[]): string | null {
  return lines.length ? `${selector} {\n${lines.join('\n')}\n}` : null;
}

export function buildThemeCss(themes: readonly ThemeDefinition[]): string {
  return themes
    .flatMap((theme) => {
      const shape: string[] = [];
      const colors: string[] = [];
      // Aliases do tema base vem primeiro, para o tema poder sobrescreve-los.
      // Eles sao cores, entao ficam no bloco do modo claro.
      const declarations = { ...DERIVED_TOKENS, ...theme.tokens } as Record<ThemableToken, string>;
      (Object.entries(declarations) as Array<[ThemableToken, string]>).forEach(([name, value]) => {
        const line = `  ${name}: ${value};`;
        if (appliesInDarkMode(name, value)) shape.push(line);
        else colors.push(line);
      });
      // font-family e herdado ja resolvido do html; num escopo parcial precisa
      // ser declarado de novo para a fonte do tema valer no trecho.
      if (theme.tokens['--font-sans']) shape.push('  font-family: var(--font-sans);');
      return [block(themeSelector(theme.id), shape), block(themeColorSelector(theme.id), colors)];
    })
    .filter((css): css is string => css !== null)
    .join('\n\n');
}
