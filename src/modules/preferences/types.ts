// Tipos compartilhados do modulo de preferencias.
// Modo de cor do portal. O escuro e unico e troca apenas as cores do tema do curso.
export type ColorModeOption = 'light' | 'dark';

export type FontSizeOption = 'normal' | 'large' | 'extralarge';

export type ColorFilterOption =
  | 'none'
  | 'protanopia'
  | 'deuteranopia'
  | 'tritanopia'
  | 'achromatopsia'
  | 'high-contrast-yellow';
