import React from 'react';
import { Compass } from 'lucide-react';
import { careerSurveyData, careerVideosData, careerYMatrixData } from '@/data/careerExpanded';
import { SectionCard } from '@/components/layout/ContentSection/ContentSection';
import { Heading } from '@/components/blocks/Heading/Heading';
import { Callout } from '@/components/blocks/Callout/Callout';
import { Cards } from '@/components/blocks/Cards/Cards';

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
        <Heading title="Autoavaliacao para Reflexao de Carreira" />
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
        <Heading title="Vídeos Recomendados sobre Carreira, IA e Mercado" />

        <Callout
          tone="brand"
          title={careerSurveyData.title}
          subtitle={`Fonte: ${careerSurveyData.source}`}
          actions={[{ label: 'Abrir pesquisa', href: careerSurveyData.url, external: true }]}
        />

        <Cards
          headingLevel="h4"
          items={careerVideosData.map((vid) => ({
            icon: 'youtube',
            badge: { label: vid.topic },
            title: vid.title,
            meta: vid.channel,
            actions: [{ label: 'Assistir no YouTube', href: vid.url, external: true }],
          }))}
        />
      </div>
    </SectionCard>
  );
}
