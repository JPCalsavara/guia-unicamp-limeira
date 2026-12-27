import type { CourseId } from '@/data/courses';
import rawData from '@/content/data/complementaryHours.json';

export type ComplementaryRegimeKind = 'geral' | 'extensao';

export interface ComplementaryCategoryRule {
  id: string;
  label: string;
  ruleSummary: string;
  maxTotalHours: number | null;
  maxPerSemesterHours: number | null;
  multiplier: number;
  suggestedHours: number;
  requiresEvaluation: boolean;
  requiresExternalAudience: boolean;
}

export interface ComplementaryRegime {
  id: string;
  code: string;
  name: string;
  catalogNote: string;
  kind: ComplementaryRegimeKind;
  targetHours: number;
  targetCredits: number;
  minDistinctCategories: number;
  deadlineNote: string;
  officialPdfUrl: string;
  officialPdfLabel: string;
  categories: ComplementaryCategoryRule[];
}

export interface CourseComplementaryConfig {
  courseId: ComplementaryCourseId;
  courseName: string;
  courseShortName: string;
  regimes: ComplementaryRegime[];
}

export const COMPLEMENTARY_COURSE_IDS = [
  'bsi',
  'tads',
  'eng-ambiental',
  'saneamento-ambiental',
  'eng-transportes',
  'eng-telecomunicacoes',
] as const;

export type ComplementaryCourseId = (typeof COMPLEMENTARY_COURSE_IDS)[number];

export const COMPLEMENTARY_COURSES: readonly CourseComplementaryConfig[] =
  rawData.courses as unknown as CourseComplementaryConfig[];

const configByCourse = new Map<ComplementaryCourseId, CourseComplementaryConfig>(
  COMPLEMENTARY_COURSES.map((cfg) => [cfg.courseId, cfg])
);

export function hasComplementaryConfig(
  courseId: CourseId | string | null | undefined
): courseId is ComplementaryCourseId {
  return typeof courseId === 'string' && configByCourse.has(courseId as ComplementaryCourseId);
}

export function getComplementaryConfig(courseId: ComplementaryCourseId): CourseComplementaryConfig {
  return configByCourse.get(courseId)!;
}

export interface ActivityEntry {
  id: string;
  categoryId: string;
  title: string;
  rawHours: number;
  semester: string;
}

export interface CategoryEvaluation {
  categoryId: string;
  label: string;
  rawHours: number;
  afterMultiplierHours: number;
  validHours: number;
  discardedHours: number;
  hitTotalCap: boolean;
  hitSemesterCap: boolean;
  maxTotalHours: number | null;
  maxPerSemesterHours: number | null;
  entryCount: number;
}

export interface EntryEvaluation {
  entry: ActivityEntry;
  categoryLabel: string;
  afterMultiplierHours: number;
  validHours: number;
  discardedHours: number;
  capReason: 'none' | 'semester' | 'total' | 'both';
}

export interface ComplementaryEvaluation {
  targetHours: number;
  totalRawHours: number;
  totalAfterMultiplierHours: number;
  totalValidHours: number;
  totalDiscardedByCap: number;
  remainingHours: number;
  excessHours: number;
  progressPct: number;
  distinctCategoriesCount: number;
  minDistinctCategories: number;
  meetsDiversityRequirement: boolean;
  isComplete: boolean;
  entryResults: EntryEvaluation[];
  categoryBreakdown: CategoryEvaluation[];
}

function roundHours(value: number): number {
  return Math.round(value * 100) / 100;
}

// Motor puro que aplica multiplicadores, tetos por semestre e tetos totais por categoria.
export function evaluateComplementaryHours(
  regime: ComplementaryRegime,
  entries: readonly ActivityEntry[]
): ComplementaryEvaluation {
  const categoryMap = new Map(regime.categories.map((cat) => [cat.id, cat]));
  const usedByCategory = new Map<string, number>();
  const usedByCategorySemester = new Map<string, number>();
  const breakdownMap = new Map<string, CategoryEvaluation>();

  const entryResults: EntryEvaluation[] = [];
  let totalRawHours = 0;
  let totalAfterMultiplierHours = 0;
  let totalValidHours = 0;

  entries.forEach((entry) => {
    const category = categoryMap.get(entry.categoryId);
    if (!category || !Number.isFinite(entry.rawHours) || entry.rawHours <= 0) {
      return;
    }

    const semKey = `${entry.categoryId}::${entry.semester.trim().toLowerCase() || 'geral'}`;
    const rawHours = roundHours(entry.rawHours);
    const afterMultiplier = roundHours(rawHours * category.multiplier);

    let allowed = afterMultiplier;
    let hitSemester = false;
    let hitTotal = false;

    if (category.maxPerSemesterHours !== null) {
      const prevSem = usedByCategorySemester.get(semKey) ?? 0;
      const remSem = Math.max(0, roundHours(category.maxPerSemesterHours - prevSem));
      if (allowed > remSem) {
        allowed = remSem;
        hitSemester = true;
      }
    }

    if (category.maxTotalHours !== null) {
      const prevTotal = usedByCategory.get(entry.categoryId) ?? 0;
      const remTotal = Math.max(0, roundHours(category.maxTotalHours - prevTotal));
      if (allowed > remTotal) {
        allowed = remTotal;
        hitTotal = true;
      }
    }

    allowed = roundHours(allowed);
    const discarded = roundHours(Math.max(0, afterMultiplier - allowed));

    usedByCategory.set(entry.categoryId, roundHours((usedByCategory.get(entry.categoryId) ?? 0) + allowed));
    usedByCategorySemester.set(semKey, roundHours((usedByCategorySemester.get(semKey) ?? 0) + allowed));

    totalRawHours = roundHours(totalRawHours + rawHours);
    totalAfterMultiplierHours = roundHours(totalAfterMultiplierHours + afterMultiplier);
    totalValidHours = roundHours(totalValidHours + allowed);

    const capReason: EntryEvaluation['capReason'] =
      hitSemester && hitTotal ? 'both' : hitTotal ? 'total' : hitSemester ? 'semester' : 'none';

    entryResults.push({
      entry,
      categoryLabel: category.label,
      afterMultiplierHours: afterMultiplier,
      validHours: allowed,
      discardedHours: discarded,
      capReason,
    });

    const existing = breakdownMap.get(entry.categoryId);
    if (existing) {
      existing.rawHours = roundHours(existing.rawHours + rawHours);
      existing.afterMultiplierHours = roundHours(existing.afterMultiplierHours + afterMultiplier);
      existing.validHours = roundHours(existing.validHours + allowed);
      existing.discardedHours = roundHours(existing.discardedHours + discarded);
      existing.hitTotalCap = existing.hitTotalCap || hitTotal;
      existing.hitSemesterCap = existing.hitSemesterCap || hitSemester;
      existing.entryCount += 1;
    } else {
      breakdownMap.set(entry.categoryId, {
        categoryId: category.id,
        label: category.label,
        rawHours,
        afterMultiplierHours: afterMultiplier,
        validHours: allowed,
        discardedHours: discarded,
        hitTotalCap: hitTotal,
        hitSemesterCap: hitSemester,
        maxTotalHours: category.maxTotalHours,
        maxPerSemesterHours: category.maxPerSemesterHours,
        entryCount: 1,
      });
    }
  });

  const categoryBreakdown = Array.from(breakdownMap.values());
  const distinctCategoriesCount = categoryBreakdown.filter((item) => item.validHours > 0).length;
  const meetsDiversityRequirement = distinctCategoriesCount >= regime.minDistinctCategories;
  const remainingHours = roundHours(Math.max(0, regime.targetHours - totalValidHours));
  const excessHours = roundHours(Math.max(0, totalValidHours - regime.targetHours));
  const totalDiscardedByCap = roundHours(Math.max(0, totalAfterMultiplierHours - totalValidHours));
  const progressPct =
    regime.targetHours > 0 ? Math.min(100, Math.round((totalValidHours / regime.targetHours) * 100)) : 100;

  return {
    targetHours: regime.targetHours,
    totalRawHours,
    totalAfterMultiplierHours,
    totalValidHours,
    totalDiscardedByCap,
    remainingHours,
    excessHours,
    progressPct,
    distinctCategoriesCount,
    minDistinctCategories: regime.minDistinctCategories,
    meetsDiversityRequirement,
    isComplete: remainingHours === 0 && meetsDiversityRequirement,
    entryResults,
    categoryBreakdown,
  };
}
