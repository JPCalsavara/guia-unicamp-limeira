// Conjuntos de dados de src/data usados por blocos de conteudo.
// O texto continua no modulo de dados e o bloco referencia o conjunto pela chave.
import {
  ftGraduationCeremonyData,
  padComparisonData,
  ftInternshipProceduresData,
  ftTccProceduresData,
  pifGuidelinesData,
} from '@/data/academic';
import { internshipVsTraineeData, marketVsResearchData } from '@/data/careerExpanded';
import type { StepDataset, TableDataset, TableRow } from './schema';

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
