'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, ExternalLink } from 'lucide-react';
import { useStudentProfile } from '@/contexts/StudentProfileContext';
import { AudienceAxisBar } from '@/components/AudienceAxisBar/AudienceAxisBar';
import { getHomePage } from '@/content';
import { resolveIcon } from '@/content/icons';
import type { HomePageContent, JourneyStageKey } from '@/content/schema';
import styles from './page.module.scss';

const content = getHomePage();
const STAGES: JourneyStageKey[] = ['calouro', 'meio', 'formando'];

const heroActionClass = {
  primary: styles.primaryButton,
  secondary: styles.secondaryButton,
  tertiary: styles.tertiaryButton,
} as const;

function HeroAction({ action }: { action: HomePageContent['hero']['actions'][number] }) {
  const Icon = resolveIcon(action.icon);
  const children = (
    <>
      <span>{action.label}</span>
      <Icon size={18} />
    </>
  );
  // Ancoras da propria pagina usam link nativo para manter a rolagem
  return action.href.startsWith('#') ? (
    <a href={action.href} className={heroActionClass[action.variant]}>
      {children}
    </a>
  ) : (
    <Link href={action.href} className={heroActionClass[action.variant]}>
      {children}
    </Link>
  );
}

function ResourceAction({ action }: { action: HomePageContent['guide']['resources'][number]['action'] }) {
  if (action.kind === 'search') {
    return (
      <button
        type="button"
        onClick={() => {
          const event = new KeyboardEvent('keydown', { key: 'k', ctrlKey: true });
          window.dispatchEvent(event);
        }}
        className={styles.resourceAction}
        aria-label={action.ariaLabel}
      >
        <span>{action.label}</span>
        <ArrowRight size={14} aria-hidden="true" />
      </button>
    );
  }
  if (action.kind === 'link' && action.href) {
    return (
      <Link href={action.href} className={styles.resourceAction} aria-label={action.ariaLabel}>
        <span>{action.label}</span>
        <ArrowRight size={14} aria-hidden="true" />
      </Link>
    );
  }
  return (
    <span className={styles.resourceAction} style={{ cursor: 'default' }}>
      <span>{action.label}</span>
    </span>
  );
}

export default function HomePage() {
  const { hero, campusHighlight, guide, manifesto, pillars, quickAccess } = content;
  const { stageFilter } = guide;
  const GuideBadgeIcon = resolveIcon(guide.badge.icon);
  const HeroBadgeIcon = resolveIcon(hero.badge.icon);
  const ManifestoIcon = resolveIcon(manifesto.icon);
  const QuickIcon = resolveIcon(quickAccess.icon);

  const { profile } = useStudentProfile();
  const [selectedStage, setSelectedStage] = useState<JourneyStageKey>('calouro');

  useEffect(() => {
    if (profile.stage) {
      setSelectedStage(profile.stage);
    }
  }, [profile.stage]);

  const track = stageFilter.tracks[selectedStage];

  return (
    <div className={styles.container}>
      {/* Hero Section Institucional - Preenche a primeira dobra da tela junto com o Header */}
      <section className={styles.heroSection}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className={styles.heroContent}
        >
          <div className={styles.heroBadge}>
            <HeroBadgeIcon size={16} />
            <span>{hero.badge.label}</span>
          </div>

          <h1 className={styles.heroTitle}>{hero.title}</h1>

          <p className={styles.heroDescription}>{hero.description}</p>

          <div className={styles.heroActions}>
            {hero.actions.map((action) => (
              <HeroAction key={action.href} action={action} />
            ))}
          </div>
        </motion.div>

        <a href="#conteudo-portal" className={styles.scrollIndicator} aria-label={hero.scroll.ariaLabel}>
          <span>{hero.scroll.label}</span>
          <ChevronDown size={18} className={styles.scrollArrow} />
        </a>
      </section>

      {/* Barra de Eixo de Perfil de Publico em destaque no topo */}
      <section className={styles.audienceAxisSection}>
        <AudienceAxisBar />
      </section>

      <div id="conteudo-portal">
        {/* Banner Visual com Imagem Real da FT */}
        <section className={styles.campusHighlightSection}>
          <div className={styles.campusHighlightCard}>
            <div className={styles.campusImageWrapper}>
              <Image
                src={campusHighlight.image.src}
                alt={campusHighlight.image.alt}
                width={campusHighlight.image.width}
                height={campusHighlight.image.height}
                className={styles.campusImage}
              />
            </div>
            <div className={styles.campusHighlightContent}>
              <span className={styles.campusHighlightBadge}>{campusHighlight.badge}</span>
              <h2 className={styles.campusHighlightTitle}>{campusHighlight.title}</h2>
              <p className={styles.campusHighlightText}>{campusHighlight.text}</p>
              <div className={styles.campusLinks}>
                <Link href={campusHighlight.link.href} className={styles.campusTextLink}>
                  <span>{campusHighlight.link.label}</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Guia de Uso do Portal, Acessibilidade e Filtros de Jornada */}
        <section id={guide.id} className={styles.guideSection}>
          <div className={styles.guideCard}>
            <div className={styles.guideHeader}>
              <div className={styles.guideBadge}>
                <GuideBadgeIcon size={14} aria-hidden="true" />
                <span>{guide.badge.label}</span>
              </div>
              <h2 className={styles.guideTitle}>{guide.title}</h2>
              <p className={styles.guideSubtitle}>{guide.subtitle}</p>
            </div>

            {/* Ferramentas do Portal */}
            <div className={styles.resourcesGrid}>
              {guide.resources.map((resource) => {
                const Icon = resolveIcon(resource.icon);
                return (
                  <div key={resource.title} className={styles.resourceCard}>
                    <div className={styles.resourceIconBox}>
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <h3 className={styles.resourceTitle}>{resource.title}</h3>
                    <p className={styles.resourceDesc}>{resource.text}</p>
                    <ResourceAction action={resource.action} />
                  </div>
                );
              })}
            </div>

            {/* Seletor de Jornada Interativo */}
            <div className={styles.stageFilterBox}>
              <h3 className={styles.stageFilterTitle}>{stageFilter.title}</h3>
              <p className={styles.stageFilterSub}>{stageFilter.subtitle}</p>

              <div className={styles.stageTabList} role="tablist" aria-label={stageFilter.tabsAriaLabel}>
                {STAGES.map((stage) => (
                  <button
                    key={stage}
                    type="button"
                    role="tab"
                    aria-selected={selectedStage === stage}
                    onClick={() => setSelectedStage(stage)}
                    className={`${styles.stageTabBtn} ${selectedStage === stage ? styles.activeStage : ''}`}
                  >
                    <span>{stageFilter.tracks[stage].label}</span>
                  </button>
                ))}
              </div>

              <p className={styles.stageDescription}>{track.description}</p>

              <div className={styles.stageTopicsGrid}>
                {track.topics.map((topic) => (
                  <Link key={topic.href} href={topic.href} className={styles.stageTopicCard}>
                    <div>
                      <div className={styles.stageTopicHeader}>
                        <span className={styles.stageTopicTag}>{topic.tag}</span>
                      </div>
                      <h4 className={styles.stageTopicTitle}>{topic.title}</h4>
                      <p className={styles.stageTopicDesc}>{topic.text}</p>
                    </div>
                    <span className={styles.stageTopicAction}>
                      <span>{stageFilter.topicActionLabel}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>

              <div className={styles.stageCtaRow}>
                <Link href={track.cta.href} className={styles.stageCtaBtn}>
                  <span>{track.cta.label}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Manifesto e Propósito */}
        <section className={styles.manifestoSection}>
          <div className={styles.manifestoCard}>
            <div className={styles.manifestoIcon}>
              <ManifestoIcon size={28} />
            </div>
            <div className={styles.manifestoText}>
              <h2 className={styles.manifestoTitle}>{manifesto.title}</h2>
              <p className={styles.manifestoParagraph}>{manifesto.text}</p>
            </div>
          </div>
        </section>

        {/* Grid de Pilares Principais */}
        <section className={styles.pillarsSection}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>{pillars.title}</h2>
            <p className={styles.sectionSubtitle}>{pillars.subtitle}</p>
          </div>

          <div className={styles.pillarsGrid}>
            {pillars.items.map((pillar, index) => {
              const Icon = resolveIcon(pillar.icon);
              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.08 }}
                  className={styles.pillarCard}
                >
                  <div className={styles.pillarHeader}>
                    <span className={`${styles.pillarBadge} ${styles[pillar.tone]}`}>{pillar.badge}</span>
                    <div className={styles.pillarIconBox}>
                      <Icon size={20} />
                    </div>
                  </div>

                  <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                  <h4 className={styles.pillarSub}>{pillar.subtitle}</h4>
                  <p className={styles.pillarDesc}>{pillar.description}</p>

                  <Link href={pillar.href} className={styles.pillarLink}>
                    <span>{pillars.linkLabel}</span>
                    <ArrowRight size={16} />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Recursos e Acesso Rápido */}
        <section className={styles.quickAccessSection}>
          <div className={styles.quickCard}>
            <div className={styles.quickHeader}>
              <QuickIcon size={24} className={styles.quickIcon} />
              <div>
                <h3 className={styles.quickTitle}>{quickAccess.title}</h3>
                <p className={styles.quickSub}>{quickAccess.subtitle}</p>
              </div>
            </div>

            <div className={styles.quickGrid}>
              {quickAccess.items.map((item) => (
                <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" className={styles.quickItem}>
                  <div className={styles.quickItemContent}>
                    <span className={styles.quickItemName}>{item.title}</span>
                    <span className={styles.quickItemDesc}>{item.description}</span>
                  </div>
                  <ExternalLink size={16} />
                </a>
              ))}
            </div>

            <div className={styles.quickAllLinksRow}>
              <Link href={quickAccess.allLinks.href} className={styles.quickAllLinksBtn} aria-label={quickAccess.allLinks.ariaLabel}>
                <span>{quickAccess.allLinks.label}</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
