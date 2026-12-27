// Contrato da biblioteca de componentes exibida em /componentes.
// Cada entrada documenta um componente real de src/components: o que ele
// faz, quando usar, suas props e exemplos renderizados ao vivo. O codigo
// mostrado em cada exemplo e gerado a partir das mesmas props usadas na
// renderizacao, entao exemplo e codigo nunca divergem.
import type React from 'react';

export type CategoryId =
  | 'blocos'
  | 'layout'
  | 'navegacao'
  | 'preferencias'
  | 'mural'
  | 'academico'
  | 'carreira';

export interface CategoryDoc {
  id: CategoryId;
  title: string;
  description: string;
}

export interface PropDoc {
  name: string;
  type: string;
  required?: boolean;
  default?: string;
  description: string;
}

// Controle do playground. O valor escolhido entra nas props do exemplo.
export type ControlDoc =
  | { kind: 'select'; name: string; label: string; options: readonly (string | number)[] }
  | { kind: 'boolean'; name: string; label: string }
  | { kind: 'text'; name: string; label: string; multiline?: boolean }
  | { kind: 'number'; name: string; label: string; min?: number; max?: number };

export type ExampleValues = Record<string, unknown>;

export interface ExampleDoc {
  title: string;
  description?: string;
  // Valores iniciais dos controles; tambem sao as props do exemplo estatico
  values?: ExampleValues;
  controls?: ControlDoc[];
  render: (values: ExampleValues) => React.ReactNode;
  // Codigo JSX exibido. Sem ele, o exemplo nao mostra a aba JSX.
  jsx?: (values: ExampleValues) => string;
  // Bloco de conteudo equivalente, para quem escreve as paginas em JSON
  json?: (values: ExampleValues) => unknown;
  // O exemplo ocupa a largura toda e dispensa o fundo quadriculado
  wide?: boolean;
}

export interface ComponentDoc {
  id: string;
  name: string;
  category: CategoryId;
  // Arquivos de src/components documentados por esta entrada
  sources: string[];
  summary: string;
  whenToUse: string[];
  // Tipo de bloco no contrato de conteudo, quando o componente e um bloco
  blockType?: string;
  // Rotas do portal onde o componente aparece em uso real
  usedIn?: string[];
  props: PropDoc[];
  examples: ExampleDoc[];
  notes?: string[];
  accessibility?: string[];
}
