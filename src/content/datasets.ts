// Conjuntos de dados de src/data usados por blocos de conteudo.
// O texto continua no modulo de dados e o bloco referencia o conjunto pela chave.
import {
  ftGraduationCeremonyData,
  ftInternshipProceduresData,
  ftTccProceduresData,
  pifGuidelinesData,
} from '@/data/academic';
import type { StepDataset } from './schema';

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
