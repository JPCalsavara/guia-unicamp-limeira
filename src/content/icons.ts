// Registro de icones serializaveis.
// O conteudo JSON referencia icones por chave estavel e os componentes
// resolvem a chave para o componente do lucide-react neste unico ponto.
import {
  AlertCircle,
  AlertTriangle,
  Award,
  BookOpen,
  Brain,
  Building,
  Building2,
  Bus,
  Calendar,
  Check,
  CheckCircle2,
  Cloud,
  Compass,
  Cpu,
  DollarSign,
  ExternalLink,
  FileText,
  GraduationCap,
  Home,
  Instagram,
  Key,
  Lightbulb,
  MapPin,
  Monitor,
  PartyPopper,
  Printer,
  Repeat,
  ShieldCheck,
  Sparkles,
  Store,
  Terminal,
  Users,
  Users2,
  Utensils,
  Wifi,
  Workflow,
  XCircle,
  Youtube,
  type LucideIcon,
} from 'lucide-react';

export const iconRegistry = {
  'alert-circle': AlertCircle,
  'alert-triangle': AlertTriangle,
  award: Award,
  'book-open': BookOpen,
  brain: Brain,
  building: Building,
  'building-2': Building2,
  bus: Bus,
  calendar: Calendar,
  check: Check,
  'check-circle': CheckCircle2,
  cloud: Cloud,
  compass: Compass,
  cpu: Cpu,
  'dollar-sign': DollarSign,
  'external-link': ExternalLink,
  'file-text': FileText,
  'graduation-cap': GraduationCap,
  home: Home,
  instagram: Instagram,
  key: Key,
  lightbulb: Lightbulb,
  'map-pin': MapPin,
  monitor: Monitor,
  'party-popper': PartyPopper,
  printer: Printer,
  repeat: Repeat,
  'shield-check': ShieldCheck,
  sparkles: Sparkles,
  store: Store,
  terminal: Terminal,
  users: Users,
  'users-round': Users2,
  utensils: Utensils,
  wifi: Wifi,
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
