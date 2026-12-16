'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BsiTadsModule } from '@/components/BsiTadsModule/BsiTadsModule';
import { CardGrid } from '@/components/CardGrid/CardGrid';
import { InfoCard } from '@/components/InfoCard/InfoCard';
import { CurriculumGrids } from '@/components/CurriculumGrids/CurriculumGrids';
import { ChecklistFormatura } from '@/components/ChecklistFormatura/ChecklistFormatura';
import { AcademicCalendar } from '@/components/AcademicCalendar/AcademicCalendar';
import { JourneyFilter, JourneyStage } from '@/components/JourneyFilter/JourneyFilter';
import {
  BookOpen,
  TrendingUp,
  ExternalLink,
  ShieldAlert,
  GraduationCap,
  FlaskConical,
  Calendar,
  Mail,
  Copy,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  Award,
  Moon,
  Calculator,
  Globe,
  Users,
  ClipboardCheck,
  GitMerge,
  Layers,
  AlertTriangle,
  Youtube,
  Lightbulb,
  Languages,
} from 'lucide-react';
import { useClipboardCopy } from '@/hooks/useClipboardCopy';
import { useTopicTracker } from '@/hooks/useTopicTracker';
import { useJourneyStage } from '@/hooks/useJourneyStage';
import { useSectionCoordinator } from '@/sectionCoordinator/useSectionCoordinator';
import { JourneyStageHeader } from '@/components/JourneyStageHeader/JourneyStageHeader';
import { SecondarySectionsToggle } from '@/components/SecondarySectionsToggle/SecondarySectionsToggle';
import { DocSidebar } from '@/components/DocSidebar/DocSidebar';
import { MobileTopicPills } from '@/components/MobileTopicPills/MobileTopicPills';
import { getPageTopics } from '@/data/contentCatalog';
import {
  padComparisonData,
  ftInternshipProceduresData,
  ftTccProceduresData,
  pifGuidelinesData,
  ftGraduationCeremonyData,
  postgraduateProgramsData,
  scholarshipTypesData
} from '@/data/academic';
import { ShareWhatsAppButton } from '@/components/ShareWhatsAppButton/ShareWhatsAppButton';
import styles from './academico.module.scss';

const emailTemplateText = `Prezado Professor [Nome do Docente],

Meu nome é [Seu Nome Completo], sou estudante do [Xº] semestre do curso de [Sistemas de Informação ou Análise e Desenvolvimento de Sistemas] na Faculdade de Tecnologia da Unicamp, RA [Seu RA].

Acompanho suas publicações acadêmicas e possuo grande interesse de pesquisa nas áreas de [citar a linha de pesquisa ou laboratório do professor, por exemplo: Inteligência Artificial, Sistemas Distribuídos, Otimização ou Engenharia de Software].

Gostaria de verificar a oportunidade de desenvolver um projeto de Iniciação Científica sob sua orientação, seja vinculado a editais institucionais como o PIBIC ou como pesquisador voluntário em seu grupo de estudos. Possuo disponibilidade de [15 a 20] horas semanais para dedicação às atividades.

Anexo a este e-mail meu histórico escolar atualizado emitido pelo e-DAC e meu currículo para apreciação. Caso seja oportuno, coloco-me à disposição para uma conversa presencial na FT ou por videochamada.

Agradeço pela atenção e pelo tempo dispensado.

Atenciosamente,
[Seu Nome Completo]
RA: [Seu RA]
E-mail: [seu.email]@dac.unicamp.br`;

const padEmailTemplateText = `Prezado Professor ou Professora [Nome do Docente],

Meu nome é [Seu Nome Completo], sou estudante do curso de [Sistemas de Informação ou Análise e Desenvolvimento de Sistemas] na Faculdade de Tecnologia da Unicamp, RA [Seu RA].

Concluí a disciplina [Código e Nome da Disciplina] no semestre [Xº semestre de 20XX] com bom aproveitamento e grande identificação com a ementa lecionada.

Escrevo para manifestar meu interesse em atuar como monitor do Programa de Apoio Didático, PAD, na sua turma no próximo período letivo. Tenho interesse tanto na modalidade com bolsa quanto na modalidade voluntária sem bolsa, com disponibilidade para realizar plantões de dúvidas presenciais ou remotos e apoiar a resolução de exercícios dos estudantes.

Anexo meu histórico escolar atualizado emitido pelo e-DAC para verificação do rendimento acadêmico na matéria.

Agradeço desde já pela atenção e coloco-me à disposição para conversar a respeito.

Atenciosamente,
[Seu Nome Completo]
RA: [Seu RA]
E-mail: [seu.email]@dac.unicamp.br`;

const academicTopics = getPageTopics('academico');

const sectionStageMap: Record<string, { stage: JourneyStage; label: string }> = {
  'bsi-vs-tads': { stage: 'calouro', label: 'Foco: Calouro, 1º e 2º Semestres' },
  'coeficientes-dac': { stage: 'meio', label: 'Foco: Meio de Curso, 3º ao 6º Semestre' },
  'calendario-academico': { stage: 'calouro', label: 'Foco: Transversal, Todos os Semestres' },
  'calculo-geometria': { stage: 'calouro', label: 'Foco: Calouro, 1º e 2º Semestres' },
  'checklist-formatura': { stage: 'formando', label: 'Foco: Formando, 7º e 8º Semestres' },
  'tcc-pos-graduacao-pif': { stage: 'formando', label: 'Foco: Formando, 7º e 8º Semestres' },
  'monitoria-pad': { stage: 'calouro', label: 'Foco: Calouro, 1º e 2º Semestres' },
  'bolsas-permanencia-deape': { stage: 'calouro', label: 'Foco: Calouro, 1º e 2º Semestres' },
  'horas-extensao': { stage: 'meio', label: 'Foco: Meio de Curso, 3º ao 6º Semestre' },
  'estrategia-carreira': { stage: 'formando', label: 'Foco: Formando, 7º e 8º Semestres' },
  'noturno-bsi': { stage: 'meio', label: 'Foco: Meio de Curso, 3º ao 6º Semestre' },
  'iniciacao-cientifica': { stage: 'meio', label: 'Foco: Meio de Curso, 3º ao 6º Semestre' },
  'intercambio-deri': { stage: 'meio', label: 'Foco: Meio de Curso, 3º ao 6º Semestre' },
};

const allAcademicSectionIds = [
  'bsi-vs-tads',
  'coeficientes-dac',
  'calendario-academico',
  'calculo-geometria',
  'checklist-formatura',
  'tcc-pos-graduacao-pif',
  'monitoria-pad',
  'bolsas-permanencia-deape',
  'horas-extensao',
  'estrategia-carreira',
  'noturno-bsi',
  'iniciacao-cientifica',
  'intercambio-deri',
];

export default function AcademicoPage() {
  const { stage: journeyStage, selectStage: setJourneyStage } = useJourneyStage('all');
  const {
    hasSecondarySections,
    getSectionProps,
    priorityHeaderProps,
    secondaryToggleProps,
  } = useSectionCoordinator({
    journeyStage,
    sections: allAcademicSectionIds.map((id) => ({
      id,
      stage: sectionStageMap[id].stage,
    })),
  });

  const displayedTopics = journeyStage === 'all'
    ? academicTopics
    : [
        ...academicTopics.filter((t) => sectionStageMap[t.id]?.stage === journeyStage),
        ...academicTopics.filter((t) => sectionStageMap[t.id]?.stage !== journeyStage),
      ];

  const { copied: icCopied, copy: copyIcEmail } = useClipboardCopy();
  const { copied: padCopied, copy: copyPadEmail } = useClipboardCopy();

  const { ref: padSectionRef, recordInteraction: recordPadInteraction } = useTopicTracker({
    topicId: 'monitoria-pad',
    topicTitle: 'Monitoria PAD',
  });

  const { ref: icSectionRef, recordInteraction: recordIcInteraction } = useTopicTracker({
    topicId: 'iniciacao-cientifica',
    topicTitle: 'Iniciação Científica e Pesquisa',
  });

  const { ref: prog1SectionRef } = useTopicTracker({
    topicId: 'alerta-prog1-tranca-tudo',
    topicTitle: 'Alerta Programação 1 Tranca a Grade',
  });

  const handleCopyEmail = () => {
    recordIcInteraction('copy_ic_email');
    copyIcEmail(emailTemplateText);
  };

  const handleCopyPadEmail = () => {
    recordPadInteraction('copy_pad_email');
    copyPadEmail(padEmailTemplateText);
  };

  const renderStageBadge = (sectionId: string) => {
    const meta = sectionStageMap[sectionId];
    if (!meta) return null;
    const isSelected = journeyStage !== 'all' && meta.stage === journeyStage;
    return (
      <div className={styles.stageFocusBadge}>
        {isSelected ? `Etapa em Destaque: ${meta.label}` : meta.label}
      </div>
    );
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <section className={styles.pageHeader}>
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className={styles.headerBadge}>
            <BookOpen size={16} />
            <span>Guia Acadêmico e Regras Curriculares</span>
          </div>

          <h1 className={styles.pageTitle}>
            Estrutura Acadêmica, Coeficientes e Estratégia de Formatura na FT
          </h1>

          <p className={styles.pageDescription}>
            Compreenda os coeficientes CR e CP, as diferenças entre os cursos de computação, os prazos regulamentares da DAC e como planejar sua grade para conciliar estudos e estágio com segurança.
          </p>

        </motion.div>
      </section>

      {/* Conteúdo com Barra Lateral Esquerda */}
      <div className={styles.contentWithSidebar}>
        <aside className={styles.sidebarAside}>
          <DocSidebar topics={displayedTopics} />
        </aside>

        <div className={styles.mainContentArea}>
          {/* Navegação Rápida por Pílulas no Topo para Mobile */}
          <MobileTopicPills topics={displayedTopics} />

          {/* Seletor Interativo de Momento da Graduação */}
          <JourneyFilter
            currentStage={journeyStage}
            onSelectStage={setJourneyStage}
            pageContext="academico"
          />

          {journeyStage !== 'all' && (
            <div id="trilha-prioritaria" style={priorityHeaderProps.style}>
              <JourneyStageHeader
                stage={journeyStage}
                pageContext="academico"
                onReset={() => setJourneyStage('all')}
              />
            </div>
          )}

          {/* BSI vs TADS */}
          <section
            id="bsi-vs-tads"
            style={getSectionProps('bsi-vs-tads').style}
            className={`${styles.sectionBlock} ${journeyStage !== 'all' && sectionStageMap['bsi-vs-tads']?.stage === journeyStage ? styles.highlightStage : ''}`}
          >
            {renderStageBadge('bsi-vs-tads')}
            <BsiTadsModule variant="academico" />
            <div id="grade-curricular" style={{ marginTop: '2.5rem' }}>
              <CurriculumGrids />
            </div>
          </section>

      {/* Regras da DAC e Coeficientes */}
      <section
        id="coeficientes-dac"
        style={getSectionProps('coeficientes-dac').style}
        className={`${styles.sectionBlock} ${journeyStage !== 'all' && sectionStageMap['coeficientes-dac']?.stage === journeyStage ? styles.highlightStage : ''}`}
      >
        {renderStageBadge('coeficientes-dac')}
        <div className={styles.blockCard}>
          <div className={styles.cardHeader}>
            <TrendingUp size={22} className={styles.headerIcon} />
            <div>
              <h2 className={styles.cardTitle}>Coeficientes Acadêmicos e Vetores da DAC</h2>
              <p className={styles.cardSubtitle}>
                Entenda as métricas que definem sua prioridade de matrícula e o aproveitamento de créditos
              </p>
            </div>
          </div>

          <div id="coeficientes-metricas" className={styles.rulesGrid}>
            <div className={styles.ruleCard}>
              <h3 className={styles.ruleTitle}>CR, Coeficiente de Rendimento</h3>
              <p className={styles.ruleText}>
                Média ponderada das notas pelos créditos cursados. É o critério principal para disputar vagas de turmas no e-DAC, bolsas de pesquisa e editais de intercâmbio.
              </p>
            </div>

            <div className={styles.ruleCard}>
              <h3 className={styles.ruleTitle}>CP, Coeficiente de Progressão</h3>
              <p className={styles.ruleText}>
                Percentual de créditos concluídos em relação ao total exigido para formar. Utilizado na triagem de vagas de estágio corporativo e transferências internas.
              </p>
            </div>

            <div className={styles.ruleCard}>
              <h3 className={styles.ruleTitle}>Vetores de Carga Horária</h3>
              <p className={styles.ruleText}>
                Indica a distribuição semanal em Teoria, Prática, Laboratório e Orientação. Um vetor dois zero zero dois representa duas horas de teoria e duas de prática ou orientação.
              </p>
            </div>

            <div className={styles.ruleCard}>
              <h3 className={styles.ruleTitle}>Créditos e Carga Semestral</h3>
              <p className={styles.ruleText}>
                Cada crédito equivale a quinze horas de atividades semestrais. Uma disciplina de quatro créditos exige sessenta horas no semestre, ou quatro horas semanais.
              </p>
            </div>

            <div className={styles.ruleCard}>
              <h3 className={styles.ruleTitle}>Matrícula e Caderno de Horários</h3>
              <p className={styles.ruleText}>
                A consulta de turmas ofertadas, horários e vagas do seu curso é feita diretamente pelo portal do Caderno de Horários da DAC nos períodos de matrícula.
              </p>
            </div>
          </div>

          <div id="coeficientes-eletivas" className={styles.eletivasArea}>
            <h3 className={styles.eletivasTitle}>Estrutura de Eletivas e Disciplinas Extracurriculares</h3>
            <p className={styles.eletivasDesc}>
              Para integralizar sua graduação, o cumprimento de créditos eletivos divide-se em blocos com finalidades pedagógicas distintas:
            </p>
            <CardGrid>
              <InfoCard
                title="Eletivas de Bloco Específico"
                headingLevel="h4"
                body="Disciplinas vinculadas a eixos formativos obrigatórios definidos pelo curso."
                detail="Abrangem o bloco de Trabalho de Conclusão de Curso como SI912 e SI913, e o bloco de Estágio Supervisionado como SI916 em BSI ou SI917 em TADS."
                detailLabel="Ver detalhes do bloco específico"
              />
              <InfoCard
                title="Eletivas Livres em Qualquer Unidade da Unicamp"
                headingLevel="h4"
                body="Matérias regulares cursadas em faculdades e institutos da Unicamp, como na FCA em Limeira, nos institutos de Barão Geraldo ou no Centro de Ensino de Línguas CEL."
                detail="Devem obrigatoriamente possuir aulas teóricas ou práticas, controle de frequência e provas formais, não sendo permitido validar estágio corporativo nem atividades complementares nessa cota."
                detailLabel="Ver regras das eletivas livres"
              />
              <InfoCard
                title="Disciplinas Extracurriculares Marcadas com X"
                headingLevel="h4"
                body="Disciplinas cursadas após o preenchimento total das cotas de eletivas exigidas pelo catálogo."
                detail="Elas são identificadas com a letra X na tela de integralização do e-DAC e não alteram a carga da grade regular, podendo ser aproveitadas para cumprimento de Atividades Complementares ou Atividades Complementares de Extensão caso tenham carga horária extensionista associada."
                detailLabel="Ver uso das disciplinas marcadas com X"
              />
            </CardGrid>

            <div className={styles.gradeLinkBox}>
              <div>
                <span className={styles.gradeLinkTitle}>Consulta de turmas no Caderno de Horários da DAC</span>
                <span className={styles.gradeLinkDesc}>No momento de fazer sua matrícula, acesse este portal para pesquisar as disciplinas e conferir qual é a sua turma</span>
              </div>
              <a
                href="https://www.dac.unicamp.br/portal/caderno-de-horarios/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.gradeButton}
                aria-label="Acessar Caderno de Horários da DAC em nova janela"
              >
                <span>Caderno de Horários</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>

            <div className={styles.gradeLinkBox} style={{ marginTop: '1rem' }}>
              <div>
                <span className={styles.gradeLinkTitle}>Acompanhe seu histórico oficial na Grade DAC Online</span>
                <span className={styles.gradeLinkDesc}>Consulte quais créditos já foram validados e o que falta integralizar</span>
              </div>
              <a
                href="https://grade.daconline.unicamp.br/login/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.gradeButton}
                aria-label="Acessar Grade DAC Online em nova janela"
              >
                <span>Acessar Grade DAC</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>

            {/* Bloco Detalhado: Línguas Estrangeiras no CEL Unicamp */}
            <div id="cel-linguas-estrangeiras" className={styles.celLanguageBox}>
              <div className={styles.celHeader}>
                <div className={styles.celIconWrapper}>
                  <Languages size={20} aria-hidden="true" />
                </div>
                <div>
                  <h4 className={styles.celTitle}>Aulas de Línguas Estrangeiras no Centro de Ensino de Línguas CEL</h4>
                  <p className={styles.celSubtitle}>
                    Disciplinas semestrais gratuitas com créditos eletivos no histórico escolar e catálogo oficial
                  </p>
                </div>
              </div>

              <p className={styles.celText}>
                Para fazer aulas de língua estrangeira na Unicamp, você se inscreve nas disciplinas do Centro de Ensino de Línguas CEL. O centro oferece turmas regulares de Alemão, Espanhol, Francês, Hebraico, Inglês, Italiano, Japonês, Russo e Português Língua Adicional para estrangeiros.
              </p>

              <div className={styles.celStepsGrid}>
                <div className={styles.celStepCard}>
                  <span className={styles.celStepNumber}>1</span>
                  <div>
                    <h5 className={styles.celStepTitle}>Matrícula Semestral na DAC</h5>
                    <p className={styles.celStepDesc}>
                      A inscrição ocorre diretamente no sistema de matrícula de graduação da DAC durante as fases de eletivas livres, sem qualquer cobrança de mensalidade.
                    </p>
                  </div>
                </div>

                <div className={styles.celStepCard}>
                  <span className={styles.celStepNumber}>2</span>
                  <div>
                    <h5 className={styles.celStepTitle}>Prova de Nivelamento</h5>
                    <p className={styles.celStepDesc}>
                      Quem já possui conhecimento prévio no idioma pode realizar a prova de nivelamento semestral do CEL para ingressar diretamente em níveis intermediários ou avançados.
                    </p>
                  </div>
                </div>

                <div className={styles.celStepCard}>
                  <span className={styles.celStepNumber}>3</span>
                  <div>
                    <h5 className={styles.celStepTitle}>Aproveitamento Curricular</h5>
                    <p className={styles.celStepDesc}>
                      Ao ser aprovado, os créditos constam no seu histórico escolar oficial da Unicamp e abatem as exigências de eletivas livres do seu catálogo de curso.
                    </p>
                  </div>
                </div>
              </div>

              <div className={styles.celActionsRow}>
                <a
                  href="https://www.cel.unicamp.br/disciplinas/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.celActionBtnPrimary}
                  aria-label="Acessar catálogo de disciplinas e horários do CEL em nova janela"
                >
                  <span>Catálogo de Disciplinas e Horários CEL</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
                <a
                  href="https://www.cel.unicamp.br/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.celActionBtnSecondary}
                  aria-label="Acessar portal institucional do CEL em nova janela"
                >
                  <span>Portal Oficial do CEL</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calendario Academico e Marcos Oficiais da DAC */}
      <section
        id="calendario-academico"
        style={getSectionProps('calendario-academico').style}
        className={`${styles.sectionBlock} ${journeyStage !== 'all' && sectionStageMap['calendario-academico']?.stage === journeyStage ? styles.highlightStage : ''}`}
      >
        {renderStageBadge('calendario-academico')}
        <div className={styles.blockCard}>
          <div className={styles.cardHeader}>
            <Calendar size={22} className={styles.headerIcon} />
            <div>
              <h2 className={styles.cardTitle}>Calendario Academico e Marcos Criticos do Semestre</h2>
              <p className={styles.cardSubtitle}>
                Ciclo semestral de matricula, desistencia, trancamento e exames finais conectado diretamente as fontes canonicas da DAC
              </p>
            </div>
          </div>

          <p className={styles.ruleText}>
            A integralizacao curricular na Unicamp exige o acompanhamento constante dos prazos regimentais estabelecidos pela Diretoria Academica. A perda de datas de matricula, alteracao de turmas ou solicitacao de colacao acarreta prejuizos graves a trajetoria do estudante. Consulte o painel abaixo para compreender o ciclo das rotinas academicas e acessar as resolucoes oficiais vigentes.
          </p>

          <AcademicCalendar />
        </div>
      </section>

      {/* Sobrevivência em Cálculo I e Geometria Analítica */}
      <section
        id="calculo-geometria"
        style={getSectionProps('calculo-geometria').style}
        className={`${styles.sectionBlock} ${journeyStage !== 'all' && sectionStageMap['calculo-geometria']?.stage === journeyStage ? styles.highlightStage : ''}`}
      >
        {renderStageBadge('calculo-geometria')}
        <div className={styles.blockCard}>
          <div className={styles.cardHeader}>
            <Calculator size={22} className={styles.headerIcon} />
            <div>
              <h2 className={styles.cardTitle}>Sobrevivência em Cálculo I e o Efeito Cascata de Programação 1</h2>
              <p className={styles.cardSubtitle}>
                Método prático para superar as maiores taxas de reprovação e evitar o travamento da grade curricular
              </p>
            </div>
          </div>

          {/* Alerta de Programação 1 */}
          <div id="alerta-prog1-tranca-tudo" ref={prog1SectionRef as React.RefObject<HTMLDivElement>} className={styles.prog1AlertCard}>
            <div className={styles.prog1AlertHeader}>
              <AlertTriangle size={24} className={styles.prog1AlertIcon} aria-hidden="true" />
              <div>
                <h3 className={styles.prog1AlertTitle}>Atenção Crítica: Reprovar em Programação 1 Tranca Toda a Grade de TI</h3>
                <p className={styles.prog1AlertSubtitle}>
                  O papel de gargalo que Cálculo 1 exerce nas engenharias é exatamente o papel de Programação 1 nos cursos de tecnologia
                </p>
              </div>
            </div>
            <p className={styles.prog1AlertText}>
              Nos cursos da Faculdade de Tecnologia como Sistemas de Informação e TADS, a matéria de Programação 1 é o alicerce de toda a cadeia técnica. Reprovar nesta disciplina gera um bloqueio em cascata imediato: ela impede a matrícula em Programação 2, que por sua vez trava Estruturas de Dados, Programação Orientada a Objetos, Bancos de Dados e matérias avançadas de Engenharia de Software. Essa retenção atrasa semestres inteiros e adia os requisitos mínimos para conseguir estágio. Pratique código diariamente no computador, resolva os exercícios logo após as aulas e busque a monitoria PAD desde a primeira semana do semestre.
            </p>
            <ShareWhatsAppButton
              title="Alerta Crítico: Reprovar em Programação 1 Tranca a Grade de TI na FT"
              sectionId="alerta-prog1-tranca-tudo"
              customMessage="Atenção estudantes da FT Unicamp: confira o alerta sobre como evitar o efeito cascata de Programação 1 e manter a grade em dia:"
            />
          </div>

          <div className={styles.rulesGrid}>
            <div id="calculo-plantoes" className={styles.ruleCard}>
              <h3 className={styles.ruleTitle}>1. Plantões Semanais de PAD e PED na FT</h3>
              <p className={styles.ruleText}>
                A faculdade disponibiliza monitores do Programa de Apoio Didático e pós-graduandos do PED. Comparecer semanalmente aos plantões tira dúvidas acumuladas e treina a resolução detalhada de exercícios antes das semanas de prova.
              </p>
            </div>

            <div className={styles.ruleCard}>
              <h3 className={styles.ruleTitle}>2. O Banco de Provas Antigas do CDI</h3>
              <p className={styles.ruleText}>
                O estilo de cobrança dos professores da FT costuma seguir padrões consolidados ao longo dos anos. Obtenha as provas dos últimos semestres com o Centro Acadêmico CDI para simular o tempo de resolução e o formato exato das questões.
              </p>
            </div>

            <div id="calculo-metodologia" className={styles.ruleCard}>
              <h3 className={styles.ruleTitle}>3. A Regra das Quarenta e Oito Horas</h3>
              <p className={styles.ruleText}>
                Cálculo diferencial e álgebra linear exigem memória muscular. Resolva a lista de exercícios indicada pelo professor em até quarenta e oito horas após a aula teórica, evitando o acúmulo de conteúdo na véspera da avaliação.
              </p>
            </div>

            <div className={styles.ruleCard}>
              <h3 className={styles.ruleTitle}>4. Mapeamento de Padrões: Começo, Meio e Fim</h3>
              <p className={styles.ruleText}>
                Cálculo avalia o reconhecimento de padrões estruturados. Crie resumos agrupando os exercícios por tipo e resolva sempre em três fases claras: Começo identificando a família da função e simplificando algebricamente, Meio aplicando o teorema ou regra passo a passo com rigor na notação, e Fim reduzindo ao formato mais limpo e checando a coerência da resposta obtida.
              </p>
            </div>
          </div>

          <h3 id="calculo-canais" className={styles.categoryTitle} style={{ marginTop: '2rem', marginBottom: '1rem' }}>
            <Youtube size={18} />
            Canais Recomendados do Professor Ferretto e Apoio Didático
          </h3>

          <div className={styles.studyChannelsGrid}>
            <a
              href="https://www.youtube.com/watch?v=DkCHV5Kbx4o&list=PLTPg64KdGgYhACfQUtMf3CuhWOfLoTf_a"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.studyChannelCard}
            >
              <div className={styles.channelHeader}>
                <Youtube size={20} className={styles.youtubeRedIcon} />
                <span className={styles.channelBadge}>Cálculo 1</span>
              </div>
              <h4 className={styles.channelTitle}>Professor Ferretto: Curso Completo de Cálculo 1</h4>
              <p className={styles.channelDesc}>
                Playlist passo a passo com aulas graduais cobrindo limites, derivadas, regras da cadeia e técnicas de integração para superar o primeiro ano na FT.
              </p>
              <span className={styles.channelLinkText}>
                <span>Acessar Playlist Oficial</span>
                <ExternalLink size={12} />
              </span>
            </a>

            <a
              href="https://www.youtube.com/playlist?list=PLTPg64KdGgYhYpS5nXdFgdqEZMAC5lARB"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.studyChannelCard}
            >
              <div className={styles.channelHeader}>
                <Youtube size={20} className={styles.youtubeRedIcon} />
                <span className={`${styles.channelBadge} ${styles.green}`}>Nivelamento</span>
              </div>
              <h4 className={styles.channelTitle}>Professor Ferretto: Matemática Básica Essencial</h4>
              <p className={styles.channelDesc}>
                Mais de setenta por cento dos erros em Cálculo decorrem de lacunas em fatoração, produtos notáveis e frações. Esta playlist constrói a base necessária.
              </p>
              <span className={styles.channelLinkText}>
                <span>Acessar Nivelamento</span>
                <ExternalLink size={12} />
              </span>
            </a>

            <div className={styles.studyChannelCard}>
              <div className={styles.channelHeader}>
                <Lightbulb size={20} className={styles.toolIcon} />
                <span className={`${styles.channelBadge} ${styles.purple}`}>Revisão com IA</span>
              </div>
              <h4 className={styles.channelTitle}>Simulados Ativos no Google NotebookLM</h4>
              <p className={styles.channelDesc}>
                Submeta o texto das suas anotações de aula e listas de exercícios ao NotebookLM para gerar questionários interativos e testar seu domínio antes das provas.
              </p>
              <span className={styles.channelNoteText}>
                Ferramenta gratuita para autoavaliação
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Checklist de Formatura */}
      <section
        id="checklist-formatura"
        style={getSectionProps('checklist-formatura').style}
        className={`${styles.sectionBlock} ${journeyStage !== 'all' && sectionStageMap['checklist-formatura']?.stage === journeyStage ? styles.highlightStage : ''}`}
      >
        {renderStageBadge('checklist-formatura')}
        <ChecklistFormatura />

        {/* Cerimônia de Formatura e Colação de Grau na FT */}
        <div id="cerimonia-formatura-colacao" className={styles.blockCard} style={{ marginTop: '2rem' }}>
          <div className={styles.cardHeader}>
            <GraduationCap size={22} className={styles.headerIcon} />
            <div>
              <h2 className={styles.cardTitle}>Cerimônia de Formatura e Colação de Grau na FT Unicamp</h2>
              <p className={styles.cardSubtitle}>
                Rito oficial solene, colação extraordinária em gabinete, emissão do diploma digital e distinção com a comissão festiva
              </p>
            </div>
          </div>

          <p className={styles.ruleText}>
            A colação de grau é o ato acadêmico obrigatório pelo qual a universidade outorga formalmente o título universitário ao estudante que concluiu com aprovação todos os requisitos de integralização do currículo. A solenidade oficial é gratuita e pública, organizada pela Diretoria da FT e pela Secretaria de Graduação em Limeira.
          </p>

          <div className={styles.internshipStepsGrid}>
            {ftGraduationCeremonyData.map((step) => (
              <div key={step.stepNumber} className={styles.internshipStepCard}>
                <span className={styles.stepNumberBadge}>Etapa {step.stepNumber}</span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.description}</p>
                <p className={styles.stepDetail}>{step.detail}</p>
              </div>
            ))}
          </div>

          <div className={styles.gradeLinkBox} style={{ marginTop: '1.25rem' }}>
            <div>
              <span className={styles.gradeLinkTitle}>Portal de Colação e Diplomas da DAC Unicamp</span>
              <span className={styles.gradeLinkDesc}>
                Consulte calendários oficiais de colação de grau, validação de diplomas digitais e orientações da Secretaria Geral
              </span>
            </div>
            <a
              href="https://www.dac.unicamp.br"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.gradeButton}
              aria-label="Acessar portal oficial de colação de grau da DAC em nova janela"
            >
              <span>Portal de Colação da DAC</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>

          <ShareWhatsAppButton
            title="Como Funciona a Formatura e Colação de Grau na FT Unicamp"
            sectionId="cerimonia-formatura-colacao"
            customMessage="Confira como funciona a formatura oficial na FT Unicamp, rito gratuito, gabinete e diploma digital:"
          />
        </div>
      </section>

      {/* TCC e Pós-Graduação PIF */}
      <section
        id="tcc-pos-graduacao-pif"
        style={getSectionProps('tcc-pos-graduacao-pif').style}
        className={`${styles.sectionBlock} ${journeyStage !== 'all' && sectionStageMap['tcc-pos-graduacao-pif']?.stage === journeyStage ? styles.highlightStage : ''}`}
      >
        {renderStageBadge('tcc-pos-graduacao-pif')}
        <div className={styles.blockCard}>
          <div className={styles.cardHeader}>
            <GraduationCap size={22} className={styles.headerIcon} />
            <div>
              <h2 className={styles.cardTitle}>TCC na FT Unicamp e Aceleração de Pós-Graduação com o PIF</h2>
              <p className={styles.cardSubtitle}>
                Regulamentos de Trabalho de Conclusão de Curso para BSI e TADS, trâmites no SIGA, substituição por artigo científico e ingresso antecipado no mestrado
              </p>
            </div>
          </div>

          <p className={styles.ruleText}>
            O Trabalho de Conclusão de Curso é o ápice da formação acadêmica e técnica. No Bacharelado em Sistemas de Informação, a entrega e defesa pública de monografia ou artigo científico são obrigatórias, estruturadas em duas disciplinas semestrais. No curso de Análise e Desenvolvimento de Sistemas, o concluinte pode optar entre o projeto de conclusão ou o estágio supervisionado em empresa de tecnologia.
          </p>

          {/* Subtópico 1: Procedimentos de TCC na FT */}
          <div id="tcc-procedimentos" style={{ marginTop: '2rem' }}>
            <h3 className={styles.categoryTitle}>
              <ClipboardCheck size={18} />
              Procedimentos Oficiais de TCC no SIGA DAC
            </h3>
            <p className={styles.ruleText} style={{ marginBottom: '1.25rem' }}>
              Desde o cadastro da proposta até o depósito da versão final com a ficha catalográfica da Biblioteca da FT, todo o fluxo é documentado no sistema SIGA:
            </p>

            <div className={styles.internshipStepsGrid}>
              {ftTccProceduresData.map((step) => (
                <div key={step.stepNumber} className={styles.internshipStepCard}>
                  <span className={styles.stepNumberBadge}>Etapa {step.stepNumber}</span>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDesc}>{step.description}</p>
                  <p className={styles.stepDetail}>{step.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Subtópico 2: Substituição da Monografia por Artigo Científico */}
          <div id="tcc-substituicao-artigo" style={{ marginTop: '2.5rem' }}>
            <h3 className={styles.categoryTitle}>
              <FileText size={18} />
              Substituição da Monografia por Artigo Científico
            </h3>

            <div className={styles.rulesGrid}>
              <div className={`${styles.ruleCard} ${styles.ruleCardBlue}`}>
                <div className={styles.ruleCardHeader}>
                  <div className={styles.ruleIconWrapper}>
                    <Award size={18} aria-hidden="true" />
                  </div>
                  <h3 className={styles.ruleTitle}>Instrução Normativa de Publicação</h3>
                </div>
                <p className={styles.ruleText}>
                  A Faculdade de Tecnologia autoriza formalmente que a monografia tradicional de TCC seja substituída por um artigo científico original, desde que aceito para publicação ou submetido a periódico indexado ou congresso qualificado da área de computação.
                </p>
              </div>

              <div className={`${styles.ruleCard} ${styles.ruleCardGreen}`}>
                <div className={styles.ruleCardHeader}>
                  <div className={styles.ruleIconWrapper}>
                    <FlaskConical size={18} aria-hidden="true" />
                  </div>
                  <h3 className={styles.ruleTitle}>Sinergia com Iniciação Científica</h3>
                </div>
                <p className={styles.ruleText}>
                  Estudantes que desenvolveram pesquisa com bolsa PIBIC ou FAPESP ao longo da graduação podem aproveitar os resultados experimentais obtidos para submeter o artigo científico com o orientador, otimizando o tempo de conclusão do curso.
                </p>
              </div>

              <div className={`${styles.ruleCard} ${styles.ruleCardPurple}`}>
                <div className={styles.ruleCardHeader}>
                  <div className={styles.ruleIconWrapper}>
                    <CheckCircle2 size={18} aria-hidden="true" />
                  </div>
                  <h3 className={styles.ruleTitle}>Requisitos para Homologação</h3>
                </div>
                <p className={styles.ruleText}>
                  O artigo precisa conter o estudante como autor principal ou coautor de destaque e o docente orientador da FT. O comprovante formal de aceite ou submissão do evento ou revista deve ser anexado ao processo eletrônico no SIGA para validação pela banca.
                </p>
              </div>
            </div>
          </div>

          {/* Subtópico 3: PIF Programa Integrado de Formação */}
          <div id="pif-pos-graduacao" style={{ marginTop: '2.5rem' }}>
            <h3 className={styles.categoryTitle}>
              <GraduationCap size={18} />
              Programa Integrado de Formação PIF: Adiantando o Mestrado na Graduação
            </h3>
            <p className={styles.ruleText} style={{ marginBottom: '1.25rem' }}>
              Regulado pela Deliberação CEPE-A-22 de 2001, o PIF é uma oportunidade estratégica para estudantes que almejam carreira em pesquisa acadêmica ou pós-graduação estrita na Unicamp:
            </p>

            <div className={styles.internshipStepsGrid}>
              {pifGuidelinesData.map((step) => (
                <div key={step.stepNumber} className={styles.internshipStepCard}>
                  <span className={styles.stepNumberBadge}>Fase {step.stepNumber}</span>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDesc}>{step.description}</p>
                  <p className={styles.stepDetail}>{step.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Subtópico 4: Pós-Graduação Acadêmica na FT e no IC */}
          <div id="pos-graduacao-ft-ic" style={{ marginTop: '2.5rem' }}>
            <h3 className={styles.categoryTitle}>
              <GraduationCap size={18} />
              Estrutura de Mestrado e Doutorado na FT e no IC
            </h3>
            <p className={styles.ruleText} style={{ marginBottom: '1.25rem' }}>
              A Unicamp oferece programas de pós-graduação estrita com excelência internacional para quem deseja seguir carreira em pesquisa científica ou aprofundamento tecnológico avançado:
            </p>

            <div className={styles.rulesGrid}>
              {postgraduateProgramsData.map((prog) => (
                <div key={prog.id} className={`${styles.ruleCard} ${styles.ruleCardBlue}`}>
                  <div className={styles.ruleCardHeader}>
                    <div className={styles.ruleIconWrapper}>
                      <Award size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className={styles.ruleTitle}>{prog.name}</h4>
                      <span className={styles.ruleTag} style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                        {prog.degree} • {prog.unit}
                      </span>
                    </div>
                  </div>
                  <p className={styles.ruleText} style={{ marginTop: '0.75rem' }}>
                    {prog.description}
                  </p>
                  <div style={{ marginTop: '1rem' }}>
                    <strong style={{ fontSize: '0.8125rem', color: 'var(--color-text)' }}>Linhas de Investigação:</strong>
                    <ul style={{ margin: '0.5rem 0 0 1.25rem', fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>
                      {prog.researchLines.map((line, idx) => (
                        <li key={idx}>{line}</li>
                      ))}
                    </ul>
                  </div>
                  <p className={styles.ruleText} style={{ marginTop: '0.75rem', fontSize: '0.8125rem', fontStyle: 'italic' }}>
                    Ingresso: {prog.selectionProcess}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Subtópico 5: Bolsas de Pesquisa CAPES, CNPq e FAPESP */}
          <div id="bolsas-posgraduacao" style={{ marginTop: '2.5rem' }}>
            <h3 className={styles.categoryTitle}>
              <FlaskConical size={18} />
              Bolsas de Pós-Graduação CAPES, CNPq e FAPESP
            </h3>
            <p className={styles.ruleText} style={{ marginBottom: '1.25rem' }}>
              Para dedicação integral às pesquisas de mestrado e doutorado, agências de fomento estaduais e federais disponibilizam auxílios financeiros mensais com critérios de mérito acadêmico:
            </p>

            <div className={styles.rulesGrid}>
              {scholarshipTypesData.map((s, idx) => (
                <div key={idx} className={`${styles.ruleCard} ${idx === 0 ? styles.ruleCardGreen : styles.ruleCardPurple}`}>
                  <div className={styles.ruleCardHeader}>
                    <div className={styles.ruleIconWrapper}>
                      <CheckCircle2 size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className={styles.ruleTitle}>Bolsa {s.agency}</h4>
                      <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>{s.fullName}</span>
                    </div>
                  </div>
                  <p className={styles.ruleText} style={{ marginTop: '0.75rem', fontWeight: 600, color: 'var(--color-accent)' }}>
                    {s.monthlyValue}
                  </p>
                  <p className={styles.ruleText} style={{ marginTop: '0.5rem', fontSize: '0.8125rem' }}>
                    Duração Máxima: {s.duration}
                  </p>
                  <p className={styles.ruleText} style={{ marginTop: '0.5rem', fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>
                    Critérios: {s.requirements}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Subtópico 6: Links Oficiais e Tutoriais SIGA */}
          <div id="tcc-links-oficiais" style={{ marginTop: '2.5rem' }}>
            <h3 className={styles.categoryTitle}>
              <ExternalLink size={18} />
              Links Oficiais e Manuais de TCC e PIF
            </h3>

            <div className={styles.refLinksGrid}>
              <a
                href="https://www.ft.unicamp.br/pt-br/graduacao/tccestagio"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.refCard}
              >
                <div className={styles.refCardHeader}>
                  <span className={styles.refCardTitle}>Portal de TCC e Estágio da FT</span>
                  <ExternalLink size={16} />
                </div>
                <p className={styles.refCardDesc}>
                  Página oficial da Secretaria de Graduação da FT com regulamentos de TCC, instruções normativas, modelos de documentos e calendários de entrega.
                </p>
                <span className={styles.refCardMeta}>ft.unicamp.br/graduacao/tccestagio</span>
              </a>

              <a
                href="https://www.ft.unicamp.br/pt-br/graduacao/tcc/procedimentos/alunos"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.refCard}
              >
                <div className={styles.refCardHeader}>
                  <span className={styles.refCardTitle}>Procedimentos de TCC no SIGA para Alunos</span>
                  <ExternalLink size={16} />
                </div>
                <p className={styles.refCardDesc}>
                  Manual oficial com tutoriais detalhados para preenchimento de propostas, submissão de arquivos e acompanhamento das decisões da banca avaliadora.
                </p>
                <span className={styles.refCardMeta}>ft.unicamp.br/graduacao/tcc/procedimentos/alunos</span>
              </a>

              <a
                href="https://www.dac.unicamp.br/portal/estudantes/pif"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.refCard}
              >
                <div className={styles.refCardHeader}>
                  <span className={styles.refCardTitle}>Portal do PIF na Diretoria Acadêmica DAC</span>
                  <ExternalLink size={16} />
                </div>
                <p className={styles.refCardDesc}>
                  Instruções regulamentares da DAC sobre o Programa Integrado de Formação, critérios para Estudante Especial e convalidação formal de créditos.
                </p>
                <span className={styles.refCardMeta}>dac.unicamp.br/portal/estudantes/pif</span>
              </a>

              <a
                href="https://www.dac.unicamp.br/portal/estude-na-unicamp/estudante-especial"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.refCard}
              >
                <div className={styles.refCardHeader}>
                  <span className={styles.refCardTitle}>Estudante Especial em Pós-Graduação DAC</span>
                  <ExternalLink size={16} />
                </div>
                <p className={styles.refCardDesc}>
                  Diretrizes oficiais da DAC para inscrição de estudantes em disciplinas isoladas de programas de mestrado e doutorado da universidade.
                </p>
                <span className={styles.refCardMeta}>dac.unicamp.br/portal/estude-na-unicamp/estudante-especial</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Monitoria PAD - Com Bolsa versus Sem Bolsa e Cronograma Oficial */}
      <section
        id="monitoria-pad"
        ref={padSectionRef as React.RefObject<HTMLElement>}
        style={getSectionProps('monitoria-pad').style}
        className={`${styles.sectionBlock} ${journeyStage !== 'all' && sectionStageMap['monitoria-pad']?.stage === journeyStage ? styles.highlightStage : ''}`}
      >
        {renderStageBadge('monitoria-pad')}
        <div className={styles.blockCard}>
          <div className={styles.cardHeader}>
            <Users size={22} className={styles.headerIcon} />
            <div>
              <h2 className={styles.cardTitle}>Como Funciona a Monitoria: Programa de Apoio Didático PAD</h2>
              <p className={styles.cardSubtitle}>
                Requisitos de ingresso, atribuições pedagógicas, cronograma semestral da PRG e comparativo entre vagas remuneradas e voluntárias
              </p>
            </div>
          </div>

          <p className={styles.ruleText} style={{ marginBottom: '1.25rem' }}>
            O Programa de Apoio Didático viabiliza a atuação de graduandos como monitores em matérias exigentes como Cálculo e Programação. A atividade reforça o aprendizado dos colegas e desenvolve a didática e o domínio do próprio monitor.
          </p>

          <div id="pad-requisitos" className={styles.rulesGrid} style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
            <div className={styles.ruleCard}>
              <h3 className={styles.ruleTitle}>Requisitos de Ingresso</h3>
              <p className={styles.ruleText}>
                Estar matriculado regularmente na Unicamp, ter sido aprovado na matéria com bom rendimento e obter o aval do professor responsável pela turma.
              </p>
            </div>

            <div className={styles.ruleCard}>
              <h3 className={styles.ruleTitle}>Atribuições e Limites</h3>
              <p className={styles.ruleText}>
                Conduzir plantões semanais de dúvidas, auxiliar em listas e apoiar aulas práticas. É proibido ministrar aulas teóricas e corrigir ou atribuir notas a provas.
              </p>
            </div>

            <div className={styles.ruleCard}>
              <h3 className={styles.ruleTitle}>Carga Horária Semanal</h3>
              <p className={styles.ruleText}>
                Dedicação de oito a doze horas semanais divididas entre plantões, reuniões com o docente e elaboração de materiais, conciliadas com sua própria grade.
              </p>
            </div>

            <div className={styles.ruleCard}>
              <h3 className={styles.ruleTitle}>Certificação e Benefício</h3>
              <p className={styles.ruleText}>
                Relatório final aprovado concede certificado oficial da PRG e DAC, pontuando como Atividades Complementares no histórico escolar.
              </p>
            </div>
          </div>

          <h3 id="pad-comparativo" className={styles.categoryTitle} style={{ marginTop: '1.5rem', marginBottom: '1rem' }}>
            <Award size={18} />
            Comparativo: Modalidade com Bolsa versus Modalidade Voluntária
          </h3>

          <div className={styles.gdeTableContainer}>
            <table className={styles.gdeTable} aria-label="Comparativo entre monitoria PAD com bolsa e sem bolsa">
              <thead>
                <tr>
                  <th scope="col">Aspecto Avaliado</th>
                  <th scope="col" className={`${styles.tagBlue}`}>PAD com Bolsa</th>
                  <th scope="col" className={`${styles.tagGreen}`}>PAD sem Bolsa, Voluntário</th>
                </tr>
              </thead>
              <tbody>
                {padComparisonData.map((item) => (
                  <tr key={item.criterion}>
                    <th scope="row">{item.criterion}</th>
                    <td>
                      <span className={`${styles.pillTag} ${styles.tagBlue}`}>Remunerado</span>{' '}
                      {item.withScholarship}
                    </td>
                    <td>
                      <span className={`${styles.pillTag} ${styles.tagGreen}`}>Voluntário</span>{' '}
                      {item.withoutScholarship}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Etapas do Ciclo PAD com link para Cronograma PRG */}
          <h3 id="pad-cronograma" className={styles.categoryTitle} style={{ marginTop: '2rem' }}>
            <Calendar size={18} />
            Etapas do Ciclo Semestral e Cronograma da PRG
          </h3>

          <div className={styles.timelineSteps}>
            <div className={styles.stepCard}>
              <div className={styles.stepNumber}>1</div>
              <h4 className={styles.stepTitle}>Manifestação de Interesse e Alinhamento</h4>
              <p className={styles.stepDesc}>
                Procure o professor da disciplina que você concluiu com nota destacada para manifestar interesse em atuar como monitor e confirmar a oferta de vagas com bolsa ou voluntárias no próximo semestre.
              </p>
            </div>

            <div className={styles.stepCard}>
              <div className={styles.stepNumber}>2</div>
              <h4 className={styles.stepTitle}>Registro do Monitor pelo Docente</h4>
              <p className={styles.stepDesc}>
                Após a seleção do estudante pelo professor responsável, o próprio docente registra o aluno em formulário próprio da Faculdade de Tecnologia e no sistema da PRG dentro dos prazos fixados no cronograma.
              </p>
            </div>

            <div className={styles.stepCard}>
              <div className={styles.stepNumber}>3</div>
              <h4 className={styles.stepTitle}>Homologação e Início dos Plantões</h4>
              <p className={styles.stepDesc}>
                Após a seleção pelo docente e a homologação formal pela coordenação de graduação da FT e PRG, o estudante assina o termo de compromisso e inicia os plantões de atendimento aos colegas.
              </p>
            </div>
          </div>

          <div className={styles.gradeLinkBox} style={{ marginTop: '1.25rem' }}>
            <div>
              <span className={styles.gradeLinkTitle}>Cronograma Oficial do Programa PAD na PRG</span>
              <span className={styles.gradeLinkDesc}>
                Consulte as datas vigentes de submissão de projetos, inscrição de alunos monitores e homologação da DAC
              </span>
            </div>
            <a
              href="https://www.prg.unicamp.br/cronograma-pad-2026/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.gradeButton}
              aria-label="Consultar cronograma oficial do PAD na PRG em nova janela"
            >
              <span>Ver Cronograma na PRG</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>

          {/* Modelo de E-mail de Contato para Monitoria */}
          <div id="pad-email" className={styles.emailBox} style={{ marginTop: '2rem' }}>
            <div className={styles.emailHeader}>
              <div className={styles.emailHeaderTitle}>
                <Mail size={18} />
                <span>Modelo de E-mail para Manifestar Interesse ao Docente</span>
              </div>
              <button
                type="button"
                onClick={handleCopyPadEmail}
                className={`${styles.copyEmailBtn} ${padCopied ? styles.copied : ''}`}
                title="Copiar modelo de e-mail de monitoria PAD"
              >
                {padCopied ? <Check size={16} /> : <Copy size={16} />}
                <span>{padCopied ? 'Copiado para a área de transferência' : 'Copiar Modelo'}</span>
              </button>
            </div>
            <pre className={styles.emailPre}>{padEmailTemplateText}</pre>
            <ShareWhatsAppButton
              title="Monitoria PAD na FT Unicamp: Requisitos e Modelo de E-mail"
              sectionId="pad-email"
              customMessage="Veja como funciona a monitoria PAD na FT Unicamp com modelo de e-mail pronto para docentes:"
            />
          </div>

          {/* PMU - Programa de Mentoria da Unicamp da DEAPE */}
          <div id="mentoria-pmu" style={{ marginTop: '2.5rem' }}>
            <div className={styles.cardHeader} style={{ marginBottom: '1rem' }}>
              <Users size={20} className={styles.headerIcon} />
              <div>
                <h3 className={styles.cardTitle} style={{ fontSize: '1.25rem' }}>
                  PMU: Programa de Mentoria da Unicamp e Apoio ao Ingressante
                </h3>
                <p className={styles.cardSubtitle}>
                  Iniciativa da DEAPE que conecta veteranos bolsistas aos calouros para acolhimento e orientação acadêmica
                </p>
              </div>
            </div>

            <p className={styles.ruleText} style={{ marginBottom: '1rem' }}>
              Criado institucionalmente pela Diretoria Executiva de Apoio e Permanência Estudantil, o PMU promove a adaptação e o sucesso dos ingressantes por meio da mentoria entre pares. Veteranos selecionados por edital recebem bolsa mensal para orientar novos alunos sobre sistemas acadêmicos, rotina de estudos e convivência nos campi.
            </p>

            <div className={styles.rulesGrid}>
              <div className={styles.ruleCard}>
                <h4 className={styles.ruleTitle}>Acolhimento para o Calouro</h4>
                <p className={styles.ruleText}>
                  Ingressantes contam com um mentor dedicado do seu próprio curso para esclarecer dúvidas nos primeiros meses, entender como estudar para matérias desafiadoras e navegar pelos recursos da universidade.
                </p>
              </div>

              <div className={styles.ruleCard}>
                <h4 className={styles.ruleTitle}>Bolsa Remunerada para Veteranos</h4>
                <p className={styles.ruleText}>
                  Estudantes a partir do segundo ano podem se candidatar nos editais anuais da DEAPE para a modalidade PMU de graduação, recebendo remuneração mensal para cumprir atividades de tutoria e relatórios.
                </p>
              </div>

              <div className={styles.ruleCard}>
                <h4 className={styles.ruleTitle}>Critérios e Restrições</h4>
                <p className={styles.ruleText}>
                  O programa exige matrícula regular, bom histórico acadêmico e dedicação semanal às atividades formativas. Não é permitido acumular o benefício com outras bolsas regulares de trabalho remunerado.
                </p>
              </div>
            </div>

            <div className={styles.gradeLinkBox} style={{ marginTop: '1.25rem' }}>
              <div>
                <span className={styles.gradeLinkTitle}>Portal Oficial do PMU na DEAPE Wiki</span>
                <span className={styles.gradeLinkDesc}>
                  Consulte as resoluções vigentes, manuais de orientação e editais abertos para seleção de mentores
                </span>
              </div>
              <a
                href="https://deape.unicamp.br/deape-wiki/bolsas-e-programas/pmu-programa-de-mentoria-da-unicamp/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.gradeButton}
                aria-label="Acessar página oficial do PMU na DEAPE Wiki em nova janela"
              >
                <span>Acessar DEAPE Wiki PMU</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Bolsas Sociais e Permanência Estudantil DEAPE */}
      <section
        id="bolsas-permanencia-deape"
        style={getSectionProps('bolsas-permanencia-deape').style}
        className={`${styles.sectionBlock} ${journeyStage !== 'all' && sectionStageMap['bolsas-permanencia-deape']?.stage === journeyStage ? styles.highlightStage : ''}`}
      >
        {renderStageBadge('bolsas-permanencia-deape')}
        <div className={styles.blockCard}>
          <div className={styles.cardHeader}>
            <GraduationCap size={22} className={styles.headerIcon} />
            <div>
              <h2 className={styles.cardTitle}>Bolsas Sociais e Permanência Estudantil da DEAPE</h2>
              <p className={styles.cardSubtitle}>
                Apoio financeiro, moradia e alimentação gratuita para estudantes de graduação com vulnerabilidade socioeconômica
              </p>
            </div>
          </div>

          <p className={styles.ruleText} style={{ marginBottom: '1.25rem' }}>
            A Diretoria Executiva de Apoio e Permanência Estudantil, que sucedeu o antigo SAE, gerencia os programas de assistência estudantil da Unicamp. O objetivo é assegurar condições plenas de permanência, moradia e subsistência para que estudantes de baixa renda concluam seus cursos com excelência.
          </p>

          <div className={styles.rulesGrid}>
            <div className={styles.ruleCard}>
              <h3 className={styles.ruleTitle}>Bolsa Auxílio-Social BAS</h3>
              <p className={styles.ruleText}>
                Principal bolsa de permanência da universidade, concedida mediante avaliação socioeconômica. Prevê auxílio financeiro mensal, isenção total da taxa de alimentação no Restaurante Universitário e auxílio transporte em contrapartida a atividades em projetos acadêmicos ou comunitários.
              </p>
            </div>

            <div className={styles.ruleCard}>
              <h3 className={styles.ruleTitle}>Bolsa de Incentivo Complementar BAS-IC</h3>
              <p className={styles.ruleText}>
                Modalidade voltada a estudantes contemplados com bolsas acadêmicas de pesquisa como PIBIC ou extensão cujo valor seja inferior à BAS. O programa complementa a renda até o valor integral e mantém o direito ao bandejão gratuito.
              </p>
            </div>

            <div className={styles.ruleCard}>
              <h3 className={styles.ruleTitle}>Auxílio-Moradia e Instalação</h3>
              <p className={styles.ruleText}>
                Estudantes cuja família reside fora da região dos campi podem concorrer a vagas no Programa de Moradia Estudantil ou ao auxílio financeiro para moradia, além do auxílio instalação para custear despesas de mudança no primeiro mês.
              </p>
            </div>

            <div className={styles.ruleCard}>
              <h3 className={styles.ruleTitle}>Inscrições e Processo Seletivo SIG-DEAPE</h3>
              <p className={styles.ruleText}>
                O processo seletivo ocorre anualmente de forma online pelo sistema SIG-DEAPE. Calouros contam com edital específico no início do primeiro semestre letivo para envio de documentos comprobatórios de renda familiar.
              </p>
            </div>
          </div>

          <div className={styles.gradeLinkBox} style={{ marginTop: '1.5rem' }}>
            <div>
              <span className={styles.gradeLinkTitle}>Editais de Bolsas e Processos Seletivos DEAPE</span>
              <span className={styles.gradeLinkDesc}>
                Acesse o calendário oficial de inscrições, editais para calouros e veteranos e comunicados do serviço social
              </span>
            </div>
            <a
              href="https://deape.unicamp.br/processos-seletivos/editais-de-bolsas/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.gradeButton}
              aria-label="Consultar editais de bolsas no portal da DEAPE em nova janela"
            >
              <span>Ver Editais de Bolsas</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>

          <div className={styles.gradeLinkBox} style={{ marginTop: '1rem' }}>
            <div>
              <span className={styles.gradeLinkTitle}>Bolsa Auxílio-Social BAS na DEAPE Wiki</span>
              <span className={styles.gradeLinkDesc}>
                Consulte as regras completas, documentação exigida e benefícios associados na página informativa oficial
              </span>
            </div>
            <a
              href="https://deape.unicamp.br/deape-wiki/bolsas-e-programas/bas-bolsa-auxilio-social/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.gradeButton}
              aria-label="Acessar página da BAS na DEAPE Wiki em nova janela"
            >
              <span>Manual da BAS na DEAPE</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Horas Complementares versus Curricularização da Extensão */}
      <section
        id="horas-extensao"
        style={getSectionProps('horas-extensao').style}
        className={`${styles.sectionBlock} ${journeyStage !== 'all' && sectionStageMap['horas-extensao']?.stage === journeyStage ? styles.highlightStage : ''}`}
      >
        {renderStageBadge('horas-extensao')}
        <div className={styles.blockCard}>
          <div className={styles.cardHeader}>
            <GraduationCap size={22} className={styles.headerIcon} />
            <div>
              <h2 className={styles.cardTitle}>Horas Complementares versus Horas de Extensão</h2>
              <p className={styles.cardSubtitle}>
                Diferenças conceituais, formas de comprovação e regulamentos oficiais em PDF dos catálogos de Sistemas de Informação
              </p>
            </div>
          </div>

          <div id="horas-conceitos" className={styles.rulesGrid}>
            <div className={styles.ruleCard}>
              <h3 className={styles.ruleTitle}>O Que São Atividades Complementares</h3>
              <p className={styles.ruleText}>
                São atividades extracurriculares que enriquecem o repertório formativo individual do estudante ao longo do curso. Incluem cursos livres online com certificado, participação como ouvinte em congressos acadêmicos e palestras, atuação em entidades estudantis como a Atria Empresa Júnior, LiUP, Semeia Code e Centro Acadêmico, além de monitorias acadêmicas e iniciação científica.
              </p>
            </div>

            <div className={styles.ruleCard}>
              <h3 className={styles.ruleTitle}>O Que É a Curricularização da Extensão</h3>
              <p className={styles.ruleText}>
                Exigência legal regulamentada pela Unicamp que determina a dedicação de dez por cento da carga horária da graduação a ações com impacto direto na sociedade externa. Ao contrário das complementares, na extensão o estudante deve levar o conhecimento universitário para fora do campus, atuando em projetos comunitários, oficinas escolares ou iniciativas vinculadas à Pró-Reitoria de Extensão e Cultura.
              </p>
            </div>

            <div className={styles.ruleCard}>
              <h3 className={styles.ruleTitle}>Como Guardar e Comprovar os Certificados</h3>
              <p className={styles.ruleText}>
                Solicite sempre comprovantes com CNPJ da instituição emissora, assinatura digital ou física, data e discriminação da carga horária. Cada catálogo define limites máximos de horas por modalidade para evitar concentração em uma única atividade. A validação deve ser solicitada à coordenação do curso ou secretaria antes do semestre de colação de grau.
              </p>
            </div>

            <div className={styles.ruleCard}>
              <h3 className={styles.ruleTitle}>Como Identificar Sua Norma de Extensão no e-DAC</h3>
              <p className={styles.ruleText}>
                Consulte diretamente a tela de integralização curricular no e-DAC. Os catálogos até 2022 não possuíam curricularização obrigatória de extensão e exigem a norma SI918. Já os catálogos a partir de 2023 exigem as normas SI919 para Atividades Complementares de Extensão e SI920 para Atividades Complementares Gerais.
              </p>
            </div>

            <div className={styles.ruleCard}>
              <h3 className={styles.ruleTitle}>Obrigatórias de BSI e TADS Já Cumprem os 10%</h3>
              <p className={styles.ruleText}>
                Nos cursos de BSI e TADS, as disciplinas obrigatórias da própria grade curricular já foram projetadas com créditos de extensão suficientes para atingir os dez por cento exigidos pelo MEC. Cumprindo a grade regular, essa meta é integralizada com sucesso.
              </p>
            </div>

            <div className={styles.ruleCard}>
              <h3 className={styles.ruleTitle}>Prazos de Entrega de Certificados</h3>
              <p className={styles.ruleText}>
                Ao se matricular na disciplina de atividades complementares, você não precisa ter todos os comprovantes prontos no primeiro dia de aula. A entrega dos certificados pode ser realizada durante todo o semestre letivo, tendo como limite até quinze dias antes do início da semana de estudos. Enviar com antecedência é recomendável para permitir eventuais correções documentais.
              </p>
            </div>

            <div className={`${styles.ruleCard} ${styles.ruleCardAmber}`} style={{ gridColumn: '1 / -1' }}>
              <div className={styles.ruleCardHeader}>
                <div className={styles.ruleIconWrapper}>
                  <AlertTriangle size={18} aria-hidden="true" />
                </div>
                <h3 className={styles.ruleTitle}>Alerta Crítico: A Armadilha das Disciplinas Equivalentes sem Extensão</h3>
              </div>
              <p className={styles.ruleText}>
                Muita atenção ao solicitar equivalência de matérias cursadas fora da FT ou em outros institutos da Unicamp. Se uma disciplina obrigatória da FT possui carga horária de extensão e você cursar uma disciplina equivalente que não possua extensão, você não conseguirá colar grau por falta de horas extensionistas. Como o sistema DAC considera a matéria equivalente como já cumprida, não será possível se matricular novamente na matéria original da FT, forçando o estudante a cursar disciplinas extracurriculares adicionais para sanar o déficit de extensão.
              </p>
            </div>
          </div>

          <h3 id="horas-tabela" className={styles.categoryTitle} style={{ marginTop: '2.5rem', marginBottom: '1rem' }}>
            <Award size={18} />
            Quadro Comparativo: Atividades Complementares, Extensão e Disciplinas da Grade
          </h3>

          <div className={styles.gdeTableContainer}>
            <table className={styles.gdeTable} aria-label="Quadro comparativo entre Atividades Complementares e Curricularização da Extensão">
              <thead>
                <tr>
                  <th scope="col">Critério de Avaliação</th>
                  <th scope="col" className={styles.tagBlue}>Atividades Complementares Gerais SI920</th>
                  <th scope="col" className={styles.tagGreen}>Atividades Complementares de Extensão SI919</th>
                  <th scope="col">Extensão nas Obrigatórias da Grade</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Objetivo Central</th>
                  <td>Enriquecimento formativo e profissional autônomo do estudante</td>
                  <td>Ações extensionistas desenvolvidas pelo aluno junto à sociedade externa</td>
                  <td>Formação técnica curricular com projetos integrados à comunidade</td>
                </tr>
                <tr>
                  <th scope="row">Público Beneficiado</th>
                  <td>O próprio estudante no ambiente acadêmico ou corporativo</td>
                  <td>Comunidade externa, escolas públicas, ONGs e cidadãos</td>
                  <td>Sociedade e setor produtivo conectados à disciplina</td>
                </tr>
                <tr>
                  <th scope="row">Como Cumprir</th>
                  <td>Cursos livres, congressos, monitoria PAD e iniciação científica</td>
                  <td>Oficinas comunitárias, projetos da FT e iniciativas sociais</td>
                  <td>Matrícula e aprovação nas disciplinas obrigatórias da FT com carga de extensão</td>
                </tr>
                <tr>
                  <th scope="row">Prazo de Comprovação</th>
                  <td>Envio de certificados no e-DAC até quinze dias antes da semana de estudos</td>
                  <td>Envio de certificados com comprovação de impacto social externo</td>
                  <td>Automático no histórico escolar após a aprovação na matéria</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 id="horas-regulamentos" className={styles.categoryTitle} style={{ marginTop: '2.5rem' }}>
            <FileText size={18} />
            Regulamentos Oficiais de Sistemas de Informação em PDF
          </h3>

          <div className={styles.pdfGrid}>
            <a
              href="https://www3.ft.unicamp.br/sites/default/files/graduacao/RegulamentoSI918_1.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.pdfCard}
            >
              <div>
                <span className={styles.pdfBadge}>
                  <FileText size={14} />
                  <span>PDF Oficial</span>
                </span>
                <h4 className={styles.pdfCardTitle} style={{ marginTop: '0.75rem' }}>
                  Regulamento SI918, Catálogo 2018
                </h4>
                <p className={styles.pdfCardDesc}>
                  Tabela de pontuação e critérios de convalidação de horas complementares para estudantes ingressantes no catálogo 2018.
                </p>
              </div>
              <span className={styles.pdfCardAction}>
                <span>Visualizar Documento</span>
                <ExternalLink size={14} />
              </span>
            </a>

            <a
              href="https://www3.ft.unicamp.br/sites/default/files/graduacao/RegulamentoSI919.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.pdfCard}
            >
              <div>
                <span className={styles.pdfBadge}>
                  <FileText size={14} />
                  <span>PDF Oficial</span>
                </span>
                <h4 className={styles.pdfCardTitle} style={{ marginTop: '0.75rem' }}>
                  Regulamento SI919, Catálogo 2019
                </h4>
                <p className={styles.pdfCardDesc}>
                  Normativa detalhada com os limites de horas por categoria e documentação exigida para os alunos do catálogo 2019.
                </p>
              </div>
              <span className={styles.pdfCardAction}>
                <span>Visualizar Documento</span>
                <ExternalLink size={14} />
              </span>
            </a>

            <a
              href="https://www3.ft.unicamp.br/sites/default/files/graduacao/RegulamentoSI920_0.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.pdfCard}
            >
              <div>
                <span className={styles.pdfBadge}>
                  <FileText size={14} />
                  <span>PDF Oficial</span>
                </span>
                <h4 className={styles.pdfCardTitle} style={{ marginTop: '0.75rem' }}>
                  Regulamento SI920, Catálogo 2020 em Diante
                </h4>
                <p className={styles.pdfCardDesc}>
                  Diretrizes completas incorporando a curricularização da extensão universitária e o quadro de horas complementares atualizado.
                </p>
              </div>
              <span className={styles.pdfCardAction}>
                <span>Visualizar Documento</span>
                <ExternalLink size={14} />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Estratégia de Desacelerar o Curso */}
      <section
        id="estrategia-carreira"
        style={getSectionProps('estrategia-carreira').style}
        className={`${styles.sectionBlock} ${journeyStage !== 'all' && sectionStageMap['estrategia-carreira']?.stage === journeyStage ? styles.highlightStage : ''}`}
      >
        {renderStageBadge('estrategia-carreira')}
        <div className={styles.strategyCard}>
          <div className={styles.strategyHeader}>
            <ShieldAlert size={24} className={styles.strategyIcon} />
            <div>
              <h2 className={styles.strategyTitle}>
                Estratégia de Curso: Por Que Concluir a Graduação sem Estágio Pode Prejudicar Sua Carreira
              </h2>
              <p className={styles.strategySub}>
                Entenda como a legislação de estágio e a dinâmica do mercado de tecnologia influenciam o momento ideal de formatura
              </p>
            </div>
          </div>

          <div className={styles.strategyBody}>
            <div className={styles.strategyPoint}>
              <h3 className={styles.pointTitle}>A Barreira das Vagas Júnior</h3>
              <p className={styles.pointDesc}>
                Vagas júnior costumam exigir um a dois anos de vivência corporativa prévia. Estágios aceitam estudantes em formação, pagam bolsas competitivas e são a principal porta de efetivação na área de tecnologia.
              </p>
            </div>

            <div className={styles.strategyPoint}>
              <h3 className={styles.pointTitle}>A Lei do Estágio: Lei 11.788 de 2008</h3>
              <p className={styles.pointDesc}>
                O contrato de estágio exige vínculo estudantil ativo. Ao colar grau, o contrato é cancelado por lei. Se a empresa não efetivar, você perde o direito de concorrer a vagas de estágio e precisa disputar vagas júnior sem bagagem.
              </p>
            </div>

            <div className={styles.strategyPoint}>
              <h3 className={styles.pointTitle}>Prazos Regimentais DAC e Extensão Segura</h3>
              <p className={styles.pointDesc}>
                O catálogo de BSI fixa teto de quatorze semestres para oito ideais; TADS fixa dez semestres para seis ideais. Cursar duas ou três disciplinas por semestre permite estagiar durante o dia sem risco de jubilamento nem exaustão.
              </p>
            </div>
          </div>
        </div>

        {/* Procedimentos Oficiais de Estágio na FT */}
        <div id="procedimentos-estagio-ft" className={styles.blockCard} style={{ marginTop: '2rem' }}>
          <div className={styles.cardHeader}>
            <ClipboardCheck size={22} className={styles.headerIcon} />
            <div>
              <h2 className={styles.cardTitle}>Procedimentos Oficiais de Estágio na FT Unicamp</h2>
              <p className={styles.cardSubtitle}>
                Passo a passo burocrático e prazos regulamentares via sistema da DEAPE para validação legal do termo de compromisso e relatórios semestrais
              </p>
            </div>
          </div>

          <p className={styles.ruleText}>
            Todo estágio realizado por estudantes da Faculdade de Tecnologia precisa obrigatoriamente ser formalizado antes do início efetivo das atividades laborais. A tramitação é realizada através do sistema de estágio da DEAPE. Para integralização nas disciplinas SI916 em BSI ou SI917 em TADS, o estágio remunerado deve ocorrer de forma concomitante com a matrícula no mesmo semestre letivo. No caso de estudantes com contrato de trabalho formal CLT, a atividade profissional não pode ser cadastrada diretamente como estágio remunerado pela mesma empresa. Para cumprir o requisito da disciplina, o estudante deve abrir termo de estágio obrigatório não remunerado de dez semanas em BSI ou seis semanas em TADS, respeitando o limite legal de até dois anos de estágio na mesma empresa.
          </p>

          <div className={styles.internshipStepsGrid}>
            {ftInternshipProceduresData.map((step) => (
              <div key={step.stepNumber} className={styles.internshipStepCard}>
                <span className={styles.stepNumberBadge}>Etapa {step.stepNumber}</span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.description}</p>
                <p className={styles.stepDetail}>{step.detail}</p>
              </div>
            ))}
          </div>

          <div className={styles.gradeLinkBox} style={{ marginTop: '1.25rem' }}>
            <div>
              <span className={styles.gradeLinkTitle}>Portal Oficial de Estágios da FT Unicamp</span>
              <span className={styles.gradeLinkDesc}>
                Acesse o manual completo de procedimentos, orientações para envio de relatórios e canais de contato da Comissão Setorial de Estágios
              </span>
            </div>
            <a
              href="https://www3.ft.unicamp.br/graduacao/estagio/procedimentos/alunos"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.gradeButton}
              aria-label="Acessar portal de procedimentos de estágio da FT Unicamp em nova janela"
            >
              <span>Manual de Estágio da FT</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Transição para o Noturno no BSI */}
      <section
        id="noturno-bsi"
        style={getSectionProps('noturno-bsi').style}
        className={`${styles.sectionBlock} ${journeyStage !== 'all' && sectionStageMap['noturno-bsi']?.stage === journeyStage ? styles.highlightStage : ''}`}
      >
        {renderStageBadge('noturno-bsi')}
        <div className={styles.blockCard}>
          <div className={styles.cardHeader}>
            <Moon size={22} className={styles.headerIcon} />
            <div>
              <h2 className={styles.cardTitle}>Realidade do Noturno e Planejamento do Estágio no BSI</h2>
              <p className={styles.cardSubtitle}>
                Orientações da coordenação sobre a lotação das turmas de TADS, limites do CR e estruturação do estágio no quarto ano
              </p>
            </div>
          </div>

          <div className={styles.rulesGrid}>
            <div className={`${styles.ruleCard} ${styles.ruleCardBlue}`}>
              <div className={styles.ruleCardHeader}>
                <div className={styles.ruleIconWrapper}>
                  <AlertTriangle size={18} aria-hidden="true" />
                </div>
                <h3 className={styles.ruleTitle}>Lotação Integral das Turmas Noturnas de TADS</h3>
              </div>
              <p className={styles.ruleText}>
                As salas do curso noturno de TADS operam com capacidade física máxima preenchida exclusivamente pelos próprios alunos de TADS. Alunos de BSI não conseguem vagas nessas turmas na matrícula ordinária nem em alteração de matrícula, salvo casos excepcionais de choque de horários para quem já reprovou matérias.
              </p>
            </div>

            <div className={`${styles.ruleCard} ${styles.ruleCardGreen}`}>
              <div className={styles.ruleCardHeader}>
                <div className={styles.ruleIconWrapper}>
                  <TrendingUp size={18} aria-hidden="true" />
                </div>
                <h3 className={styles.ruleTitle}>O Mito do CR Alto para Vagas Noturnas</h3>
              </div>
              <p className={styles.ruleText}>
                Ter um Coeficiente de Rendimento elevado não garante vaga noturna de TADS para alunos de BSI. A prioridade regimental e o espaço físico das turmas pertencem inteiramente a TADS. Supor que o CR alto permitirá migrar a grade para a noite logo no início para antecipar estágio gera frustrações e planos inviáveis.
              </p>
            </div>

            <div className={`${styles.ruleCard} ${styles.ruleCardPurple}`}>
              <div className={styles.ruleCardHeader}>
                <div className={styles.ruleIconWrapper}>
                  <Layers size={18} aria-hidden="true" />
                </div>
                <h3 className={styles.ruleTitle}>Desestruturação da Matriz e Atraso na Formatura</h3>
              </div>
              <p className={styles.ruleText}>
                Tentar puxar matérias noturnas quebra o fluxo planejado do catálogo. Diversas disciplinas do quinto semestre de BSI são oferecidas no primeiro semestre civil, enquanto em TADS ocorrem no segundo semestre civil. Além disso, disciplinas exclusivas de BSI só existem de dia. Inverter a grade resulta em atrasos severos na conclusão do curso.
              </p>
            </div>

            <div className={`${styles.ruleCard} ${styles.ruleCardAmber}`}>
              <div className={styles.ruleCardHeader}>
                <div className={styles.ruleIconWrapper}>
                  <GitMerge size={18} aria-hidden="true" />
                </div>
                <h3 className={styles.ruleTitle}>Planejamento Correto: Estágio no Quarto Ano</h3>
              </div>
              <p className={styles.ruleText}>
                O projeto pedagógico de BSI foi desenhado de forma deliberada para o estágio supervisionado ocorrer no quarto ano, sétimo e oitavo semestres. Nesses semestres a carga presencial diurna é reduzida, permitindo estagiar sem desestruturar a grade horária e sem conflitar com aulas obrigatórias.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Iniciação Científica e Pesquisa na FT */}
      <section
        id="iniciacao-cientifica"
        ref={icSectionRef as React.RefObject<HTMLElement>}
        style={getSectionProps('iniciacao-cientifica').style}
        className={`${styles.sectionBlock} ${journeyStage !== 'all' && sectionStageMap['iniciacao-cientifica']?.stage === journeyStage ? styles.highlightStage : ''}`}
      >
        {renderStageBadge('iniciacao-cientifica')}
        <div className={styles.blockCard}>
          <div className={styles.cardHeader}>
            <FlaskConical size={22} className={styles.headerIcon} />
            <div>
              <h2 className={styles.cardTitle}>Iniciação Científica e Pesquisa na FT</h2>
              <p className={styles.cardSubtitle}>
                Linha do tempo oficial, compatibilidade com estágio, preparação de projetos e abordagem de orientadores
              </p>
            </div>
          </div>

          <h3 className={styles.categoryTitle}>
            <Calendar size={18} />
            Linha do Tempo Anual da Iniciação Científica
          </h3>

          <div id="ic-cronograma" className={styles.timelineGrid}>
            <div className={styles.timelineItem}>
              <span className={styles.timelineBadge}>Meio do 2º Semestre a Março</span>
              <h4 className={styles.timelineTitle}>1. Antecipação do Primeiro Contato</h4>
              <p className={styles.timelineDesc}>
                O estudante deve procurar o docente orientador já na metade do segundo semestre letivo. Essa manifestação prévia garante tempo hábil para definir o plano de trabalho e amadurecer a proposta durante o primeiro semestre do ano seguinte, preparando a submissão com calma antes da abertura dos editais.
              </p>
            </div>

            <div className={styles.timelineItem}>
              <span className={styles.timelineBadge}>Março a Maio</span>
              <h4 className={styles.timelineTitle}>2. Inscrição e Submissão do Projeto</h4>
              <p className={styles.timelineDesc}>
                Período oficial de submissão do projeto de pesquisa no edital PIBIC e PIBITI via PRP Unicamp. Para bolsas FAPESP, a submissão do projeto pelo sistema SAGe ocorre sob a modalidade de fluxo contínuo ao longo do ano inteiro.
              </p>
            </div>

            <div className={styles.timelineItem}>
              <span className={styles.timelineBadge}>Agosto e Setembro</span>
              <h4 className={styles.timelineTitle}>3. Homologação e Início da Vigência</h4>
              <p className={styles.timelineDesc}>
                Divulgação dos resultados do edital e assinatura do termo de outorga em agosto, com início oficial da vigência da pesquisa e da concessão da bolsa em primeiro de setembro.
              </p>
            </div>

            <div className={styles.timelineItem}>
              <span className={styles.timelineBadge}>Fevereiro</span>
              <h4 className={styles.timelineTitle}>4. Relatório Parcial</h4>
              <p className={styles.timelineDesc}>
                Entrega obrigatória do relatório semestral para avaliação do progresso do trabalho e de eventuais adequações do cronograma inicial.
              </p>
            </div>

            <div className={styles.timelineItem}>
              <span className={styles.timelineBadge}>Julho a Outubro</span>
              <h4 className={styles.timelineTitle}>5. Relatório Final e Congresso</h4>
              <p className={styles.timelineDesc}>
                Conclusão dos doze meses de vigência, entrega do relatório final, submissão prévia de resumo científico e apresentação de pôster no Congresso de Iniciação Científica da Unicamp.
              </p>
            </div>
          </div>

          <h3 className={styles.categoryTitle}>
            <Clock size={18} />
            Matriz de Modalidades e Compatibilidade com Estágio
          </h3>

          <div id="ic-modalidades" className={styles.matrixWrapper}>
            <table className={styles.matrixTable}>
              <thead>
                <tr>
                  <th>Modalidade</th>
                  <th>Duração e Carga</th>
                  <th>Compatibilidade com Estágio</th>
                  <th>Requisitos e Benefícios</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>PIBIC e PIBITI CNPq ou DEAPE Unicamp</strong>
                  </td>
                  <td>12 meses, de setembro a agosto. Mínimo de 12 horas semanais.</td>
                  <td>
                    <span className={styles.tagAllowed}>Permitido com anuência</span>
                    <p style={{ marginTop: '0.5rem', fontSize: '0.8125rem' }}>
                      As normas do CNPq e da PRP Unicamp autorizam estágio simultâneo, desde que haja compatibilidade comprovada de horários, bom rendimento nas disciplinas e concordância formal por escrito do professor orientador.
                    </p>
                  </td>
                  <td>
                    Edital anual unificado com concessão de bolsas do CNPq e da DEAPE Unicamp funcionando sob as mesmas diretrizes. Exige bom rendimento acadêmico. Confere bolsa mensal, pontuação em seleções de mestrado e créditos de atividades complementares.
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>FAPESP Fluxo Contínuo</strong>
                  </td>
                  <td>6 a 12 meses renováveis. Dedicação exclusiva.</td>
                  <td>
                    <span className={styles.tagForbidden}>Proibido</span>
                    <p style={{ marginTop: '0.5rem', fontSize: '0.8125rem' }}>
                      A FAPESP exige dedicação estrita à pesquisa. É expressamente vedado receber remuneração por estágio profissional, emprego formal ou outra bolsa simultânea.
                    </p>
                  </td>
                  <td>
                    Submissão contínua no sistema SAGe. Exige excelente histórico escolar, ausência de reprovações e projeto detalhado. Oferece bolsa com valor superior e reserva técnica.
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Iniciação Científica Voluntária no Edital PIBIC</strong>
                  </td>
                  <td>12 meses, de setembro a agosto. Mínimo de 12 horas semanais.</td>
                  <td>
                    <span className={styles.tagFlexible}>Totalmente liberado</span>
                    <p style={{ marginTop: '0.5rem', fontSize: '0.8125rem' }}>
                      Sem vínculo financeiro de bolsa, não há impedimento legal para estagiar ou trabalhar em regime profissional simultaneamente.
                    </p>
                  </td>
                  <td>
                    Integrada ao mesmo edital unificado PIBIC e PIBITI da PRP Unicamp para propostas com mérito aprovado sem cota financeira de bolsa. Garante certificado oficial de pesquisador emitido pela Unicamp e créditos curriculares.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className={styles.categoryTitle}>
            <Award size={18} />
            Seleção por Nota: CR, Reprovações e Distribuição de Bolsas
          </h3>

          <div id="ic-selecao" className={styles.rulesGrid}>
            <div className={styles.ruleCard}>
              <h4 className={styles.ruleTitle}>Composição da Nota no Edital PIBIC</h4>
              <p className={styles.ruleText}>
                A Pró-Reitoria de Pesquisa avalia as propostas com base em três pilares ponderados: o mérito acadêmico do estudante calculado pelo Coeficiente de Rendimento, a qualidade e viabilidade do projeto de pesquisa de doze meses, e o currículo Lattes do docente orientador. A combinação dessas notas gera a classificação final da proposta.
              </p>
            </div>

            <div className={styles.ruleCard}>
              <h4 className={styles.ruleTitle}>Histórico sem Reprovações como Critério Decisivo</h4>
              <p className={styles.ruleText}>
                O rendimento acadêmico e a ausência total de reprovações são os principais critérios objetivos que os professores e os comitês de pesquisa utilizam para selecionar candidatos. Reprovações derrubam a pontuação no edital PIBIC e costumam inviabilizar bolsas da FAPESP, que exige histórico escolar impecável.
              </p>
            </div>

            <div className={styles.ruleCard}>
              <h4 className={styles.ruleTitle}>A Linha de Corte das Bolsas Pagas</h4>
              <p className={styles.ruleText}>
                As cotas financeiras de bolsas custeadas pelo CNPq e pela Unicamp são limitadas. Elas são concedidas aos projetos com as maiores pontuações no ranking geral até o esgotamento do orçamento disponível para cada faculdade e grande área do conhecimento.
              </p>
            </div>

            <div className={styles.ruleCard}>
              <h4 className={styles.ruleTitle}>Bolsa Remunerada versus Modalidade Voluntária</h4>
              <p className={styles.ruleText}>
                Quando uma proposta possui mérito científico aprovado pela comissão avaliadora mas a nota combinada não atinge a linha de corte das bolsas remuneradas, o projeto é contemplado na modalidade de Iniciação Científica Voluntária dentro do próprio edital PIBIC. O estudante executa a pesquisa normalmente, recebe certificado oficial emitido pela Unicamp e valida créditos curriculares, apenas sem a remuneração mensal.
              </p>
            </div>
          </div>

          <h3 className={styles.categoryTitle}>
            <FileText size={18} />
            Preparação, Escolha do Tema e Linhas de Pesquisa
          </h3>

          <div id="ic-contato" className={styles.rulesGrid}>
            <div className={styles.ruleCard}>
              <h4 className={styles.ruleTitle}>Você Não Precisa Ter Uma Ideia Pronta</h4>
              <p className={styles.ruleText}>
                O maior receio dos calouros é achar que precisam propor um projeto inovador do zero. Na prática acadêmica, os professores já possuem linhas de pesquisa estabelecidas, projetos temáticos com financiamento e demandas abertas. Sua função é demonstrar interesse genuíno, pontualidade e disposição para aprender as ferramentas e metodologias indicadas.
              </p>
            </div>

            <div className={styles.ruleCard}>
              <h4 className={styles.ruleTitle}>Mapeando Docentes no Currículo Lattes</h4>
              <p className={styles.ruleText}>
                Acesse a Plataforma Lattes do CNPq ou o portal oficial da FT para consultar a trajetória dos professores. Analise os artigos mais recentes publicados, as orientações de iniciação científica e de pós-graduação e os projetos em andamento para entender o foco de atuação de cada docente antes de iniciar contato.
              </p>
            </div>

            <div className={styles.ruleCard}>
              <h4 className={styles.ruleTitle}>Áreas de Pesquisa em Computação na FT</h4>
              <p className={styles.ruleText}>
                O corpo docente da Faculdade de Tecnologia conduz pesquisas em diversas áreas da computação, incluindo Inteligência Artificial, Ciência de Dados, Engenharia de Software, Redes e Sistemas Distribuídos, Otimização Combinatória, Visão Computacional, Interação Humano Computador e Acessibilidade Digital. O estudante deve consultar a página oficial de docentes no portal da FT para conhecer os professores de cada linha e seus respectivos laboratórios.
              </p>
            </div>

            <div className={styles.ruleCard}>
              <h4 className={styles.ruleTitle}>Iniciação Científica e Equivalência com TCC</h4>
              <p className={styles.ruleText}>
                Desenvolver iniciação científica durante o curso acelera expressivamente a conclusão da graduação. Conforme as normas de Trabalho de Conclusão de Curso da FT para os cursos de Bacharelado em Sistemas de Informação e Tecnologia em Análise e Desenvolvimento de Sistemas, caso o estudante publique ou tenha artigo científico aceito em evento ou periódico científico qualificado decorrente de sua pesquisa, esse artigo pode ser utilizado como substituto formal da monografia perante a banca examinadora.
              </p>
            </div>
          </div>

          {/* Modelo de E-mail de Abordagem */}
          <div className={styles.emailBox}>
            <div className={styles.emailHeader}>
              <div className={styles.emailHeaderTitle}>
                <Mail size={18} />
                <span>Modelo de E-mail para Primeiro Contato com Orientador</span>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className={`${styles.copyEmailBtn} ${icCopied ? styles.copied : ''}`}
                title="Copiar modelo de e-mail"
              >
                {icCopied ? <Check size={16} /> : <Copy size={16} />}
                <span>{icCopied ? 'Copiado para a área de transferência' : 'Copiar Modelo'}</span>
              </button>
            </div>
            <pre className={styles.emailPre}>{emailTemplateText}</pre>
            <ShareWhatsAppButton
              title="Iniciação Científica e Bolsas PIBIC na FT Unicamp"
              sectionId="ic-contato"
              customMessage="Linha do tempo oficial e modelo de e-mail para buscar orientador de Iniciação Científica na FT Unicamp:"
            />
          </div>

          {/* Fontes Oficiais e Referências */}
          <h3 className={styles.categoryTitle} style={{ marginTop: '2.5rem' }}>
            <ExternalLink size={18} />
            Fontes Oficiais e Regulamentações da Pesquisa
          </h3>

          <div className={styles.refLinksGrid}>
            <a
              href="https://www.www.prp.unicamp.br/pibic"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.refCard}
            >
              <div className={styles.refCardHeader}>
                <span className={styles.refCardTitle}>
                  Portal PIBIC da Pró-Reitoria de Pesquisa
                </span>
                <ExternalLink size={16} />
              </div>
              <p className={styles.refCardDesc}>
                Editais oficiais anuais do PIBIC e PIBITI na Unicamp, cronogramas de inscrição, critérios de avaliação de mérito e modelos de relatórios parciais e finais.
              </p>
              <span className={styles.refCardMeta}>www.prp.unicamp.br/pibic</span>
            </a>

            <a
              href="https://fapesp.br/bolsas/ic"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.refCard}
            >
              <div className={styles.refCardHeader}>
                <span className={styles.refCardTitle}>
                  Normas de Iniciação Científica da FAPESP
                </span>
                <ExternalLink size={16} />
              </div>
              <p className={styles.refCardDesc}>
                Instruções para bolsas de IC, exigências de dedicação exclusiva, valores mensais vigentes, reserva técnica e critérios de análise do histórico escolar.
              </p>
              <span className={styles.refCardMeta}>fapesp.br/bolsas/ic</span>
            </a>

            <a
              href="https://sage.fapesp.br"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.refCard}
            >
              <div className={styles.refCardHeader}>
                <span className={styles.refCardTitle}>
                  Sistema SAGe FAPESP
                </span>
                <ExternalLink size={16} />
              </div>
              <p className={styles.refCardDesc}>
                Plataforma oficial para submissão contínua de projetos de pesquisa, cadastro de orientadores e estudantes, envio de documentação e acompanhamento de pareceres.
              </p>
              <span className={styles.refCardMeta}>sage.fapesp.br</span>
            </a>

            <a
              href="https://www.ft.unicamp.br/pesquisa"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.refCard}
            >
              <div className={styles.refCardHeader}>
                <span className={styles.refCardTitle}>
                  Comissão de Pesquisa da FT Unicamp
                </span>
                <ExternalLink size={16} />
              </div>
              <p className={styles.refCardDesc}>
                Página da Comissão de Pesquisa da Faculdade de Tecnologia, contendo o registro de projetos de pesquisa voluntária, laboratórios locais e suporte docente.
              </p>
              <span className={styles.refCardMeta}>ft.unicamp.br/pesquisa</span>
            </a>

            <a
              href="https://www.gov.br/cnpq"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.refCard}
            >
              <div className={styles.refCardHeader}>
                <span className={styles.refCardTitle}>
                  Normas do CNPq sobre Bolsas e Estágio
                </span>
                <ExternalLink size={16} />
              </div>
              <p className={styles.refCardDesc}>
                Resolução Normativa 017 de 2006 e Portaria Conjunta CAPES e CNPq 1 de 2023, que regulamentam a possibilidade de acúmulo de bolsa de IC com estágio profissional remunerado.
              </p>
              <span className={styles.refCardMeta}>gov.br/cnpq</span>
            </a>
          </div>
        </div>
      </section>

      {/* Editais da DERI e Bolsas de Intercâmbio */}
      <section
        id="intercambio-deri"
        style={getSectionProps('intercambio-deri').style}
        className={`${styles.sectionBlock} ${journeyStage !== 'all' && sectionStageMap['intercambio-deri']?.stage === journeyStage ? styles.highlightStage : ''}`}
      >
        {renderStageBadge('intercambio-deri')}
        <div className={styles.blockCard}>
          <div className={styles.cardHeader}>
            <Globe size={22} className={styles.headerIcon} />
            <div>
              <h2 className={styles.cardTitle}>Intercâmbio Acadêmico e Editais da DERI Unicamp</h2>
              <p className={styles.cardSubtitle}>
                Guia prático de mobilidade internacional, certificação de idiomas, processo seletivo no SIGA e estudo de caso oficial
              </p>
            </div>
          </div>

          <p className={styles.ruleText} style={{ marginBottom: '1.5rem' }}>
            A Diretoria Executiva de Relações Internacionais coordena convênios com instituições globais. O intercâmbio permite cursar disciplinas avançadas no exterior, praticar outros idiomas e convalidar créditos na FT com isenção de mensalidades estrangeiras.
          </p>

          {/* Subtópico: Como Analisar Editais da DERI */}
          <div id="intercambio-analise-editais" style={{ marginBottom: '2.5rem' }}>
            <h3 className={styles.categoryTitle}>
              <Globe size={18} />
              Como Analisar os Editais da DERI: Cada Caso é Singular
            </h3>
            <p className={styles.ruleText} style={{ marginBottom: '1.25rem' }}>
              Não existe um regulamento universal para todas as universidades parceiras. Na mobilidade internacional da Unicamp, cada edital rege suas próprias normas, critérios de pontuação, restrições curriculares e prazos de candidatura. É altamente recomendado acessar com frequência o portal oficial da DERI e entrar em contato direto com a equipe para esclarecer particularidades de cada instituição estrangeira.
            </p>

            <div className={styles.rulesGrid}>
              <div className={styles.ruleCard}>
                <h4 className={styles.ruleTitle}>Níveis de Proficiência B1 e B2</h4>
                <p className={styles.ruleText}>
                  A grande maioria dos acordos exige comprovação formal nos níveis B1 ou B2 do Quadro Europeu Comum de Referência para as Línguas, seja em língua inglesa ou no idioma oficial do país de acolhida. Em cursos ministrados integralmente em inglês na Europa ou Ásia, a proficiência em inglês costuma ser aceita mesmo em países com outra língua nativa.
                </p>
              </div>

              <div className={styles.ruleCard}>
                <h4 className={styles.ruleTitle}>Certificados e Exames Privados</h4>
                <p className={styles.ruleText}>
                  Na maioria dos processos, a universidade estrangeira exige que os testes oficiais de proficiência sejam prestados de forma privada pelo próprio candidato, a exemplo do TOEFL iBT e IELTS para o inglês, DELE ou SIELE para o espanhol, DELF ou DALF para o francês, e TestDaF para o alemão. Determinados editais aceitam declarações do Centro de Ensino de Línguas da Unicamp, desde que previsto no edital.
                </p>
              </div>

              <div className={styles.ruleCard}>
                <h4 className={styles.ruleTitle}>Reprovações e Coeficiente Padrão</h4>
                <p className={styles.ruleText}>
                  O limite tolerado de reprovações é fixado por edital. A classificação dos candidatos utiliza o Coeficiente de Rendimento Padrão CRP, que calcula o desvio em relação à média da turma pela fórmula do CR menos o CR médio dividido pelo desvio padrão. Valores positivos indicam desempenho superior à média discente.
                </p>
              </div>

              <div className={styles.ruleCard}>
                <h4 className={styles.ruleTitle}>Afastamento versus Trancamento</h4>
                <p className={styles.ruleText}>
                  O intercambista não realiza trancamento comum de curso, mas sim Afastamento por Intercâmbio no SIGA. É obrigatório apresentar Plano de Estudos aprovado pelo coordenador de graduação da FT, Carta de Aceite da anfitriã e Seguro Saúde Internacional com cobertura de despesas hospitalares e repatriação conforme a Deliberação CONSU.
                </p>
              </div>
            </div>

            {/* Documentos Oficiais em PDF da DERI */}
            <h4 style={{ fontSize: '1rem', fontWeight: 700, marginTop: '1.75rem', marginBottom: '0.75rem' }}>
              Guias Oficiais da DERI para Download e Preparação
            </h4>

            <div className={styles.pdfGrid}>
              <a
                href="https://www.internationaloffice.unicamp.br/wp-content/uploads/sites/26/2025/02/Projeto-ingresso-1.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.pdfCard}
              >
                <div>
                  <span className={styles.pdfBadge}>
                    <FileText size={14} />
                    <span>Guia Oficial DERI</span>
                  </span>
                  <h4 className={styles.pdfCardTitle} style={{ marginTop: '0.75rem' }}>
                    Projeto Ingresso: Passaporte para o Mundo
                  </h4>
                  <p className={styles.pdfCardDesc}>
                    Material institucional da DERI com orientações sobre internacionalização em casa, programas de idiomas acessíveis como o IAT e estratégias desde o primeiro ano.
                  </p>
                </div>
                <span className={styles.pdfCardAction}>
                  <span>Acessar PDF Oficial</span>
                  <ExternalLink size={14} />
                </span>
              </a>

              <a
                href="https://www.internationaloffice.unicamp.br/wp-content/uploads/sites/26/2024/11/Preparacao-para-o-Intercambio_-Dicas-e-Orientacoes-Essenciais.pptx.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.pdfCard}
              >
                <div>
                  <span className={styles.pdfBadge}>
                    <FileText size={14} />
                    <span>Dicas e Orientações DERI</span>
                  </span>
                  <h4 className={styles.pdfCardTitle} style={{ marginTop: '0.75rem' }}>
                    Preparação para o Intercâmbio: Dicas Essenciais
                  </h4>
                  <p className={styles.pdfCardDesc}>
                    Apresentação oficial cobrindo orçamento em moeda local, planejamento de vistos, exigências do seguro internacional e etiqueta acadêmica no exterior.
                  </p>
                </div>
                <span className={styles.pdfCardAction}>
                  <span>Acessar PDF Oficial</span>
                  <ExternalLink size={14} />
                </span>
              </a>
            </div>
          </div>

          {/* Subtópico 1: O Fluxo em Seis Fases */}
          <div id="intercambio-fluxo">
            <h3 className={styles.categoryTitle}>
              <CheckCircle2 size={18} />
              Fluxo Passo a Passo para Realizar Intercâmbio na Unicamp
            </h3>
            <p className={styles.ruleText} style={{ marginBottom: '1rem' }}>
              O planejamento exige antecedência mínima de um a dois anos antes do embarque. Siga este roteiro em seis fases:
            </p>

            <div className={styles.exchangeGrid}>
              <div className={styles.exchangePhaseCard}>
                <span className={styles.exchangePhaseBadge}>Fase 1: Idioma</span>
                <h4 className={styles.exchangePhaseTitle}>1. Preparação e Certificação no CEL</h4>
                <p className={styles.exchangePhaseDesc}>
                  A maioria dos editais exige nível B2 ou C1. A DERI aceita declarações oficiais de proficiência emitidas pelo Centro de Ensino de Línguas da Unicamp obtidas por disciplinas ou testes em Barão Geraldo.
                </p>
              </div>

              <div className={styles.exchangePhaseCard}>
                <span className={styles.exchangePhaseBadge}>Fase 2: Editais</span>
                <h4 className={styles.exchangePhaseTitle}>2. Mapeamento de Editais e Factsheets</h4>
                <p className={styles.exchangePhaseDesc}>
                  Acompanhe os editais da DERI e consulte o Factsheet da universidade parceira para checar matérias em inglês, restrições para computação, calendário e exigências de seguro saúde.
                </p>
              </div>

              <div className={styles.exchangePhaseCard}>
                <span className={styles.exchangePhaseBadge}>Fase 3: SIGA</span>
                <h4 className={styles.exchangePhaseTitle}>3. Inscrição no SIGA e Learning Agreement</h4>
                <p className={styles.exchangePhaseDesc}>
                  Submeta histórico escolar, carta de motivação e proposta de Plano de Estudos no SIGA Mobilidade. As disciplinas escolhidas no exterior devem ter afinidade com BSI ou TADS para validação na volta.
                </p>
              </div>

              <div className={styles.exchangePhaseCard}>
                <span className={styles.exchangePhaseBadge}>Fase 4: Seleção</span>
                <h4 className={styles.exchangePhaseTitle}>4. Avaliação e Classificação por Mérito</h4>
                <p className={styles.exchangePhaseDesc}>
                  O CR é o critério principal de pontuação e desempate no ranking. O CP ideal situa-se entre quarenta e oitenta por cento. Reprovações não justificadas reduzem a pontuação competitiva.
                </p>
              </div>

              <div className={styles.exchangePhaseCard}>
                <span className={styles.exchangePhaseBadge}>Fase 5: Aceite</span>
                <h4 className={styles.exchangePhaseTitle}>5. Nomination Oficial e Carta de Aceite</h4>
                <p className={styles.exchangePhaseDesc}>
                  Classificado na Unicamp, a DERI faz sua indicação formal para a universidade parceira. Você conclui a inscrição estrangeira e recebe a Carta de Aceite para solicitar o visto consular.
                </p>
              </div>

              <div className={styles.exchangePhaseCard}>
                <span className={styles.exchangePhaseBadge}>Fase 6: Embarque</span>
                <h4 className={styles.exchangePhaseTitle}>6. Matrícula de Mobilidade na DAC e Viagem</h4>
                <p className={styles.exchangePhaseDesc}>
                  Abra processo de trancamento especial por intercâmbio na DAC para preservar sua vaga e congelar a contagem de tempo de curso. Contrate o seguro internacional, emita o visto e organize o embarque.
                </p>
              </div>
            </div>
          </div>

          {/* Subtópico 2: O Que É Diferencial para Entrar */}
          <div id="intercambio-diferenciais" style={{ marginTop: '2.5rem' }}>
            <h3 className={styles.categoryTitle}>
              <Award size={18} />
              Diferenciais Competitivos para Conquistar a Vaga e Bolsas
            </h3>
            <p className={styles.ruleText} style={{ marginBottom: '1.25rem' }}>
              Pequenos detalhes no histórico e na trajetória acadêmica separam os classificados dos suplentes nos editais concorridos:
            </p>

            <div className={styles.rulesGrid}>
              <div className={styles.ruleCard}>
                <h4 className={styles.ruleTitle}>CR Elevado desde o Primeiro Ano</h4>
                <p className={styles.ruleText}>
                  Como o CR lidera a fórmula de classificação da DERI, médias acima de sete vírgula cinco garantem grande vantagem para vagas em universidades disputadas e bolsas de auxílio financeiro.
                </p>
              </div>

              <div className={styles.ruleCard}>
                <h4 className={styles.ruleTitle}>Proficiência Antecipada e Nível C1</h4>
                <p className={styles.ruleText}>
                  Possuir certificado do CEL ou exames válidos antes da publicação do edital permite concorrer às vagas mais procuradas e cursar disciplinas avançadas no exterior.
                </p>
              </div>

              <div className={styles.ruleCard}>
                <h4 className={styles.ruleTitle}>Iniciação Científica e Publicações</h4>
                <p className={styles.ruleText}>
                  Pesquisas com bolsa PIBIC ou FAPESP na FT enriquecem a carta de recomendação docente e são altamente valorizadas pelas comissões de seleção estrangeiras.
                </p>
              </div>

              <div className={styles.ruleCard}>
                <h4 className={styles.ruleTitle}>Plano de Estudos Coerente</h4>
                <p className={styles.ruleText}>
                  Demonstrar quais matérias internacionais equivalem às obrigatórias ou eletivas de BSI e TADS facilita a aprovação da coordenação e validação dos créditos no retorno.
                </p>
              </div>
            </div>
          </div>

          {/* Subtópico 3: Estudo de Caso Oficial Edital Potsdam */}
          <div id="intercambio-potsdam" className={styles.potsdamCaseBox}>
            <div className={styles.potsdamHeader}>
              <div className={styles.potsdamTitle}>
                <GraduationCap size={20} className={styles.potsdamIcon} />
                <span>Estudo de Caso Oficial: Edital DERI 85 de 2026 e Universidade de Potsdam</span>
              </div>
              <div className={styles.potsdamMeta}>
                <span className={`${styles.pillTag} ${styles.tagBlue}`}>Alemanha</span>
                <span className={`${styles.pillTag} ${styles.tagGreen}`}>Isenção de Mensalidades</span>
                <span className={`${styles.pillTag} ${styles.tagAmber}`}>Nível B2</span>
              </div>
            </div>

            <p className={styles.ruleText}>
              Para exemplificar o funcionamento real dos processos seletivos da Unicamp, analisamos o <strong>Edital DERI número 85 de 2026</strong> e o <strong>Factsheet UP 2026 e 2027</strong> referentes ao acordo de cooperação acadêmica com a <strong>Universität Potsdam</strong>, localizada no estado de Brandemburgo, na Alemanha, vizinha a Berlim:
            </p>

            <div className={styles.rulesGrid} style={{ marginTop: '1.25rem' }}>
              <div className={styles.ruleCard}>
                <h4 className={styles.ruleTitle}>Isenção Integral de Taxas Acadêmicas</h4>
                <p className={styles.ruleText}>
                  O acordo bilateral assegura gratuidade completa de mensalidades escolares na Universität Potsdam. O estudante fica responsável apenas pelas despesas com passagens aéreas, alojamento estudantil e a taxa semestral administrativa da universidade alemã, a qual inclui passe livre integral no transporte público regional por trens, metrôs e ônibus em Berlim e Brandemburgo.
                </p>
              </div>

              <div className={styles.ruleCard}>
                <h4 className={styles.ruleTitle}>Semestres Letivos e Calendário Alemão</h4>
                <p className={styles.ruleText}>
                  O Factsheet da instituição anfitriã estrutura o ano acadêmico em dois semestres: o Winter Semester, semestre de inverno, com período letivo de outubro a março e aulas de outubro a meados de fevereiro, e o Summer Semester, semestre de verão, com período letivo de abril a setembro e aulas de abril a meados de julho.
                </p>
              </div>

              <div className={styles.ruleCard}>
                <h4 className={styles.ruleTitle}>Critério Linguístico e Declaração do CEL</h4>
                <p className={styles.ruleText}>
                  A Universidade de Potsdam exige comprovação formal de nível mínimo B2 no Quadro Europeu Comum de Referência para as Línguas, seja em inglês para disciplinas internacionais ou em alemão. A DERI aceita expressamente a declaração emitida pelo Centro de Ensino de Línguas da Unicamp como comprovante válido de proficiência.
                </p>
              </div>

              <div className={styles.ruleCard}>
                <h4 className={styles.ruleTitle}>Moradia e Assistência Estudantil</h4>
                <p className={styles.ruleText}>
                  O Factsheet orienta os intercambistas da Unicamp a solicitarem vaga nos dormitórios universitários geridos pela associação pública Studentenwerk Potsdam com custos consideravelmente mais acessíveis do que o mercado imobiliário privado da região metropolitana de Berlim.
                </p>
              </div>
            </div>

            {/* Grid de Links Oficiais dos PDFs de Potsdam */}
            <div className={styles.potsdamDocsGrid}>
              <a
                href="https://www.internationaloffice.unicamp.br/wp-content/uploads/sites/26/2026/09/Potsdam-852026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.potsdamDocCard}
              >
                <div className={styles.potsdamDocInfo}>
                  <span className={styles.potsdamDocName}>Edital DERI 85 de 2026 em PDF</span>
                  <span className={styles.potsdamDocDesc}>Vagas e normas de inscrição para a Universidade de Potsdam</span>
                </div>
                <ExternalLink size={16} className={styles.potsdamIcon} />
              </a>

              <a
                href="https://www.internationaloffice.unicamp.br/wp-content/uploads/sites/26/2026/09/Factsheet_UP_2026-27.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.potsdamDocCard}
              >
                <div className={styles.potsdamDocInfo}>
                  <span className={styles.potsdamDocName}>Factsheet Oficial UP 2026 e 2027</span>
                  <span className={styles.potsdamDocDesc}>Prazos de nomination, alojamento, vistos e calendário semestral</span>
                </div>
                <ExternalLink size={16} className={styles.potsdamIcon} />
              </a>
            </div>
          </div>

          {/* Subtópico 4: Modalidades de Bolsas e Financiamento */}
          <div id="intercambio-bolsas" style={{ marginTop: '2.5rem' }}>
            <h3 className={styles.categoryTitle}>
              <Globe size={18} />
              Modalidades de Bolsas e Auxílios Financeiros de Intercâmbio
            </h3>
            <p className={styles.ruleText} style={{ marginBottom: '1.25rem' }}>
              Mesmo em conjunturas com menor disponibilidade de recursos internos, a DERI oferece canais com bolsas de manutenção e benefícios expressivos:
            </p>

            <div className={styles.rulesGrid}>
              <div className={styles.ruleCard}>
                <h3 className={styles.ruleTitle}>Bolsas Santander de Mobilidade Internacional</h3>
                <p className={styles.ruleText}>
                  Editais anuais concorridos promovidos em parceria com o Santander Universidades, como o Santander Graduação e Top Espanha. Concedem auxílio financeiro direto em dinheiro e passagens para alunos com bom histórico acadêmico realizarem intercâmbio de um semestre ou cursos intensivos de idioma e cultura.
                </p>
              </div>

              <div className={styles.ruleCard}>
                <h3 className={styles.ruleTitle}>Programa Erasmus Mais com a Europa</h3>
                <p className={styles.ruleText}>
                  Editais vinculados a fundos da União Europeia em parceria com universidades de Portugal, Espanha, França e Alemanha. As bolsas oferecem repasses mensais em euros para custeio de moradia e alimentação, além de isenção total das taxas escolares na instituição europeia.
                </p>
              </div>

              <div className={styles.ruleCard}>
                <h3 className={styles.ruleTitle}>Rede AUGM: Mobilidade na América Latina</h3>
                <p className={styles.ruleText}>
                  O Programa Escala Estudantil da Associação de Universidades do Grupo Montevidéu reúne universidades de destaque na Argentina, Uruguai, Chile, Paraguai e Bolívia. A universidade receptora assume o compromisso de garantir acomodação e alimentação gratuitas ao estudante durante todo o intercâmbio.
                </p>
              </div>

              <div className={styles.ruleCard}>
                <h3 className={styles.ruleTitle}>Acordos Bilaterais com Isenção de Mensalidades</h3>
                <p className={styles.ruleText}>
                  A Unicamp mantém centenas de convênios diretos com universidades na América do Norte, Europa e Ásia. Mesmo nos editais sem ajuda de custo mensal, o estudante fica totalmente isento das mensalidades acadêmicas que costumam custar milhares de dólares por período no exterior.
                </p>
              </div>
            </div>
          </div>

          {/* Links Oficiais para Editais e Portal DERI */}
          <div className={styles.gradeLinkBox} style={{ marginTop: '2rem' }}>
            <div>
              <span className={styles.gradeLinkTitle}>Consulta de Editais Abertos de Intercâmbio na DERI</span>
              <span className={styles.gradeLinkDesc}>Acesse a lista atualizada de editais de mobilidade internacional com inscrições em andamento</span>
            </div>
            <a
              href="https://www.internationaloffice.unicamp.br/intercambio/editais/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.gradeButton}
              aria-label="Consultar editais abertos na DERI em nova janela"
            >
              <span>Ver Editais Abertos</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>

          <div className={styles.gradeLinkBox} style={{ marginTop: '1rem' }}>
            <div>
              <span className={styles.gradeLinkTitle}>Portal Oficial da Diretoria Executiva de Relações Internacionais DERI</span>
              <span className={styles.gradeLinkDesc}>Consulte os convênios vigentes, orientações de visto e boletins informativos da Diretoria</span>
            </div>
            <a
              href="https://www.internationaloffice.unicamp.br/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.gradeButton}
              aria-label="Acessar portal da DERI em nova janela"
            >
              <span>Acessar Portal DERI</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {journeyStage !== 'all' && hasSecondarySections && (
        <SecondarySectionsToggle
          isOpen={secondaryToggleProps.isOpen}
          onToggle={secondaryToggleProps.onToggle}
          count={secondaryToggleProps.count}
          title="Demais Tópicos da Graduação"
          subtitle="Conteúdos acadêmicos voltados para outros momentos do curso"
        />
      )}
        </div>
      </div>
    </div>
  );
}
