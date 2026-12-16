// Registro de icones serializaveis.
// O conteudo JSON referencia icones por chave estavel e os componentes
// resolvem a chave para o componente do lucide-react neste unico ponto.
import {
  Brain,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Lightbulb,
  Terminal,
  Workflow,
  XCircle,
  Youtube,
  type LucideIcon,
} from 'lucide-react';

export const iconRegistry = {
  brain: Brain,
  'check-circle': CheckCircle2,
  cpu: Cpu,
  'external-link': ExternalLink,
  lightbulb: Lightbulb,
  terminal: Terminal,
  workflow: Workflow,
  'x-circle': XCircle,
  youtube: Youtube,
} satisfies Record<string, LucideIcon>;

export type IconKey = keyof typeof iconRegistry;

export function isIconKey(value: string): value is IconKey {
  return Object.prototype.hasOwnProperty.call(iconRegistry, value);
}

export function resolveIcon(key: IconKey): LucideIcon {
  const icon = iconRegistry[key];
  if (!icon) {
    throw new Error(`Icone desconhecido no conteudo: ${key}`);
  }
  return icon;
}
