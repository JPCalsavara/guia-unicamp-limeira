import React from 'react';
import { CheckCircle2, ExternalLink } from 'lucide-react';
import { remoteGlobalWorkData } from '@/data/careerExpanded';
import { SectionCard } from '@/components/layout/ContentSection/ContentSection';
import { MinorHeading } from '@/components/blocks/MinorHeading/MinorHeading';
import creatorStyles from '@/components/blocks/CreatorCards/CreatorCards.module.scss';

// Guia de trabalho remoto para o exterior, lido de src/data/careerExpanded.
export function RemoteGlobalWork() {
  return (
    <SectionCard icon="globe" iconSize={24} title={remoteGlobalWorkData.title} subtitle={remoteGlobalWorkData.description}>
      <div id="requisitos-vagas-gringa">
        <MinorHeading variant="wide" title="Requisitos Eliminatorios para Vagas Internacionais" />
        <div>
          {remoteGlobalWorkData.requisitos.map((req, idx) => (
            <div key={idx}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <CheckCircle2 size={18} color="var(--color-accent)" />
                <h4 style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--color-text)', margin: 0 }}>
                  {req.titulo}
                </h4>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.5, margin: 0 }}>
                {req.detalhe}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: '2.5rem' }}>
        <MinorHeading variant="wide" title="Plataformas Recomendadas para Candidatura" />
        <div>
          {remoteGlobalWorkData.plataformas.map((plat, idx) => (
            <div key={idx}>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-text)', marginBottom: '0.35rem' }}>
                {plat.nome}
              </h4>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: '0.75rem', lineHeight: 1.5 }}>
                {plat.modelo}
              </p>
              <a
                href={plat.url}
                target="_blank"
                rel="noopener noreferrer"
                className={creatorStyles.channelActionBtn}
                style={{ display: 'inline-flex', width: 'fit-content' }}
              >
                <span>Conhecer Plataforma</span>
                <ExternalLink size={12} />
              </a>
            </div>
          ))}
        </div>
      </div>

      <div id="tributacao-pj-exterior" style={{ marginTop: '2.5rem' }}>
        <MinorHeading variant="wide" title="Aspectos Tributarios e Fechamento de Cambio no Brasil" />
        <div>
          {remoteGlobalWorkData.tributacao.map((trib, idx) => (
            <div key={idx}>
              <h4 style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--color-brand)', marginBottom: '0.35rem' }}>
                {trib.conceito}
              </h4>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.5, margin: 0 }}>
                {trib.explicacao}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionCard>
  );
}
