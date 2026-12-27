'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { BookOpen, ChevronDown, ExternalLink, HelpCircle, Info, Layers, Calendar } from 'lucide-react';
import { useStudentProfile } from '@/contexts/StudentProfileContext';
import { getCourse, type CampusId, type CourseId } from '@/data/courses';
import {
  CURRICULA_LIST,
  formatEntryYears,
  formatSubjectVector,
  getCourseCurriculum,
  getLatestCurriculumVersion,
  getSubjectVectorEntries,
  hasCourseCurriculum,
  inferDefaultVersionId,
  type CurriculumCourseId,
  type CurriculumSubject,
  type SubjectVector,
} from '@/data/curricula';
import { fillTemplate } from '@/content/template';
import text from '@/content/ui/curriculumGrids.json';
import styles from './CurriculumGrids.module.scss';

export interface CurriculumGridsProps {
  courseId?: CourseId;
}

function getSubjectScheduleUrl(code: string, semesterNumber: number, unit: string): string {
  const currentYear = new Date().getFullYear();
  const semesterPeriod = semesterNumber % 2 === 1 ? 1 : 2;

  if (code.startsWith('ELET') || code.startsWith('UNIV')) {
    return fillTemplate(text.catalog.general, { ano: currentYear, periodo: semesterPeriod });
  }

  return fillTemplate(text.catalog.subject, {
    ano: currentYear,
    periodo: semesterPeriod,
    unidade: unit,
    codigo: code,
  });
}

function getTagClass(type: CurriculumSubject['tipo']): string | null {
  switch (type) {
    case 'eletiva':
      return styles.eletiva;
    case 'extensao':
      return styles.extensao;
    case 'pratica':
      return styles.pratica;
    case 'tcc':
      return styles.tcc;
    case 'estagio':
      return styles.estagio;
    default:
      return null;
  }
}

function VectorWithPopover({ vector, tooltipId }: { vector: SubjectVector; tooltipId: string }) {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const entries = getSubjectVectorEntries(vector);
  const isVisible = open || pinned;

  return (
    <div
      className={styles.vectorWrap}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setOpen(false);
          setPinned(false);
        }
      }}
    >
      <button
        type="button"
        className={styles.vectorTrigger}
        aria-label={text.details.vectorHelpAriaLabel}
        aria-expanded={isVisible}
        aria-describedby={isVisible ? tooltipId : undefined}
        onFocus={() => setOpen(true)}
        onClick={() => setPinned((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            setOpen(false);
            setPinned(false);
          }
        }}
      >
        <span className={styles.monoValue}>{formatSubjectVector(vector)}</span>
        <HelpCircle size={13} aria-hidden="true" className={styles.vectorHelpIcon} />
      </button>

      {isVisible && (
        <div id={tooltipId} role="tooltip" className={styles.vectorPopover}>
          <p className={styles.vectorPopoverTitle}>{text.details.vectorLegendTitle}</p>
          <p className={styles.vectorPopoverIntro}>{text.details.vectorLegendIntro}</p>
          <ul className={styles.vectorLegendList}>
            {entries.map((entry) => {
              const meta = text.details.vectorLegend[entry.key];
              return (
                <li
                  key={entry.key}
                  className={`${styles.vectorLegendItem} ${entry.hours > 0 ? styles.vectorLegendActive : ''}`}
                >
                  <span className={styles.vectorLegendCode}>{entry.key}</span>
                  <div className={styles.vectorLegendBody}>
                    <span className={styles.vectorLegendHeading}>
                      <strong>{meta.label}</strong>
                      <span className={styles.vectorLegendHours}>
                        {fillTemplate(text.details.vectorHours, { horas: entry.hours })}
                      </span>
                    </span>
                    <span className={styles.vectorLegendDesc}>{meta.description}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

export function CurriculumGrids({ courseId }: CurriculumGridsProps) {
  const { profile } = useStudentProfile();
  const lockedCourse: CurriculumCourseId | null = hasCourseCurriculum(courseId) ? courseId : null;

  const initialCourse: CurriculumCourseId = lockedCourse
    ?? (hasCourseCurriculum(profile.course) ? profile.course : 'bsi');

  const [selectedCampus, setSelectedCampus] = useState<CampusId>(() =>
    getCourse(initialCourse).campus
  );
  const [selectedCourse, setSelectedCourse] = useState<CurriculumCourseId>(initialCourse);
  const [selectedVersionId, setSelectedVersionId] = useState<string>(() => {
    const curriculum = getCourseCurriculum(initialCourse);
    const matchesProfile = profile.course === initialCourse;
    return matchesProfile
      ? inferDefaultVersionId(curriculum, profile.year)
      : getLatestCurriculumVersion(curriculum).id;
  });
  const [selectedEnfaseId, setSelectedEnfaseId] = useState<string>('comum');
  const [expandedKeys, setExpandedKeys] = useState<Record<string, boolean>>({});

  // Sincroniza quando o componente tem curso fixo ou quando o perfil salvo muda
  useEffect(() => {
    if (lockedCourse) {
      setSelectedCourse(lockedCourse);
      setSelectedCampus(getCourse(lockedCourse).campus);
      return;
    }
    if (hasCourseCurriculum(profile.course)) {
      setSelectedCourse(profile.course);
      setSelectedCampus(getCourse(profile.course).campus);
    }
  }, [lockedCourse, profile.course]);

  const visibleCurricula = useMemo(
    () => CURRICULA_LIST.filter((item) => getCourse(item.id).campus === selectedCampus),
    [selectedCampus]
  );

  const curriculum = getCourseCurriculum(selectedCourse);

  // Versoes ordenadas da mais recente para a mais antiga para leitura imediata
  const versionsDesc = useMemo(() => [...curriculum.versoes].reverse(), [curriculum]);

  // Ao trocar de curso ou de ano no perfil, ajusta a versao padrao mais provavel
  useEffect(() => {
    const matchesProfile = profile.course === selectedCourse;
    const nextVersionId = matchesProfile
      ? inferDefaultVersionId(curriculum, profile.year)
      : getLatestCurriculumVersion(curriculum).id;
    setSelectedVersionId(nextVersionId);
    setSelectedEnfaseId('comum');
    setExpandedKeys({});
  }, [curriculum, selectedCourse, profile.course, profile.year]);

  const activeVersion =
    curriculum.versoes.find((v) => v.id === selectedVersionId) ?? getLatestCurriculumVersion(curriculum);

  const activeEnfase =
    activeVersion.enfases && selectedEnfaseId !== 'comum'
      ? activeVersion.enfases.find((e) => e.id === selectedEnfaseId) ?? null
      : null;

  const activeSemesters = activeEnfase ? activeEnfase.semestres : activeVersion.semestres;
  const activeTotalCredits = activeEnfase
    ? activeEnfase.creditosTotais
    : activeVersion.enfases
      ? activeVersion.semestres.reduce((acc, s) => acc + s.totalCreditos, 0)
      : activeVersion.integralizacao.creditosTotais;
  const activeTotalHours = activeEnfase
    ? activeEnfase.creditosTotais * 15
    : activeVersion.enfases
      ? activeTotalCredits * 15
      : activeVersion.integralizacao.cargaHorariaTotalHoras;

  const handleSelectCampus = (nextCampus: CampusId) => {
    setSelectedCampus(nextCampus);
    const campusCourses = CURRICULA_LIST.filter((item) => getCourse(item.id).campus === nextCampus);
    if (campusCourses.length > 0 && !campusCourses.some((item) => item.id === selectedCourse)) {
      const profileMatch =
        hasCourseCurriculum(profile.course) && getCourse(profile.course).campus === nextCampus
          ? profile.course
          : campusCourses[0].id;
      setSelectedCourse(profileMatch);
    }
  };

  const handleSelectCourse = (nextCourse: CurriculumCourseId) => {
    setSelectedCourse(nextCourse);
  };

  const handleSelectVersion = (versionId: string) => {
    setSelectedVersionId(versionId);
    setSelectedEnfaseId('comum');
    setExpandedKeys({});
  };

  const toggleSubject = (key: string) => {
    setExpandedKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const showFcaNotice = !lockedCourse && Boolean(profile.course) && !hasCourseCurriculum(profile.course);
  const fcaCourseName = showFcaNotice && profile.course ? getCourse(profile.course).name : '';

  const headingTitle = lockedCourse
    ? fillTemplate(text.fixedCourseTitle, { curso: curriculum.nome })
    : text.title;

  const entryYearsLabel = formatEntryYears(activeVersion.anosIngresso);

  return (
    <div className={styles.wrapper}>
      <div className={styles.headerArea}>
        <div className={styles.headerBadge}>
          <BookOpen size={15} aria-hidden="true" />
          <span>{text.badge}</span>
        </div>
        <h2 className={styles.title}>{headingTitle}</h2>
        <p className={styles.subtitle}>{text.subtitle}</p>
      </div>

      {/* Aviso discreto quando o perfil salvo pertence a um curso da FCA sem grade cadastrada */}
      {showFcaNotice && (
        <div className={styles.fcaNotice} role="status">
          <div className={styles.fcaNoticeIcon}>
            <Info size={18} aria-hidden="true" />
          </div>
          <div className={styles.fcaNoticeBody}>
            <strong className={styles.fcaNoticeTitle}>
              {fillTemplate(text.fcaNoticeTitle, { curso: fcaCourseName })}
            </strong>
            <p className={styles.fcaNoticeDesc}>{text.fcaNoticeDescription}</p>
            <a
              href={text.fcaNoticeHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.fcaNoticeLink}
            >
              <span>{text.fcaNoticeLinkLabel}</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      {/* Seletor de Unidade e Curso, oculto quando a grade esta fixada em uma pagina /cursos/<slug> */}
      {!lockedCourse && (
        <div className={styles.courseSelectors}>
          <div
            className={styles.campusTabs}
            role="group"
            aria-label={text.campusSelectorAriaLabel}
          >
            {(['ft', 'fca'] as const).map((campus) => {
              const isSelected = selectedCampus === campus;
              return (
                <button
                  key={campus}
                  type="button"
                  aria-pressed={isSelected}
                  className={`${styles.campusTab} ${isSelected ? styles.campusTabActive : ''}`}
                  onClick={() => handleSelectCampus(campus)}
                >
                  {text.campusLabels[campus]}
                </button>
              );
            })}
          </div>
          <div className={styles.tabButtons} role="tablist" aria-label={text.tabsAriaLabel}>
            {visibleCurricula.map((item) => {
              const isActive = selectedCourse === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`${styles.tabBtn} ${isActive ? styles.activeTab : ''}`}
                  onClick={() => handleSelectCourse(item.id)}
                >
                  <span className={styles.tabShort}>{item.sigla}</span>
                  <span className={styles.tabMeta}>{item.turno}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Seletor de Catalogo por Ano de Ingresso */}
      <div className={styles.controlsBar}>
        <div className={styles.controlGroup}>
          <span className={styles.controlLabel}>
            <Calendar size={14} aria-hidden="true" />
            {versionsDesc.length > 1 ? text.versionSelectorLabel : text.versionSingleLabel}
          </span>
          <div
            className={styles.chipRow}
            role="group"
            aria-label={text.versionSelectorAriaLabel}
          >
            {versionsDesc.map((ver) => {
              const isSelected = ver.id === activeVersion.id;
              return (
                <button
                  key={ver.id}
                  type="button"
                  aria-pressed={isSelected}
                  className={`${styles.chipBtn} ${isSelected ? styles.chipActive : ''}`}
                  onClick={() => handleSelectVersion(ver.id)}
                >
                  <span className={styles.chipPrimary}>{formatEntryYears(ver.anosIngresso)}</span>
                  <span className={styles.chipSecondary}>
                    {fillTemplate(text.versionTabMeta, {
                      semestres: ver.integralizacao.duracaoSugeridaSemestres,
                      creditos: ver.integralizacao.creditosTotais,
                    })}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Seletor de Enfase quando o curso possui trilhas oficiais na DAC, como IACD */}
        {activeVersion.enfases && activeVersion.enfases.length > 0 && (
          <div className={styles.controlGroup}>
            <span className={styles.controlLabel}>
              <Layers size={14} aria-hidden="true" />
              {text.enfaseSelectorLabel}
            </span>
            <div
              className={styles.chipRow}
              role="group"
              aria-label={text.enfaseSelectorAriaLabel}
            >
              <button
                type="button"
                aria-pressed={selectedEnfaseId === 'comum'}
                className={`${styles.chipBtn} ${selectedEnfaseId === 'comum' ? styles.chipActive : ''}`}
                onClick={() => {
                  setSelectedEnfaseId('comum');
                  setExpandedKeys({});
                }}
              >
                <span className={styles.chipPrimary}>
                  {fillTemplate(text.enfaseCommonLabel, {
                    creditos: activeVersion.semestres.reduce((acc, s) => acc + s.totalCreditos, 0),
                  })}
                </span>
              </button>
              {activeVersion.enfases.map((enf) => {
                const isSelected = selectedEnfaseId === enf.id;
                return (
                  <button
                    key={enf.id}
                    type="button"
                    aria-pressed={isSelected}
                    className={`${styles.chipBtn} ${isSelected ? styles.chipActive : ''}`}
                    onClick={() => {
                      setSelectedEnfaseId(enf.id);
                      setExpandedKeys({});
                    }}
                  >
                    <span className={styles.chipPrimary}>{enf.nome}</span>
                    <span className={styles.chipSecondary}>{enf.creditosTotais} cr</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Barra de resumo do catalogo ativo */}
      <div className={styles.summaryCard}>
        <div className={styles.summaryTop}>
          <div className={styles.summaryTitleBlock}>
            <h3 className={styles.summaryCourseTitle}>
              {curriculum.nome} · {entryYearsLabel}
            </h3>
            <p className={styles.summaryPpc}>{activeVersion.titulo}</p>
          </div>
          <a
            href={activeVersion.urlCatalogoDac}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.dacCatalogBtn}
          >
            <span>{fillTemplate(text.summary.dacLinkLabel, { ano: activeVersion.anoReferenciaDac })}</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        </div>

        <dl className={styles.summaryMetrics}>
          <div className={styles.metricItem}>
            <dt>{text.summary.shift}</dt>
            <dd>{curriculum.turno}</dd>
          </div>
          <div className={styles.metricItem}>
            <dt>{text.summary.duration}</dt>
            <dd>
              {fillTemplate(text.summary.durationValue, {
                sugerida: activeVersion.integralizacao.duracaoSugeridaSemestres,
                maxima: activeVersion.integralizacao.prazoMaximoSemestres,
              })}
            </dd>
          </div>
          <div className={styles.metricItem}>
            <dt>{text.summary.workload}</dt>
            <dd>
              {fillTemplate(text.summary.workloadValue, {
                creditos: activeTotalCredits,
                horas: activeTotalHours,
              })}
            </dd>
          </div>
          <div className={styles.metricItem}>
            <dt>{text.summary.extension}</dt>
            <dd>
              {activeVersion.integralizacao.creditosExtensao > 0
                ? fillTemplate(text.summary.extensionValue, {
                    creditos: activeVersion.integralizacao.creditosExtensao,
                    horas: activeVersion.integralizacao.cargaHorariaExtensaoHoras,
                  })
                : text.summary.extensionNone}
            </dd>
          </div>
          <div className={styles.metricItem}>
            <dt>{text.summary.semesterLimit}</dt>
            <dd>
              {fillTemplate(text.summary.semesterLimitValue, {
                limite: activeVersion.integralizacao.limiteCreditosSemestre,
              })}
            </dd>
          </div>
        </dl>

        {activeVersion.diferencasEmRelacaoAnterior && (
          <p className={styles.diffBanner}>
            <strong>{text.diffLabel}</strong> {activeVersion.diferencasEmRelacaoAnterior.resumo}
          </p>
        )}
      </div>

      {/* Grid de Semestres */}
      <div className={styles.semestersGrid}>
        {activeSemesters.map((semester) => (
          <div key={`${activeVersion.id}-${selectedEnfaseId}-${semester.numero}`} className={styles.semesterCard}>
            <div className={styles.semesterHeader}>
              <h3 className={styles.semesterTitle}>{semester.rotulo}</h3>
              <span className={styles.creditsBadge}>
                {fillTemplate(text.semesterCredits, { creditos: semester.totalCreditos })}
              </span>
            </div>

            <ul className={styles.subjectsList}>
              {semester.disciplinas.map((sub, idx) => {
                const rowKey = `${activeVersion.id}-${selectedEnfaseId}-${semester.numero}-${sub.codigo}-${idx}`;
                const panelId = `disc-panel-${rowKey}`;
                const isExpanded = Boolean(expandedKeys[rowKey]);
                const tagClass = getTagClass(sub.tipo);
                const scheduleUrl = getSubjectScheduleUrl(sub.codigo, semester.numero, curriculum.unidade);

                return (
                  <li
                    key={rowKey}
                    className={`${styles.subjectRow} ${isExpanded ? styles.subjectExpanded : ''}`}
                  >
                    <button
                      type="button"
                      className={styles.subjectTrigger}
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      aria-label={fillTemplate(
                        isExpanded ? text.collapseAriaLabel : text.expandAriaLabel,
                        { codigo: sub.codigo }
                      )}
                      onClick={() => toggleSubject(rowKey)}
                    >
                      <div className={styles.subjectInfo}>
                        <span className={styles.subjectCode}>{sub.codigo}</span>
                        <span className={styles.subjectName} title={sub.nome}>
                          {sub.nome}
                        </span>
                      </div>

                      <div className={styles.subjectMeta}>
                        {tagClass && (
                          <span className={`${styles.typeTag} ${tagClass}`}>
                            {text.types[sub.tipo]}
                          </span>
                        )}
                        <span className={styles.subjectCredits}>
                          {fillTemplate(text.subjectCredits, { creditos: sub.creditos })}
                        </span>
                        <ChevronDown
                          size={14}
                          aria-hidden="true"
                          className={`${styles.chevronIcon} ${isExpanded ? styles.chevronOpen : ''}`}
                        />
                      </div>
                    </button>

                    {isExpanded && (
                      <div id={panelId} className={styles.subjectDetails}>
                        <p className={styles.subjectSyllabus}>
                          <strong>{text.details.syllabus}:</strong> {sub.resumoEmenta}
                        </p>

                        <dl className={styles.detailGrid}>
                          <div>
                            <dt>{text.details.prerequisites}</dt>
                            <dd>
                              {sub.preRequisitos.length > 0
                                ? sub.preRequisitos.join(' ou ')
                                : text.details.noPrerequisites}
                            </dd>
                          </div>
                          <div>
                            <dt>{text.details.vector}</dt>
                            <dd>
                              <VectorWithPopover vector={sub.vetor} tooltipId={`vector-tip-${rowKey}`} />
                            </dd>
                          </div>
                          <div>
                            <dt>{text.details.axis}</dt>
                            <dd>{sub.eixo}</dd>
                          </div>
                          <div>
                            <dt>{text.details.offering}</dt>
                            <dd>{sub.oferecimento}</dd>
                          </div>
                          {sub.creditosExtensao > 0 && (
                            <div>
                              <dt>{text.details.extensionCredits}</dt>
                              <dd>
                                {fillTemplate(text.details.extensionCreditsValue, {
                                  creditos: sub.creditosExtensao,
                                })}
                              </dd>
                            </div>
                          )}
                        </dl>

                        <div className={styles.detailActions}>
                          <a
                            href={scheduleUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.detailLink}
                          >
                            <span>{text.details.scheduleLink}</span>
                            <ExternalLink size={12} aria-hidden="true" />
                          </a>
                          <a
                            href={sub.urlDac}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.detailLinkSecondary}
                          >
                            <span>{text.details.catalogLink}</span>
                            <ExternalLink size={12} aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Callout dinamico com regras do curso e blocos de eletivas da versao */}
      <div className={styles.curriculumCallout}>
        <h4>
          {fillTemplate(text.rulesTitle, {
            sigla: curriculum.sigla,
            turmas: entryYearsLabel,
          })}
        </h4>
        <p>{text.rulesSubtitle}</p>
        <ul>
          <li>
            <strong>{text.rulesLabels.estagio}:</strong> {curriculum.informacoesGerais.estagio}
          </li>
          <li>
            <strong>{text.rulesLabels.tcc}:</strong> {curriculum.informacoesGerais.tcc}
          </li>
          <li>
            <strong>{text.rulesLabels.extensao}:</strong> {curriculum.informacoesGerais.extensao}
          </li>
          <li>
            <strong>{text.rulesLabels.eletivas}:</strong> {curriculum.informacoesGerais.eletivas}
          </li>
          <li>
            <strong>{text.rulesLabels.atividadesComplementares}:</strong>{' '}
            {curriculum.informacoesGerais.atividadesComplementares}
          </li>
        </ul>

        {activeVersion.regrasEletivas.length > 0 && (
          <div className={styles.electiveBlocks}>
            <h5>
              {fillTemplate(text.electiveBlocksTitle, { ano: activeVersion.anoReferenciaDac })}
            </h5>
            <ul>
              {activeVersion.regrasEletivas.map((block) => (
                <li key={block.bloco}>
                  <strong>{block.bloco}:</strong> {block.regra}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
