import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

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

describe('Testes de Acessibilidade Cromatica WCAG 2.1 e Contraste nos Botoes', () => {
  const lightBg = '#f8fafc';
  const lightSurface = '#ffffff';
  const textPrimary = '#0a0f1d';
  const textSecondary = '#27364b';
  const textMuted = '#52637a';
  const ftBlue = '#0460b1';
  const ftBlueSoft = '#e2effa';
  const warning = '#b45309';
  const danger = '#b91c1c';
  const institutionalBlue = '#1e40af';
  const white = '#ffffff';

  it('deve validar razao de contraste AAA no botao primario no modo claro institucional', () => {
    const lightModeButtonContrast = getContrastRatio(institutionalBlue, white);
    expect(lightModeButtonContrast).toBeGreaterThanOrEqual(7.0);
  });

  it('deve validar contraste AAA do texto principal e secundario sobre o fundo claro', () => {
    expect(getContrastRatio(textPrimary, lightBg)).toBeGreaterThanOrEqual(7.0);
    expect(getContrastRatio(textSecondary, lightSurface)).toBeGreaterThanOrEqual(7.0);
  });

  it('deve validar contraste AA do texto atenuado sobre fundo e superficie', () => {
    expect(getContrastRatio(textMuted, lightBg)).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(textMuted, lightSurface)).toBeGreaterThanOrEqual(4.5);
  });

  it('deve validar contraste AA do azul institucional com texto branco e sobre o fundo suave', () => {
    expect(getContrastRatio(ftBlue, white)).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(ftBlue, ftBlueSoft)).toBeGreaterThanOrEqual(4.5);
  });

  it('deve validar contraste AA das cores de alerta e perigo sobre superficie clara', () => {
    expect(getContrastRatio(warning, lightSurface)).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(danger, lightSurface)).toBeGreaterThanOrEqual(4.5);
  });

  it('deve validar que globals.scss define o token semantico on-primary do tema claro e nao possui tema escuro', () => {
    const globalsPath = path.resolve(process.cwd(), 'src/styles/globals.scss');
    const globalsContent = fs.readFileSync(globalsPath, 'utf8');

    expect(globalsContent).toContain('--on-primary: #ffffff;');
    expect(globalsContent).not.toContain("[data-theme='dark']");
    expect(globalsContent).not.toContain('dracula');
  });

  it('deve validar que os botoes principais utilizam a variavel on-primary e nao branco estatico', () => {
    const pageModulePath = path.resolve(process.cwd(), 'src/app/page.module.scss');
    const pageModuleContent = fs.readFileSync(pageModulePath, 'utf8');

    const calourosModulePath = path.resolve(process.cwd(), 'src/app/calouros/calouros.module.scss');
    const calourosModuleContent = fs.readFileSync(calourosModulePath, 'utf8');

    const academicoModulePath = path.resolve(process.cwd(), 'src/app/academico/academico.module.scss');
    const academicoModuleContent = fs.readFileSync(academicoModulePath, 'utf8');

    const linksModulePath = path.resolve(process.cwd(), 'src/app/links/links.module.scss');
    const linksModuleContent = fs.readFileSync(linksModulePath, 'utf8');

    expect(pageModuleContent).toContain('color: var(--on-primary);');
    expect(calourosModuleContent).toContain('color: var(--on-primary);');
    expect(academicoModuleContent).toContain('color: var(--on-primary);');
    expect(linksModuleContent).toContain('color: var(--on-primary);');

    // Validar contraste aprimorado de stepDetail
    expect(academicoModuleContent).toContain('color: var(--text-secondary);');
  });
});
