import React from 'react';
import { ExternalLink, Globe, Instagram, Users } from 'lucide-react';
import { appleDeveloperAcademyData, hackathonGuideData } from '@/data/careerExpanded';
import { MinorHeading } from '@/components/blocks/MinorHeading/MinorHeading';
import skillStyles from '@/components/blocks/SkillCards/SkillCards.module.scss';
import timelineStyles from '@/components/blocks/PeriodTimeline/PeriodTimeline.module.scss';
import styles from './HackathonPrograms.module.scss';

// Guia de hackathons, maratona em destaque e Apple Developer Academy,
// lidos de src/data/careerExpanded.
export function HackathonPrograms() {
  const featured = hackathonGuideData.featuredHackathon;
  const academy = appleDeveloperAcademyData;
  return (
    <>
      <div id="guia-hackathons-squads" style={{ marginTop: '2rem' }}>
        <MinorHeading
          variant="compact"
          title={hackathonGuideData.title}
          subtitle={hackathonGuideData.description}
          subtitleSpacing="1rem"
        />

        <div className={styles.squadGrid}>
          {hackathonGuideData.squadRoles.map((item, idx) => (
            <div key={idx} className={styles.squadCard}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                <Users size={16} style={{ color: 'var(--color-accent)' }} />
                <strong style={{ fontSize: '0.9rem', color: 'var(--color-text)' }}>{item.role}</strong>
              </div>
              <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div id="hackathon-itau-agentes" style={{ marginTop: '2.5rem' }}>
        <div className={skillStyles.skillItem} style={{ borderLeft: '4px solid var(--color-accent)' }}>
          <div className={skillStyles.skillItemHeader}>
            <div>
              <span className={timelineStyles.periodBadge}>Maratona em Destaque</span>
              <h3 className={skillStyles.skillTitle} style={{ marginTop: '0.25rem' }}>
                {featured.title}
              </h3>
            </div>
            <a
              href={featured.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.companyLink}
              aria-label="Acessar página do Hackathon Itaú Batalha de Agentes em nova janela"
            >
              <span>Página Oficial do Evento</span>
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, marginTop: '0.75rem' }}>
            {featured.description}
          </p>
        </div>
      </div>

      <div id="apple-developer-academy" style={{ marginTop: '2.5rem' }}>
        <div className={styles.academyCard}>
          <div className={skillStyles.skillItemHeader}>
            <div>
              <span className={`${skillStyles.skillBadge} ${skillStyles.green}`}>Residência Tecnológica Internacional</span>
              <h3 className={skillStyles.skillTitle} style={{ marginTop: '0.35rem' }}>
                Apple Developer Academy em Campinas
              </h3>
              <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>
                Parceria {academy.partnership} e {academy.institution} • {academy.duration}
              </span>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <a
                href={academy.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.companyLink}
                aria-label="Acessar site oficial da Apple Developer Academy Campinas em nova janela"
              >
                <Globe size={13} aria-hidden="true" />
                <span>Site Oficial</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
              <a
                href={academy.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.companyLink}
                aria-label="Acessar Instagram da Apple Developer Academy Campinas em nova janela"
              >
                <Instagram size={13} aria-hidden="true" />
                <span>Instagram</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            </div>
          </div>

          <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, marginTop: '1rem' }}>
            {academy.description}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', marginTop: '1.25rem' }}>
            <div style={{ backgroundColor: 'var(--color-surface)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
              <strong style={{ fontSize: '0.85rem', color: 'var(--color-text)', display: 'block', marginBottom: '0.5rem' }}>
                Benefícios e Suporte ao Aluno:
              </strong>
              <ul style={{ margin: '0 0 0 1.25rem', fontSize: '0.8125rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                {academy.benefits.map((b, bIdx) => (
                  <li key={bIdx} style={{ marginBottom: '0.35rem' }}>{b}</li>
                ))}
              </ul>
            </div>

            <div style={{ backgroundColor: 'var(--color-surface)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
              <strong style={{ fontSize: '0.85rem', color: 'var(--color-text)', display: 'block', marginBottom: '0.5rem' }}>
                Competências Desenvolvidas:
              </strong>
              <ul style={{ margin: '0 0 0 1.25rem', fontSize: '0.8125rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                {academy.skills.map((s, sIdx) => (
                  <li key={sIdx} style={{ marginBottom: '0.35rem' }}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
