import React from 'react';
import fs from 'fs';
import path from 'path';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  THEMES,
  DERIVED_TOKENS,
  THEME_FONT_VARIABLES,
  THEME_ATTRIBUTE,
  COLOR_MODE_ATTRIBUTE,
  DARK_MODE_VALUE,
  buildThemeCss,
  ThemeStyles,
  getThemeIdForCourse,
  validateTheme,
  ThemeScope,
} from '../modules/theme';
import { PreferencesProvider, usePreferences } from '../modules/preferences';
import { COURSE_IDS } from '../data/courses';

describe('Mecanismo de temas, contrato', () => {
  it('aceita um tema com tokens do contrato e valores no formato do tipo', () => {
    const theme = validateTheme(
      { id: 'teste', name: 'Teste', tokens: { '--color-brand': '#123456', '--radius-md': '1rem' } },
      'teste',
    );
    expect(theme.tokens['--color-brand']).toBe('#123456');
  });

  it('recusa token fora do contrato', () => {
    expect(() =>
      validateTheme({ id: 'teste', name: 'Teste', tokens: { '--font-mono': 'var(--font-nunito)' } }, 'teste'),
    ).toThrow(/nao faz parte do contrato/);
  });

  it('recusa valor que poderia escapar do seletor do tema', () => {
    expect(() =>
      validateTheme({ id: 'teste', name: 'Teste', tokens: { '--color-brand': 'red} body{display:none' } }, 'teste'),
    ).toThrow(/valor invalido/);
    expect(() =>
      validateTheme({ id: 'teste', name: 'Teste', tokens: { '--shadow-sm': '0 0 1px red; color: blue' } }, 'teste'),
    ).toThrow(/valor invalido/);
  });

  it('aceita fonte carregada para temas e recusa fonte nao carregada', () => {
    const theme = validateTheme(
      { id: 'teste', name: 'Teste', tokens: { '--font-sans': 'var(--font-nunito), sans-serif' } },
      'teste',
    );
    expect(theme.tokens['--font-sans']).toBe('var(--font-nunito), sans-serif');
    expect(() =>
      validateTheme({ id: 'teste', name: 'Teste', tokens: { '--font-sans': 'var(--font-comic), sans-serif' } }, 'teste'),
    ).toThrow(/valor invalido/);
    expect(() =>
      validateTheme({ id: 'teste', name: 'Teste', tokens: { '--font-sans': "'Comic Sans MS'" } }, 'teste'),
    ).toThrow(/valor invalido/);
  });

  it('toda fonte de tema e carregada no layout raiz com a mesma variavel', () => {
    const layout = fs.readFileSync(path.resolve(process.cwd(), 'src/app/layout.tsx'), 'utf8');
    THEME_FONT_VARIABLES.forEach((variable) => {
      expect(layout).toContain(`variable: '${variable}'`);
    });
  });

  it('os aliases derivados espelham os tokens base', () => {
    const source = fs.readFileSync(path.resolve(process.cwd(), 'src/styles/_tokens.scss'), 'utf8');
    Object.entries(DERIVED_TOKENS).forEach(([name, value]) => {
      expect(source).toContain(`${name}: ${value};`);
    });
  });
});

describe('Mecanismo de temas, registro', () => {
  it('liga Engenharia Ambiental ao tema ambiental e deixa os demais cursos no tema base', () => {
    expect(getThemeIdForCourse('eng-ambiental')).toBe('ambiental');
    COURSE_IDS.filter((id) => id !== 'eng-ambiental').forEach((id) => {
      expect(getThemeIdForCourse(id)).toBeNull();
    });
    expect(getThemeIdForCourse(null)).toBeNull();
  });

  it('gera um seletor por tema com os aliases e os tokens do tema', () => {
    const css = buildThemeCss(THEMES);
    expect(css).toContain(`[${THEME_ATTRIBUTE}='ambiental'] {`);
    expect(css).toContain(`:root:not([${COLOR_MODE_ATTRIBUTE}='${DARK_MODE_VALUE}'])[${THEME_ATTRIBUTE}='ambiental'],`);
    expect(css).toContain(`:root:not([${COLOR_MODE_ATTRIBUTE}='${DARK_MODE_VALUE}']) [${THEME_ATTRIBUTE}='ambiental'] {`);
    expect(css).toContain('--color-brand: #1b6b43;');
    expect(css).toContain('--font-sans: var(--font-nunito)');
    expect(css).toContain('font-family: var(--font-sans);');
    expect(css).not.toMatch(/[<>]/);
  });
});

describe('Mecanismo de temas, modo escuro unico', () => {
  it('nenhum seletor de tema de curso vale no modo escuro', () => {
    const css = buildThemeCss(THEMES);
    const selectors = css.split('{').slice(0, -1).map((chunk) => chunk.split('}').pop()!.trim());
    selectors.forEach((group) => {
      group.split(',').forEach((selector) => {
        expect(selector.trim().startsWith(`:root:not([${COLOR_MODE_ATTRIBUTE}='${DARK_MODE_VALUE}'])`)).toBe(true);
      });
    });
  });

  it('o script anterior a pintura aplica o modo escuro salvo e o tema do curso', () => {
    document.documentElement.removeAttribute(COLOR_MODE_ATTRIBUTE);
    document.documentElement.removeAttribute(THEME_ATTRIBUTE);
    document.cookie = `ft_prefs=${encodeURIComponent(JSON.stringify({ course: 'eng-ambiental', colorMode: 'dark' }))}; Path=/`;
    const markup = renderToStaticMarkup(<ThemeStyles />);
    const script = /<script id="course-theme-init">(.*?)<\/script>/.exec(markup)![1];
    new Function(script)();
    expect(document.documentElement.getAttribute(COLOR_MODE_ATTRIBUTE)).toBe(DARK_MODE_VALUE);
    expect(document.documentElement.getAttribute(THEME_ATTRIBUTE)).toBe('ambiental');
    document.cookie = 'ft_prefs=; Path=/; Max-Age=0';
    document.documentElement.removeAttribute(COLOR_MODE_ATTRIBUTE);
    document.documentElement.removeAttribute(THEME_ATTRIBUTE);
  });

  it('os tokens escuros nao dependem de curso', () => {
    const dark = fs.readFileSync(path.resolve(process.cwd(), 'src/styles/_dark-mode.scss'), 'utf8');
    expect(dark).toContain(":root[data-theme='dark'] {");
    expect(dark).not.toContain(THEME_ATTRIBUTE);
  });
});

function ThemeConsumer() {
  const { setProfile, clearProfile } = usePreferences();
  return (
    <div>
      <button type="button" onClick={() => setProfile('eng-ambiental', 1)}>set-ambiental</button>
      <button type="button" onClick={() => setProfile('bsi', 1)}>set-bsi</button>
      <button type="button" onClick={clearProfile}>clear</button>
    </div>
  );
}

describe('Mecanismo de temas, aplicacao pelo curso salvo', () => {
  beforeEach(() => {
    document.documentElement.removeAttribute(THEME_ATTRIBUTE);
    document.cookie = 'ft_prefs=; Path=/; Max-Age=0';
    localStorage.clear();
  });

  it('marca o html com o tema do curso e remove ao trocar para curso sem tema', () => {
    render(
      <PreferencesProvider>
        <ThemeConsumer />
      </PreferencesProvider>,
    );
    fireEvent.click(screen.getByText('set-ambiental'));
    expect(document.documentElement.getAttribute(THEME_ATTRIBUTE)).toBe('ambiental');

    fireEvent.click(screen.getByText('set-bsi'));
    expect(document.documentElement.hasAttribute(THEME_ATTRIBUTE)).toBe(false);

    fireEvent.click(screen.getByText('set-ambiental'));
    fireEvent.click(screen.getByText('clear'));
    expect(document.documentElement.hasAttribute(THEME_ATTRIBUTE)).toBe(false);
  });

  it('ThemeScope aplica o tema so ao trecho envolvido', () => {
    const { container } = render(
      <ThemeScope themeId="ambiental">
        <p>conteudo</p>
      </ThemeScope>,
    );
    const scope = container.firstElementChild as HTMLElement;
    expect(scope.getAttribute(THEME_ATTRIBUTE)).toBe('ambiental');
    expect(scope.style.display).toBe('contents');
  });
});
