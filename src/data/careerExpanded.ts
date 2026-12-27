import content from '@/content/data/careerExpanded.json';

export interface CareerComparisonRow {
  criterion: string;
  estagio: string;
  trainee: string;
  junior: string;
}

export const internshipVsTraineeData: CareerComparisonRow[] = content.internshipVsTraineeData as CareerComparisonRow[];

export interface CompanyShowcase {
  id: string;
  name: string;
  tag: string;
  description: string;
  programs: string;
  hiringProfile: string;
  officialUrl: string;
}

export const companiesShowcaseData: CompanyShowcase[] = content.companiesShowcaseData as CompanyShowcase[];

export interface AppleDeveloperAcademy {
  institution: string;
  partnership: string;
  duration: string;
  websiteUrl: string;
  instagramUrl: string;
  description: string;
  benefits: string[];
  skills: string[];
}

export const appleDeveloperAcademyData: AppleDeveloperAcademy = content.appleDeveloperAcademyData as AppleDeveloperAcademy;

export interface MarketVsResearchRow {
  criterion: string;
  mercado: string;
  pesquisa: string;
}

export const marketVsResearchData: MarketVsResearchRow[] = content.marketVsResearchData as MarketVsResearchRow[];

export interface HackathonSquadRole {
  role: string;
  description: string;
}

export interface HackathonGuide {
  title: string;
  description: string;
  squadRoles: HackathonSquadRole[];
  featuredHackathon: {
    title: string;
    description: string;
    url: string;
  };
}

export const hackathonGuideData: HackathonGuide = content.hackathonGuideData as HackathonGuide;

export interface SalarySurveyLevel {
  nivel: string;
  salarioMedio: string;
  faixaMercado: string;
  regimeComum: string;
  focoPrincipal: string;
}

export interface CareerRegimeComparison {
  regime: string;
  caracteristicas: string;
  vantagens: string;
}

export interface DegreeRoiComparison {
  aspecto: string;
  graduacaoUnicamp: string;
  cursosRapidosBootcamps: string;
}

export interface SalarySurvey2026 {
  title: string;
  description: string;
  sourceUrl: string;
  niveis: SalarySurveyLevel[];
  regimes: CareerRegimeComparison[];
  roiGraduacao: DegreeRoiComparison[];
}

export const salarySurvey2026Data: SalarySurvey2026 = content.salarySurvey2026Data as SalarySurvey2026;

export interface RemoteWorkRequirement {
  titulo: string;
  detalhe: string;
}

export interface RemoteWorkPlatform {
  nome: string;
  modelo: string;
  url: string;
}

export interface TaxAspect {
  conceito: string;
  explicacao: string;
}

export interface RemoteGlobalWork {
  title: string;
  description: string;
  requisitos: RemoteWorkRequirement[];
  plataformas: RemoteWorkPlatform[];
  tributacao: TaxAspect[];
}

export const remoteGlobalWorkData: RemoteGlobalWork = content.remoteGlobalWorkData as RemoteGlobalWork;

export interface BsiVsTadsComparison {
  eixo: string;
  bsi: string;
  tads: string;
  recomendacaoCoordenador: string;
}

export interface BsiVsTadsCoordinator {
  title: string;
  description: string;
  coordenadorNome: string;
  comparativos: BsiVsTadsComparison[];
}

export const bsiVsTadsCoordinatorData: BsiVsTadsCoordinator = content.bsiVsTadsCoordinatorData as BsiVsTadsCoordinator;

export interface PostPandemicShift {
  periodo: string;
  contexto: string;
  perfilBuscado: string;
}

export interface AiMythReality {
  mito: string;
  realidade: string;
  impactoNaFT: string;
}

export interface ProductEngineerProfile {
  conceito: string;
  atributos: string[];
}

export interface PostPandemicAndAiMarket {
  title: string;
  description: string;
  pandemiaVsHoje: PostPandemicShift[];
  mitosIA: AiMythReality[];
  desenvolvedorDeProduto: ProductEngineerProfile;
}

export const postPandemicAndAiMarketData: PostPandemicAndAiMarket = content.postPandemicAndAiMarketData as PostPandemicAndAiMarket;

export interface CareerYRole {
  cargo: string;
  foco: string;
  desafios: string;
}

export interface CareerYMatrix {
  title: string;
  description: string;
  trilhaEspecialista: CareerYRole[];
  trilhaGestao: CareerYRole[];
  perguntasAutoavaliacao: string[];
}

export const careerYMatrixData: CareerYMatrix = content.careerYMatrixData as CareerYMatrix;

export interface CareerVideoResource {
  id: string;
  title: string;
  channel: string;
  topic: string;
  url: string;
}

export interface CareerSurveyResource {
  id: string;
  title: string;
  source: string;
  url: string;
}

export const careerSurveyData: CareerSurveyResource = content.careerSurveyData as CareerSurveyResource;

export const careerVideosData: CareerVideoResource[] = content.careerVideosData as CareerVideoResource[];

export interface ProjectRequirement {
  title: string;
  description: string;
  tools: string[];
  level: 'Iniciante' | 'Intermediario' | 'Avancado';
}

export interface CareerProjectCategory {
  category: string;
  iconType: string;
  description: string;
  projects: ProjectRequirement[];
}

export const careerProjectsData: CareerProjectCategory[] = content.careerProjectsData as CareerProjectCategory[];

export interface SelectionStage {
  id: string;
  order: number;
  title: string;
  summary: string;
  detail: string;
  category: string;
}

export const selectionJourneyData: SelectionStage[] = content.selectionJourneyData as SelectionStage[];

export interface VeteranProfile {
  id: string;
  companyId: string;
  displayName: string;
  course: string;
  role: string;
  linkedinUrl: string;
}

export const veteransNetworkData: VeteranProfile[] = content.veteransNetworkData as VeteranProfile[];
