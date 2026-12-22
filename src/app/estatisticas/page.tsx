'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Users,
  Eye,
  Clock,
  Smartphone,
  Monitor,
  Flame,
  HelpCircle,
  Compass
} from 'lucide-react';
import { PesquisaAggregates } from '@/lib/pesquisa';

import styles from './estatisticas.module.scss';
import text from '@/content/ui/estatisticas.json';
import { fillTemplate } from '@/content/template';

interface TimeSeriesPoint {
  label: string;
  views: number;
  visitors: number;
}

interface TimeSeriesPeriod {
  label: string;
  totalViews: number;
  visitors: number;
  avgDwellSeconds: number;
  interactionRatePct: number;
  chart: TimeSeriesPoint[];
}

interface StatsResponse {
  metrics: {
    totalViews: number;
    estimatedVisitors: number;
    avgDwellSeconds: number;
    interactionRatePct: number;
    liveVisitors?: number;
    todayVisitors?: number;
    totalHistory?: number;
  };
  timeSeries?: {
    '24h': TimeSeriesPeriod;
    '7d': TimeSeriesPeriod;
    '30d': TimeSeriesPeriod;
    '6m': TimeSeriesPeriod;
    '1y': TimeSeriesPeriod;
  };
  devices: {
    mobilePct: number;
    desktopPct: number;
  };
  topTopics: Array<{
    title: string;
    views: number;
    avgDwellSeconds: number;
    interactions: number;
  }>;
  popularRoutes: Array<{
    route: string;
    count: number;
  }>;
  pesquisa: PesquisaAggregates;
}



type PeriodKey = '24h' | '7d' | '30d' | '6m' | '1y';

const TIME_PERIODS = text.periods.items as Array<{ key: PeriodKey; label: string }>;
const fallback = text.fallback;

export default function EstatisticasPage() {
  const [data, setData] = useState<StatsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodKey>('24h');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/estatisticas');
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch {
      // Falha silenciosa com dados padrao
    } finally {
      setLoading(false);
    }
  };

  const currentPeriod = data?.timeSeries?.[selectedPeriod];
  const displayViews = currentPeriod?.totalViews ?? data?.metrics.totalViews ?? fallback.totalViews;
  const displayVisitors = currentPeriod?.visitors ?? data?.metrics.estimatedVisitors ?? fallback.visitors;
  const displayDwell = currentPeriod?.avgDwellSeconds ?? data?.metrics.avgDwellSeconds ?? fallback.avgDwellSeconds;
  const displayInteraction = currentPeriod?.interactionRatePct ?? data?.metrics.interactionRatePct ?? fallback.interactionRatePct;

  const chartPoints = currentPeriod?.chart ?? fallback.chart;

  const mobilePct = data?.devices.mobilePct ?? fallback.mobilePct;
  const desktopPct = data?.devices.desktopPct ?? fallback.desktopPct;

  const maxVal = Math.max(1, ...chartPoints.map((p) => Math.max(p.views, p.visitors)));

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
            <BarChart3 size={16} />
            <span>{text.header.badge}</span>
          </div>

          <h1 className={styles.pageTitle}>
            {text.header.title}
          </h1>

          <p className={styles.pageDescription}>
            {text.header.description}
          </p>
        </motion.div>
      </section>

      {/* Seletor de Período Temporal */}
      <div className={styles.periodTabs} role="tablist" aria-label={text.periods.ariaLabel}>
        {TIME_PERIODS.map((period) => (
          <button
            key={period.key}
            type="button"
            role="tab"
            aria-selected={selectedPeriod === period.key}
            className={`${styles.periodTab} ${selectedPeriod === period.key ? styles.active : ''}`}
            onClick={() => setSelectedPeriod(period.key)}
          >
            {period.label}
          </button>
        ))}
      </div>

      {/* Grid de Métricas Principais */}
      <section id="metricas-audiencia" className={styles.metricsGrid}>
        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span className={styles.metricLabel}>{text.metrics.views.label}</span>
            <div className={styles.metricIconWrap}>
              <Eye size={18} />
            </div>
          </div>
          <span className={styles.metricValue}>
            {loading ? text.loading : displayViews.toLocaleString('pt-BR')}
          </span>
          <span className={styles.metricHelper}>{text.metrics.views.helper}</span>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span className={styles.metricLabel}>{text.metrics.visitors.label}</span>
            <div className={styles.metricIconWrap}>
              <Users size={18} />
            </div>
          </div>
          <span className={styles.metricValue}>
            {loading ? text.loading : displayVisitors.toLocaleString('pt-BR')}
          </span>
          <span className={styles.metricHelper}>{text.metrics.visitors.helper}</span>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span className={styles.metricLabel}>{text.metrics.dwell.label}</span>
            <div className={styles.metricIconWrap}>
              <Clock size={18} />
            </div>
          </div>
          <span className={styles.metricValue}>
            {loading ? text.loading : fillTemplate(text.metrics.dwell.value, { valor: displayDwell })}
          </span>
          <span className={styles.metricHelper}>{text.metrics.dwell.helper}</span>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span className={styles.metricLabel}>{text.metrics.interaction.label}</span>
            <div className={styles.metricIconWrap}>
              <Flame size={18} />
            </div>
          </div>
          <span className={styles.metricValue}>
            {loading ? text.loading : fillTemplate(text.metrics.interaction.value, { valor: displayInteraction })}
          </span>
          <span className={styles.metricHelper}>{text.metrics.interaction.helper}</span>
        </div>
      </section>

      {/* Gráfico de Evolução da Audiência */}
      <section className={styles.chartCard} aria-label={text.chart.ariaLabel}>
        <div className={styles.chartHeader}>
          <div className={styles.chartTitleGroup}>
            <h2 className={styles.chartTitle}>
              <BarChart3 size={20} aria-hidden="true" />
              <span>{fillTemplate(text.chart.title, { periodo: TIME_PERIODS.find((p) => p.key === selectedPeriod)?.label ?? '' })}</span>
            </h2>
            <p className={styles.chartSubtitle}>
              {text.chart.subtitle}
            </p>
          </div>
          <div className={styles.chartLegend}>
            <div className={styles.legendItem}>
              <span className={styles.legendSquareViews} aria-hidden="true" />
              <span>{text.chart.legendViews}</span>
            </div>
            <div className={styles.legendItem}>
              <span className={styles.legendSquareVisitors} aria-hidden="true" />
              <span>{text.chart.legendVisitors}</span>
            </div>
          </div>
        </div>

        <div className={styles.chartPlotArea}>
          {chartPoints.map((point, index) => {
            const viewsHeightPct = Math.round((point.views / maxVal) * 100);
            const visitorsHeightPct = Math.round((point.visitors / maxVal) * 100);

            return (
              <div
                key={index}
                className={styles.chartBarGroup}
                title={fillTemplate(text.chart.barTitle, { rotulo: point.label, visualizacoes: point.views, visitantes: point.visitors })}
              >
                <div className={styles.barPair}>
                  <div
                    className={styles.barColViews}
                    style={{ height: `${Math.max(6, viewsHeightPct)}%` }}
                  />
                  <div
                    className={styles.barColVisitors}
                    style={{ height: `${Math.max(6, visitorsHeightPct)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className={styles.chartAxisLabels}>
          {chartPoints.map((point, index) => (
            <span key={index} className={styles.axisLabelItem}>
              {point.label}
            </span>
          ))}
        </div>
      </section>

      {/* Dispositivos e Tópicos Populares */}
      <section className={styles.twoColumnSection}>
        {/* Distribuição por Dispositivo */}
        <div className={styles.blockCard}>
          <div className={styles.cardHeader}>
            <Smartphone size={22} className={styles.headerIcon} />
            <div>
              <h2 className={styles.cardTitle}>{text.devices.title}</h2>
              <p className={styles.cardSubtitle}>
                {text.devices.subtitle}
              </p>
            </div>
          </div>

          <div className={styles.distributionBarContainer}>
            <div className={styles.distributionBar}>
              <div
                className={styles.mobileSegment}
                style={{ width: `${mobilePct}%` }}
                title={fillTemplate(text.devices.mobileTitle, { pct: mobilePct })}
              />
              <div
                className={styles.desktopSegment}
                style={{ width: `${desktopPct}%` }}
                title={fillTemplate(text.devices.desktopTitle, { pct: desktopPct })}
              />
            </div>

            <div className={styles.distributionLegend}>
              <div className={styles.legendItem}>
                <span className={`${styles.legendDot} ${styles.green}`} />
                <span>{text.devices.mobileLegend} <strong>{mobilePct}%</strong></span>
              </div>
              <div className={styles.legendItem}>
                <span className={`${styles.legendDot} ${styles.blue}`} />
                <span>{text.devices.desktopLegend} <strong>{desktopPct}%</strong></span>
              </div>
            </div>
          </div>

          <p className={styles.cardSubtitle} style={{ marginTop: 'auto', paddingTop: '1rem', fontStyle: 'italic' }}>
            {text.devices.note}
          </p>
        </div>

        {/* Tópicos em Destaque */}
        <div className={styles.blockCard}>
          <div className={styles.cardHeader}>
            <Flame size={22} className={styles.headerIcon} />
            <div>
              <h2 className={styles.cardTitle}>{text.topTopics.title}</h2>
              <p className={styles.cardSubtitle}>
                {text.topTopics.subtitle}
              </p>
            </div>
          </div>

          <div className={styles.topList}>
            {(data?.topTopics ?? fallback.topTopics).slice(0, 5).map((topic, idx) => (
              <div key={idx} className={styles.topListItem}>
                <span className={styles.topListRank}>{fillTemplate(text.topTopics.rank, { posicao: idx + 1 })}</span>
                <span className={styles.topListTitle}>{topic.title}</span>
                <span className={styles.topListMeta}>{fillTemplate(text.topTopics.views, { acessos: topic.views })}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modulo de Indicadores da Comunidade Discente */}
      <section id="termometro-discente" className={styles.surveySection}>
        <div className={styles.cardHeader}>
          <Compass size={24} className={styles.headerIcon} />
          <div>
            <h2 className={styles.cardTitle}>{text.survey.title}</h2>
            <p className={styles.cardSubtitle}>
              {text.survey.subtitle}
            </p>
          </div>
        </div>

        {/* Exibicao dos Percentuais Consolidados Observados */}
        <div style={{ marginTop: '1.5rem' }}>
          <h3 className={styles.cardTitle} style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>
            {text.survey.resultsTitle}
          </h3>
          <p className={styles.cardSubtitle} style={{ marginBottom: '1.5rem' }}>
            {fillTemplate(text.survey.total, { total: data?.pesquisa.totalVotos ?? fallback.totalVotos })}
          </p>

          <div className={styles.surveyResultsGrid}>
            {/* Momento no Curso */}
            <div className={styles.surveyResultCard}>
              <span className={styles.surveyResultTitle}>{text.survey.momento}</span>
              {data?.pesquisa.momentoCurso && Object.entries(data.pesquisa.momentoCurso).map(([k, item]) => (
                <div key={k} className={styles.resultBarWrapper}>
                  <div className={styles.resultBarLabelRow}>
                    <span>{item.label}</span>
                    <strong>{item.pct}%</strong>
                  </div>
                  <div className={styles.resultBarOuter}>
                    <div className={styles.resultBarInner} style={{ width: `${item.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Maior Desafio */}
            <div className={styles.surveyResultCard}>
              <span className={styles.surveyResultTitle}>{text.survey.desafio}</span>
              {data?.pesquisa.maiorDesafio && Object.entries(data.pesquisa.maiorDesafio).map(([k, item]) => (
                <div key={k} className={styles.resultBarWrapper}>
                  <div className={styles.resultBarLabelRow}>
                    <span>{item.label}</span>
                    <strong>{item.pct}%</strong>
                  </div>
                  <div className={styles.resultBarOuter}>
                    <div className={styles.resultBarInner} style={{ width: `${item.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Objetivo de Carreira */}
            <div className={styles.surveyResultCard}>
              <span className={styles.surveyResultTitle}>{text.survey.objetivo}</span>
              {data?.pesquisa.objetivoCarreira && Object.entries(data.pesquisa.objetivoCarreira).map(([k, item]) => (
                <div key={k} className={styles.resultBarWrapper}>
                  <div className={styles.resultBarLabelRow}>
                    <span>{item.label}</span>
                    <strong>{item.pct}%</strong>
                  </div>
                  <div className={styles.resultBarOuter}>
                    <div className={styles.resultBarInner} style={{ width: `${item.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
