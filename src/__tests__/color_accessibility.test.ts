import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { THEMES } from '../modules/theme';

function hexToRgb(hex: string): [number, number, number] {
  const cleanHex = hex.replace('#', '').trim();
  const fullHex = cleanHex.length === 3
    ? cleanHex.split('').map((c) => c + c).join('')
    : cleanHex;

  const num = parseInt(fullHex, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return [r, g, b];
}

function getRelativeLuminance(rgb: [number, number, number]): number {
  const srgb = rgb.map((val) => {
    const channel = val / 255;
    return channel <= 0.03928
      ? channel / 12.92
      : Math.pow((channel + 0.055) / 1.055, 2.4);
  });

  return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
}

function getContrastRatio(color1: string, color2: string): number {
  const rgb1 = hexToRgb(color1);
  const rgb2 = hexToRgb(color2);
  const lum1 = getRelativeLuminance(rgb1);
  const lum2 = getRelativeLuminance(rgb2);

  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);

  return (brightest + 0.05) / (darkest + 0.05);
}

const tokensSource = fs.readFileSync(path.resolve(process.cwd(), 'src/styles/_tokens.scss'), 'utf8');

function readTokens(source: string): Map<string, string> {
  const tokens = new Map<string, string>();
  const pattern = /^\s*(--[a-z0-9-]+):\s*([^;]+);/gm;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(source)) !== null) {
    tokens.set(match[1], match[2].trim());
  }
  return tokens;
}

const tokens = readTokens(tokensSource);

// Resolve referencias var() ate chegar a um valor hexadecimal declarado nos tokens
function resolveToken(source: Map<string, string>, name: string): string {
  let value = source.get(name);
  const visited = new Set<string>();
  while (value && value.startsWith('var(')) {
    const ref = value.slice(4, -1).split(',')[0].trim();
    if (visited.has(ref)) throw new Error(`Referencia circular em ${name}`);
    visited.add(ref);
    value = source.get(ref);
  }
  if (!value || !/^#[0-9a-f]{6}$/i.test(value)) {
    throw new Error(`Token ${name} nao resolve para hexadecimal: ${value}`);
  }
  return value;
}

function token(name: string): string {
  return resolveToken(tokens, name);
}

describe('Testes de Acessibilidade Cromatica WCAG 2.1 a partir dos design tokens', () => {
  it('deve validar contraste AAA do texto principal e secundario sobre fundo e superficie', () => {
    expect(getContrastRatio(token('--color-text'), token('--color-bg'))).toBeGreaterThanOrEqual(7.0);
    expect(getContrastRatio(token('--color-text-secondary'), token('--color-surface'))).toBeGreaterThanOrEqual(7.0);
  });

  it('deve validar contraste AA do texto atenuado sobre fundo, superficie e superficie elevada', () => {
    expect(getContrastRatio(token('--color-text-muted'), token('--color-bg'))).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(token('--color-text-muted'), token('--color-surface'))).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(token('--color-text-muted'), token('--color-surface-raised'))).toBeGreaterThanOrEqual(4.5);
  });

  it('deve validar contraste AA da cor de marca com o texto sobre marca e sobre o fundo suave', () => {
    expect(getContrastRatio(token('--color-brand'), token('--color-on-brand'))).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(token('--color-brand'), token('--color-brand-soft'))).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(token('--color-brand-hover'), token('--color-on-brand'))).toBeGreaterThanOrEqual(4.5);
  });

  it('deve validar contraste minimo de componentes de interface para a cor de destaque', () => {
    expect(getContrastRatio(token('--color-accent'), token('--color-on-accent'))).toBeGreaterThanOrEqual(3.0);
    expect(getContrastRatio(token('--color-accent-hover'), token('--color-on-accent'))).toBeGreaterThanOrEqual(4.5);
  });

  it('deve validar contraste AA das cores de alerta e perigo sobre superficie', () => {
    expect(getContrastRatio(token('--color-warning'), token('--color-surface'))).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(token('--color-danger'), token('--color-surface'))).toBeGreaterThanOrEqual(4.5);
  });

  it('deve garantir que globals.scss consome os tokens e o modo escuro unico, sem a paleta Dracula', () => {
    const globalsContent = fs.readFileSync(path.resolve(process.cwd(), 'src/styles/globals.scss'), 'utf8');

    expect(globalsContent).toContain("@use 'tokens';");
    expect(globalsContent).toContain("@use 'dark-mode';");
    expect(globalsContent).not.toContain('dracula');
  });

  it('deve garantir que os botoes principais usam o token de texto sobre marca e nao branco estatico', () => {
    const modules = [
      'src/app/page.module.scss',
      'src/components/blocks/ActionButton/ActionButton.module.scss',
      'src/app/links/links.module.scss',
    ];
    modules.forEach((modulePath) => {
      const content = fs.readFileSync(path.resolve(process.cwd(), modulePath), 'utf8');
      expect(content).toContain('color: var(--color-on-brand);');
    });
  });

  it('deve garantir que nenhum modulo SCSS declara cor literal fora dos tokens', () => {
    const offenders: string[] = [];
    const walk = (dir: string) => {
      fs.readdirSync(dir, { withFileTypes: true }).forEach((entry) => {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          walk(full);
        } else if (entry.name.endsWith('.module.scss')) {
          const content = fs.readFileSync(full, 'utf8');
          if (/#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/.test(content)) {
            offenders.push(path.relative(process.cwd(), full));
          }
        }
      });
    };
    walk(path.resolve(process.cwd(), 'src'));
    expect(offenders).toEqual([]);
  });
});

// Cada tema registrado e o tema base com os seus tokens por cima. As mesmas
// exigencias de contraste do tema base valem para todos os temas de curso.
const THEME_CONTRAST_PAIRS: Array<[string, string, number]> = [
  ['--color-text', '--color-bg', 7.0],
  ['--color-text', '--color-surface', 7.0],
  ['--color-text-secondary', '--color-surface', 7.0],
  ['--color-text-muted', '--color-bg', 4.5],
  ['--color-text-muted', '--color-surface', 4.5],
  ['--color-text-muted', '--color-surface-raised', 4.5],
  ['--color-brand', '--color-on-brand', 4.5],
  ['--color-brand', '--color-brand-soft', 4.5],
  ['--color-brand', '--color-bg', 4.5],
  ['--color-brand-hover', '--color-on-brand', 4.5],
  ['--color-accent', '--color-on-accent', 3.0],
  ['--color-accent', '--color-accent-soft', 4.5],
  ['--color-accent-hover', '--color-on-accent', 4.5],
  ['--color-highlight', '--color-surface', 4.5],
  ['--color-success', '--color-surface', 4.5],
  ['--color-warning', '--color-surface', 4.5],
  ['--color-danger', '--color-surface', 4.5],
];

describe.each(THEMES.map((theme) => [theme.id, theme] as const))('Contraste WCAG do tema %s', (_id, theme) => {
  const themed = new Map(tokens);
  Object.entries(theme.tokens).forEach(([name, value]) => themed.set(name, value as string));

  it.each(THEME_CONTRAST_PAIRS)('%s sobre %s atinge %s:1', (foreground, background, minimum) => {
    const ratio = getContrastRatio(resolveToken(themed, foreground), resolveToken(themed, background));
    expect(ratio).toBeGreaterThanOrEqual(minimum);
  });

  it('o titulo do cabecalho de pagina mantem contraste AAA quando o tema o troca', () => {
    if (!theme.tokens['--page-header-title-color']) return;
    const ratio = getContrastRatio(
      resolveToken(themed, '--page-header-title-color'),
      resolveToken(themed, '--color-bg'),
    );
    expect(ratio).toBeGreaterThanOrEqual(7.0);
  });
});

// O modo escuro e unico e sobrescreve o tema base. Valem as mesmas exigencias
// de contraste, mais as cores de categoria usadas como texto.
const darkSource = fs.readFileSync(path.resolve(process.cwd(), 'src/styles/_dark-mode.scss'), 'utf8');
const darkTokens = new Map([...tokens, ...readTokens(darkSource)]);

describe('Contraste WCAG do modo escuro', () => {
  it.each([
    ...THEME_CONTRAST_PAIRS,
    ['--color-category-purple', '--color-surface', 4.5],
    ['--color-category-amber', '--color-surface', 4.5],
    ['--color-institutional', '--color-surface', 4.5],
    ['--color-text-muted', '--color-brand-soft', 4.5],
  ] as Array<[string, string, number]>)('%s sobre %s atinge %s:1', (foreground, background, minimum) => {
    const ratio = getContrastRatio(resolveToken(darkTokens, foreground), resolveToken(darkTokens, background));
    expect(ratio).toBeGreaterThanOrEqual(minimum);
  });
});
