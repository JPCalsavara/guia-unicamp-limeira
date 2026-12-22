// Aplicadores de atributos de dado no documentElement.
// Esta e a unica costura que escreve data attributes de
// escala tipografica, filtro de cor e tema do curso no documento.
// O modo e fixo em claro e declarado no layout raiz.
import { THEME_ATTRIBUTE } from '@/modules/theme/css';
import type { FontSizeOption, ColorFilterOption } from './types';

export function applyFontSize(fontSize: FontSizeOption): void {
  document.documentElement.setAttribute('data-font-size', fontSize);
}

export function applyColorFilter(colorFilter: ColorFilterOption): void {
  if (colorFilter === 'none') {
    document.documentElement.removeAttribute('data-color-filter');
  } else {
    document.documentElement.setAttribute('data-color-filter', colorFilter);
  }
}

// Tema visual do curso salvo. Sem tema, vale o tema base do portal.
export function applyCourseTheme(themeId: string | null): void {
  if (themeId) {
    document.documentElement.setAttribute(THEME_ATTRIBUTE, themeId);
  } else {
    document.documentElement.removeAttribute(THEME_ATTRIBUTE);
  }
}
