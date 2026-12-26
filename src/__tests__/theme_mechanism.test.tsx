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
  resolveThemeInheritance,
  getTheme,
  ThemeScope,
} from '../modules/theme';
import { PreferencesProvider, usePreferences } from '../modules/preferences';
import { COURSE_IDS, COURSES, type CourseId } from '../data/courses';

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
  it('da a cada engenharia, saneamento e curso da FCA um tema proprio que estende o tema do grupo', () => {
    const engenharias = COURSE_IDS.filter((id) => id.startsWith('eng-'));
    expect(engenharias).toEqual(['eng-ambiental', 'eng-telecomunicacoes', 'eng-transportes', 'eng-manufatura', 'eng-producao']);
    const fca = COURSES.filter((course) => course.campus === 'fca' && !course.id.startsWith('eng-')).map((course) => course.id);
    expect(fca).toHaveLength(7);
    const ambientalCourses: readonly CourseId[] = ['saneamento-ambiental'];
    const groups: Array<[string, readonly CourseId[]]> = [
      ['engenharias', engenharias],
      ['fca', fca],
      ['ambiental', ambientalCourses],
    ];
    groups.forEach(([group, ids]) => {
      const groupTheme = getTheme(group)!;
      ids.forEach((id) => {
        expect(getThemeIdForCourse(id)).toBe(id);
        const theme = getTheme(id)!;
        expect(theme.extends).toBe(group);
        expect(theme.tokens).toEqual(groupTheme.tokens);
      });
    });
    const themed = new Set<CourseId>([...engenharias, ...fca, ...ambientalCourses]);
    COURSE_IDS.filter((id) => !themed.has(id)).forEach((id) => {
      expect(getThemeIdForCourse(id)).toBeNull();
    });
    expect(getThemeIdForCourse(null)).toBeNull();
  });

  it('na heranca, os tokens do curso vencem os do grupo e os demais sao herdados', () => {
    const [, curso] = resolveThemeInheritance([
      { id: 'grupo', name: 'Grupo', tokens: { '--color-brand': '#111111', '--color-accent': '#222222' } },
      { id: 'curso', name: 'Curso', extends: 'grupo', tokens: { '--color-brand': '#333333' } },
    ]);
    expect(curso.tokens).toEqual({ '--color-brand': '#333333', '--color-accent': '#222222' });
  });

  it('recusa heranca de tema inexistente ou circular', () => {
    expect(() => resolveThemeInheritance([{ id: 'a', name: 'A', extends: 'x', tokens: {} }])).toThrow(/inexistente/);
    expect(() =>
      resolveThemeInheritance([
        { id: 'a', name: 'A', extends: 'b', tokens: {} },
        { id: 'b', name: 'B', extends: 'a', tokens: {} },
      ]),
    ).toThrow(/circular/);
    expect(() => validateTheme({ id: 'a', name: 'A', extends: 'X Y', tokens: {} }, 'teste')).toThrow(/extends/);
  });

  it('gera um seletor por tema com os aliases e os tokens do tema', () => {
    const css = buildThemeCss(THEMES);
    expect(css).toContain(`[${THEME_ATTRIBUTE}='ambiental'] {`);
    expect(css).toContain(`:root:not([${COLOR_MODE_ATTRIBUTE}='${DARK_MODE_VALUE}'])[${THEME_ATTRIBUTE}='ambiental'],`);
    expect(css).toContain(`:root:not([${COLOR_MODE_ATTRIBUTE}='${DARK_MODE_VALUE}']) [${THEME_ATTRIBUTE}='ambiental'] {`);
    expect(css).toContain('--color-brand: #1b6b43;');
    expect(css).toContain('--font-sans: var(--font-nunito)');
    expect(css).toContain(`[${THEME_ATTRIBUTE}='engenharias'] {`);
    expect(css).toContain('--font-sans: var(--font-ibm-plex-sans)');
    expect(css).toContain(`[${THEME_ATTRIBUTE}='nutricao'] {`);
    expect(css).toContain('--font-sans: var(--font-source-sans)');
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
    expect(document.documentElement.getAttribute(THEME_ATTRIBUTE)).toBe('eng-ambiental');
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
    expect(document.documentElement.getAttribute(THEME_ATTRIBUTE)).toBe('eng-ambiental');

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
