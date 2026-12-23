import React from 'react';
import { Compass } from 'lucide-react';
import { careerSurveyData, careerVideosData, careerYMatrixData } from '@/data/careerExpanded';
import { SectionCard } from '@/components/layout/ContentSection/ContentSection';
import { Heading } from '@/components/blocks/Heading/Heading';
import { Callout } from '@/components/blocks/Callout/Callout';
import { Cards } from '@/components/blocks/Cards/Cards';
import { Flow } from '@/components/blocks/Flow/Flow';
import text from '@/content/ui/careerYMatrix.json';
import { fillTemplate } from '@/content/template';

interface TrackRole {
  cargo: string;
  foco: string;
  desafios: string;
}

function TrackColumn({ title, color, roles }: { title: string; color: string; roles: TrackRole[] }) {
  return (
    <Flow gap="md">
      <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color }}>{title}</h3>
      {roles.map((role, idx) => (
        <div
          key={idx}
          style={{ paddingBottom: '0.75rem', borderBottom: idx < roles.length - 1 ? '1px solid var(--color-border)' : 'none' }}
        >
          <h4 style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--color-text)', margin: '0 0 0.25rem 0' }}>
            {role.cargo}
          </h4>
          <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', margin: '0 0 0.25rem 0', lineHeight: 1.4 }}>
            {fillTemplate(text.role.focus, { foco: role.foco })}
          </p>
          <p style={{ fontSize: '0.75rem', color: 'inherit', margin: 0 }}>{fillTemplate(text.role.challenges, { desafios: role.desafios })}</p>
        </div>
      ))}
    </Flow>
  );
}

// Carreira em Y, autoavaliacao e videos de referencia, lidos de src/data/careerExpanded.
export function CareerYMatrix() {
  return (
    <SectionCard icon="layers" iconSize={24} title={careerYMatrixData.title} subtitle={careerYMatrixData.description}>
      <Flow gap="xl">
        <TrackColumn title={text.tracks.especialista} color="var(--color-brand)" roles={careerYMatrixData.trilhaEspecialista} />
        <TrackColumn title={text.tracks.gestao} color="var(--color-accent)" roles={careerYMatrixData.trilhaGestao} />

        <Flow id="autoavaliacao-trilha-y">
          <Heading title={text.selfAssessmentTitle} />
          <Flow gap="md">
            {careerYMatrixData.perguntasAutoavaliacao.map((q, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <Compass size={20} color="var(--color-accent)" style={{ flexShrink: 0, marginTop: '0.15rem' }} />
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text)', margin: 0, lineHeight: 1.5 }}>{q}</p>
              </div>
            ))}
          </Flow>
        </Flow>

        <Flow id="videos-referencia-carreira">
          <Heading title={text.videosTitle} />

          <Callout
            tone="brand"
            title={careerSurveyData.title}
            subtitle={fillTemplate(text.survey.source, { fonte: careerSurveyData.source })}
            actions={[{ label: text.survey.action, href: careerSurveyData.url, external: true }]}
          />

          <Cards
            headingLevel="h4"
            items={careerVideosData.map((vid) => ({
              icon: 'youtube',
              badge: { label: vid.topic },
              title: vid.title,
              meta: vid.channel,
              actions: [{ label: text.videoAction, href: vid.url, external: true }],
            }))}
          />
        </Flow>
      </Flow>
    </SectionCard>
  );
}
