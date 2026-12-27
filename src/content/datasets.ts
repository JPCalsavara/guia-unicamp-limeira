// Conjuntos de dados de src/data usados por blocos de conteudo.
// O texto continua no modulo de dados e o bloco referencia o conjunto pela chave.
import {
  ftGraduationCeremonyData,
  padComparisonData,
  postgraduateProgramsData,
  scholarshipTypesData,
  ftInternshipProceduresData,
  ftTccProceduresData,
  pifGuidelinesData,
} from '@/data/academic';
import { internshipVsTraineeData, marketVsResearchData } from '@/data/careerExpanded';
import type { CardDataset, CardItem, StepDataset, TableDataset, TableRow } from './schema';

export interface StepItem {
  stepNumber: number | string;
  title: string;
  description: string;
  detail: string;
}

export const stepDatasets: Record<StepDataset, StepItem[]> = {
  internshipProcedures: ftInternshipProceduresData,
  tccProcedures: ftTccProceduresData,
  pifGuidelines: pifGuidelinesData,
  graduationCeremony: ftGraduationCeremonyData,
};

// Linhas de tabela montadas a partir de um conjunto de src/data.
export function tableDatasets(source: TableDataset): TableRow[] {
  switch (source.dataset) {
    case 'padComparison': {
      const [withLabel, withoutLabel] = source.pills;
      return padComparisonData.map((item) => ({
        header: item.criterion,
        cells: [
          { pill: { label: withLabel, tone: 'brand' }, text: item.withScholarship },
          { pill: { label: withoutLabel, tone: 'accent' }, text: item.withoutScholarship },
        ],
      }));
    }
    case 'internshipVsTrainee':
      return internshipVsTraineeData.map((row) => ({
        header: row.criterion,
        cells: [{ text: row.estagio }, { text: row.trainee }, { text: row.junior }],
      }));
    case 'marketVsResearch':
      return marketVsResearchData.map((row) => ({
        header: row.criterion,
        cells: [{ text: row.mercado }, { text: row.pesquisa }],
      }));
  }
}

// Cartoes montados a partir de um conjunto de src/data.
export function cardDatasets(source: CardDataset): CardItem[] {
  switch (source.dataset) {
    case 'postgraduatePrograms':
      return postgraduateProgramsData.map((program) => ({
        id: program.id,
        icon: 'award',
        tone: 'brand',
        title: program.name,
        meta: `${program.degree}, ${program.unit}`,
        text: program.description,
        steps: [
          { label: source.labels.researchLines, text: program.researchLines.join('; ') },
          { label: source.labels.admission, text: program.selectionProcess },
        ],
      }));
    case 'scholarshipTypes':
      return scholarshipTypesData.map((scholarship, index) => ({
        icon: 'check-circle',
        tone: index === 0 ? 'accent' : 'highlight',
        title: `${source.labels.prefix} ${scholarship.agency}`,
        meta: scholarship.monthlyValue,
        text: scholarship.fullName,
        steps: [
          { label: source.labels.duration, text: scholarship.duration },
          { label: source.labels.requirements, text: scholarship.requirements },
        ],
      }));
  }
}
