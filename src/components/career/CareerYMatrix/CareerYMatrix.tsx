import React from 'react';
import { Compass, ExternalLink, Youtube } from 'lucide-react';
import { careerSurveyData, careerVideosData, careerYMatrixData } from '@/data/careerExpanded';
import { SectionCard } from '@/components/layout/ContentSection/ContentSection';
import { MinorHeading } from '@/components/blocks/MinorHeading/MinorHeading';
import creatorStyles from '@/components/blocks/CreatorCards/CreatorCards.module.scss';

interface TrackRole {
  cargo: string;
  foco: string;
  desafios: string;
}

function TrackColumn({ title, color, roles }: { title: string; color: string; roles: TrackRole[] }) {
  return (
    <div>
      <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color, marginBottom: '0.75rem' }}>{title}</h3>
      {roles.map((role, idx) => (
        <div
          key={idx}
          style={{ marginBottom: '1rem', paddingBottom: '0.75rem', borderBottom: idx < 2 ? '1px solid var(--color-border)' : 'none' }}
        >
          <h4 style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--color-text)', margin: '0 0 0.25rem 0' }}>
            {role.cargo}
          </h4>
          <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', margin: '0 0 0.25rem 0', lineHeight: 1.4 }}>
            Foco: {role.foco}
          </p>
          <p style={{ fontSize: '0.75rem', color: 'inherit', margin: 0 }}>Desafios: {role.desafios}</p>
        </div>
      ))}
    </div>
  );
}

// Carreira em Y, autoavaliacao e videos de referencia, lidos de src/data/careerExpanded.
export function CareerYMatrix() {
  return (
    <SectionCard icon="layers" iconSize={24} title={careerYMatrixData.title} subtitle={careerYMatrixData.description}>
      <div>
        <TrackColumn title="Trilha Especialista Tecnico" color="var(--color-brand)" roles={careerYMatrixData.trilhaEspecialista} />
        <TrackColumn title="Trilha Gestao e Lideranca" color="var(--color-accent)" roles={careerYMatrixData.trilhaGestao} />
      </div>

      <div id="autoavaliacao-trilha-y" style={{ marginTop: '2.5rem' }}>
        <MinorHeading variant="wide" title="Autoavaliacao para Reflexao de Carreira" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {careerYMatrixData.perguntasAutoavaliacao.map((q, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
              <Compass size={20} color="var(--color-accent)" style={{ flexShrink: 0, marginTop: '0.15rem' }} />
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text)', margin: 0, lineHeight: 1.5 }}>{q}</p>
            </div>
          ))}
        </div>
      </div>

      <div id="videos-referencia-carreira" style={{ marginTop: '2.5rem' }}>
        <MinorHeading variant="wide" title="Vídeos Recomendados sobre Carreira, IA e Mercado" />

        <div
          style={{
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '1.25rem',
            borderLeft: '4px solid var(--color-brand)',
          }}
        >
          <div>
            <span className={creatorStyles.channelBadge} style={{ marginBottom: '0.5rem', display: 'inline-block' }}>
              Pesquisa
            </span>
            <h4 className={creatorStyles.channelTitle} style={{ fontSize: '1.05rem', margin: '0 0 0.25rem 0' }}>
              {careerSurveyData.title}
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', margin: 0 }}>Fonte: {careerSurveyData.source}</p>
          </div>
          <a
            href={careerSurveyData.url}
            target="_blank"
            rel="noopener noreferrer"
            className={creatorStyles.channelActionBtn}
            style={{ alignSelf: 'center', margin: 0 }}
          >
            <ExternalLink size={16} />
            <span>Abrir pesquisa</span>
          </a>
        </div>

        <div className={creatorStyles.channelsGrid}>
          {careerVideosData.map((vid) => (
            <div key={vid.id} className={creatorStyles.channelCard}>
              <div className={creatorStyles.channelCardHeader}>
                <div>
                  <span className={creatorStyles.channelBadge}>{vid.topic}</span>
                  <h4 className={creatorStyles.channelTitle} style={{ fontSize: '0.9375rem' }}>
                    {vid.title}
                  </h4>
                  <span style={{ fontSize: '0.75rem', color: 'inherit' }}>{vid.channel}</span>
                </div>
                <Youtube size={20} className={creatorStyles.youtubeIcon} />
              </div>
              <a href={vid.url} target="_blank" rel="noopener noreferrer" className={creatorStyles.channelActionBtn}>
                <Youtube size={16} />
                <span>Assistir no YouTube</span>
                <ExternalLink size={12} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </SectionCard>
  );
}
