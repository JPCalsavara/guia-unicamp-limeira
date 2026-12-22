import React from 'react';
import { postPandemicAndAiMarketData } from '@/data/careerExpanded';
import { SectionCard } from '@/components/layout/ContentSection/ContentSection';
import { Heading } from '@/components/blocks/Heading/Heading';
import { Flow } from '@/components/blocks/Flow/Flow';
import text from '@/content/ui/aiMarket.json';
import { fillTemplate } from '@/content/template';

// Mercado pos pandemia e a inteligencia artificial na programacao,
// lido de src/data/careerExpanded.
export function AiMarket() {
  const data = postPandemicAndAiMarketData;
  return (
    <SectionCard icon="trending-up" iconSize={24} title={data.title} subtitle={data.description}>
      <Flow gap="xl">
        <Flow>
          {data.pandemiaVsHoje.map((period, idx) => (
            <div key={idx}>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-text)', marginBottom: '0.5rem' }}>
                {period.periodo}
              </h4>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: '0.5rem', lineHeight: 1.5 }}>
                {period.contexto}
              </p>
              <p style={{ fontSize: '0.8125rem', color: 'var(--color-brand)', fontWeight: 600 }}>
                {fillTemplate(text.profileSought, { perfil: period.perfilBuscado })}
              </p>
            </div>
          ))}
        </Flow>

        <Flow id="ia-verdade-programacao">
          <Heading title={text.mythsTitle} />
          {data.mitosIA.map((item, idx) => (
            <div key={idx}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--palette-red-600)', textTransform: 'uppercase' }}>
                {text.myth}
              </span>
              <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text)', margin: '0.25rem 0 0.5rem 0' }}>
                {item.mito}
              </p>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-accent)', textTransform: 'uppercase' }}>
                {text.reality}
              </span>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', margin: '0.25rem 0 0.5rem 0', lineHeight: 1.5 }}>
                {item.realidade}
              </p>
              <p style={{ fontSize: '0.8125rem', color: 'inherit', fontStyle: 'italic', margin: 0 }}>
                {fillTemplate(text.impact, { impacto: item.impactoNaFT })}
              </p>
            </div>
          ))}
        </Flow>

        <div id="era-devs-produto">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--color-text)', marginBottom: '0.5rem' }}>
            {data.desenvolvedorDeProduto.conceito}
          </h3>
          <ul style={{ margin: 0, paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {data.desenvolvedorDeProduto.atributos.map((atr, idx) => (
              <li key={idx} style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                {atr}
              </li>
            ))}
          </ul>
        </div>
      </Flow>
    </SectionCard>
  );
}
