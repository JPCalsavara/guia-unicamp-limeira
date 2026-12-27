import {
  CourseId,
  JourneyStage,
  StudentPriority,
  StudentAvailability,
} from '@/types/studentProfile';
import text from '@/content/data/quizRecommendation.json';

export interface RecommendationInput {
  course: CourseId;
  stage: JourneyStage;
  priority: StudentPriority;
  availability: StudentAvailability;
}

export interface RecommendedSection {
  label: string;
  href: string;
  reason: string;
}

export interface Recommendation {
  sections: RecommendedSection[];
  pitfalls: string[];
  balanceMessage: string;
}

// Textos das recomendacoes em src/content/data/quizRecommendation.json.
const prioritySections = text.prioritySections as Record<StudentPriority, RecommendedSection>;
const stageSections = text.stageSections as Record<JourneyStage, RecommendedSection>;
const campusSection: RecommendedSection = text.campusSection;
const stagePitfalls = text.stagePitfalls as Record<JourneyStage, string[]>;

function buildBalanceMessage(input: RecommendationInput): string {
  return `${text.balance.base} ${text.balance[input.availability]}`;
}

export function buildRecommendation(input: RecommendationInput): Recommendation {
  const sections: RecommendedSection[] = [];
  const seen = new Set<string>();

  const push = (section: RecommendedSection) => {
    if (!seen.has(section.href)) {
      seen.add(section.href);
      sections.push(section);
    }
  };

  push(prioritySections[input.priority]);
  push(stageSections[input.stage]);
  push(campusSection);

  const pitfalls = [...stagePitfalls[input.stage]];

  if (input.availability === 'alta' && input.priority !== 'cicloBasico') {
    pitfalls.push(text.extraPitfallHighAvailability);
  }

  return {
    sections,
    pitfalls,
    balanceMessage: buildBalanceMessage(input),
  };
}
