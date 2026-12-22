import type { JourneyStage } from '../types/studentProfile';
import content from '@/content/data/audienceProfiles.json';

// Identificadores dos quatro perfis de publico do portal.
// Mapeiam o momento do estudante a eixos tematicos ja existentes em headerTopics.
export type AudienceProfileId = 'futuro-ingressante' | 'calouro' | 'aluno-regular' | 'formando';

// Ancora destino reaproveitando os href ja declarados em headerNavSections.
export interface AudienceAnchor {
  title: string;
  href: string;
}

export interface AudienceProfile {
  id: AudienceProfileId;
  label: string;
  summary: string;
  themeAxis: string;
  anchors: AudienceAnchor[];
}

export const audienceProfiles: AudienceProfile[] = content.audienceProfiles as AudienceProfile[];

// Converte o perfil de publico para o estagio de jornada existente.
// Futuro ingressante ainda nao esta na graduacao e retorna null.
export function audienceToJourneyStage(id: AudienceProfileId): JourneyStage | null {
  switch (id) {
    case 'futuro-ingressante':
      return null;
    case 'calouro':
      return 'calouro';
    case 'aluno-regular':
      return 'meio';
    case 'formando':
      return 'formando';
    default:
      return null;
  }
}
