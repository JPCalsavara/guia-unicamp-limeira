// Contrato de temas do portal.
// Um tema e um documento de dados que sobrescreve apenas os tokens listados
// aqui. Os componentes nunca conhecem temas nem cursos: eles consomem tokens,
// e o tema troca o valor desses tokens dentro do seletor do proprio tema.

export type ThemeTokenKind = 'color' | 'length' | 'shadow' | 'border' | 'font';

// Fontes que um tema pode usar. Cada uma e carregada no layout raiz via
// next/font, sem pre-carregamento, com a variavel CSS listada aqui; o navegador
// so baixa a fonte quando um tema ativo a usa. A familia base, Inter, tambem
// pode ser referenciada.
export const THEME_FONT_VARIABLES = ['--font-inter', '--font-nunito', '--font-ibm-plex-sans', '--font-source-sans'] as const;

// Tokens que um tema pode sobrescrever, com o tipo de valor aceito em cada um.
// Para expor um novo ponto de personalizacao, o componente passa a ler um token
// com valor padrao, por exemplo var(--card-tone-width, 3px), e o token entra
// nesta lista.
export const THEMABLE_TOKENS = {
  // Superficies e texto
  '--color-bg': 'color',
  '--color-surface': 'color',
  '--color-surface-raised': 'color',
  '--color-border': 'color',
  '--color-text': 'color',
  '--color-text-secondary': 'color',
  '--color-text-muted': 'color',
  // Marca e destaque
  '--color-brand': 'color',
  '--color-brand-hover': 'color',
  '--color-brand-soft': 'color',
  '--color-brand-border': 'color',
  '--color-on-brand': 'color',
  '--color-accent': 'color',
  '--color-accent-hover': 'color',
  '--color-accent-soft': 'color',
  '--color-accent-border': 'color',
  '--color-on-accent': 'color',
  '--color-highlight': 'color',
  '--color-success': 'color',
  // Tipografia
  '--font-sans': 'font',
  // Forma
  '--radius-sm': 'length',
  '--radius-md': 'length',
  '--radius-lg': 'length',
  '--radius-xl': 'length',
  '--shadow-sm': 'shadow',
  '--shadow-md': 'shadow',
  // Tokens de componente
  '--navbar-stripe': 'border',
  '--page-header-title-color': 'color',
  '--section-card-shadow': 'shadow',
  '--section-header-border': 'border',
  '--section-header-padding': 'length',
  '--section-icon-color': 'color',
  '--section-icon-bg': 'color',
  '--section-icon-padding': 'length',
  '--card-tone-width': 'length',
} as const satisfies Record<string, ThemeTokenKind>;

export type ThemableToken = keyof typeof THEMABLE_TOKENS;

// Tokens base cujo valor depende de outro token. Uma variavel CSS com var()
// e resolvida no elemento onde foi declarada, entao dentro de um escopo de
// tema esses aliases precisam ser declarados de novo para seguir o tema.
// Devem espelhar src/styles/_tokens.scss; o teste do mecanismo confere.
export const DERIVED_TOKENS: Partial<Record<ThemableToken, string>> = {
  '--color-success': 'var(--color-accent)',
};

// Separa forma e tipografia, que valem nos dois modos, das cores, que valem
// so no modo claro. O modo escuro e unico e troca apenas as cores, entao um
// token entra no escuro quando nao carrega cor propria do tema:
//   fontes e medidas sempre entram;
//   bordas entram quando a cor delas e uma referencia a token;
//   tokens de componente do tipo cor entram quando apontam para um token
//   semantico --color-*, que no escuro resolve para a cor escura;
//   tokens --color-*, cores literais e sombras ficam so no claro.
const SEMANTIC_COLOR_REF = /^var\(--color-[a-z0-9-]+\)$/;

export function appliesInDarkMode(name: ThemableToken, value: string): boolean {
  const kind = THEMABLE_TOKENS[name];
  if (kind === 'font' || kind === 'length') return true;
  if (kind === 'border') return !value.includes('#');
  if (kind === 'color') return !name.startsWith('--color-') && SEMANTIC_COLOR_REF.test(value);
  return false;
}

export interface ThemeDefinition {
  id: string;
  name: string;
  // Tema do qual este herda os tokens. Os tokens proprios vencem os herdados.
  extends?: string;
  tokens: Partial<Record<ThemableToken, string>>;
}

const THEME_ID = /^[a-z][a-z0-9-]*$/;
const COLOR = /^#[0-9a-f]{6}$/i;
const TOKEN_REF = /^var\(--[a-z0-9-]+\)$/;
const LENGTH = /^(0|\d+(\.\d+)?(px|rem))$/;
const SHADOW = /^(none|[0-9a-z .,%()#-]+)$/i;
const FONT = /^var\((--font-[a-z0-9-]+)\)(, ?-?[a-z][a-z -]*)*$/i;
const BORDER = /^(none|\d+(\.\d+)?(px|rem) (solid|dashed|dotted) (#[0-9a-f]{6}|var\(--[a-z0-9-]+\)))$/i;

const VALUE_RULES: Record<ThemeTokenKind, (value: string) => boolean> = {
  color: (value) => COLOR.test(value) || TOKEN_REF.test(value),
  length: (value) => LENGTH.test(value) || TOKEN_REF.test(value),
  shadow: (value) => SHADOW.test(value),
  border: (value) => BORDER.test(value),
  font: (value) => {
    const match = FONT.exec(value);
    return Boolean(match) && (THEME_FONT_VARIABLES as readonly string[]).includes(match![1]);
  },
};

export function isThemableToken(name: string): name is ThemableToken {
  return Object.prototype.hasOwnProperty.call(THEMABLE_TOKENS, name);
}

// Confere um tema vindo do conteudo. Token fora do contrato ou valor fora do
// formato do seu tipo interrompe o build, como acontece com blocos invalidos.
// Os formatos aceitos nao admitem chaves, ponto e virgula nem sinais de tag,
// entao o CSS gerado a partir do tema nao pode sair do seletor do tema.
export function validateTheme(raw: unknown, source: string): ThemeDefinition {
  if (!raw || typeof raw !== 'object') throw new Error(`Tema invalido em ${source}`);
  const value = raw as Record<string, unknown>;
  if (typeof value.id !== 'string' || !THEME_ID.test(value.id)) {
    throw new Error(`Id de tema invalido em ${source}`);
  }
  if (typeof value.name !== 'string' || !value.name.trim()) {
    throw new Error(`Tema ${value.id} sem nome`);
  }
  if (value.extends !== undefined && (typeof value.extends !== 'string' || !THEME_ID.test(value.extends))) {
    throw new Error(`Tema ${value.id}: extends invalido`);
  }
  if (!value.tokens || typeof value.tokens !== 'object') {
    throw new Error(`Tema ${value.id} sem tokens`);
  }
  const tokens: Partial<Record<ThemableToken, string>> = {};
  Object.entries(value.tokens as Record<string, unknown>).forEach(([name, tokenValue]) => {
    if (!isThemableToken(name)) {
      throw new Error(`Tema ${value.id}: o token ${name} nao faz parte do contrato de temas`);
    }
    const kind = THEMABLE_TOKENS[name];
    if (typeof tokenValue !== 'string' || !VALUE_RULES[kind](tokenValue.trim())) {
      throw new Error(`Tema ${value.id}: valor invalido para ${name}, esperado ${kind}`);
    }
    tokens[name] = tokenValue.trim();
  });
  const theme: ThemeDefinition = { id: value.id, name: value.name, tokens };
  if (typeof value.extends === 'string') theme.extends = value.extends;
  return theme;
}

// Resolve a heranca: cada tema recebe os tokens da cadeia de temas que ele
// estende, com os proprios por cima. Tema base inexistente ou ciclo
// interrompe o build.
export function resolveThemeInheritance(themes: readonly ThemeDefinition[]): ThemeDefinition[] {
  const byId = new Map(themes.map((theme) => [theme.id, theme]));
  const resolve = (theme: ThemeDefinition, chain: string[]): ThemeDefinition['tokens'] => {
    if (!theme.extends) return theme.tokens;
    if (chain.includes(theme.extends)) {
      throw new Error(`Heranca circular de temas: ${[...chain, theme.extends].join(' > ')}`);
    }
    const parent = byId.get(theme.extends);
    if (!parent) throw new Error(`Tema ${theme.id} estende tema inexistente: ${theme.extends}`);
    return { ...resolve(parent, [...chain, parent.id]), ...theme.tokens };
  };
  return themes.map((theme) => ({ ...theme, tokens: resolve(theme, [theme.id]) }));
}
