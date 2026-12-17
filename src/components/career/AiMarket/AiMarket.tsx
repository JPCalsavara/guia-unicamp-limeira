import React from 'react';
import { postPandemicAndAiMarketData } from '@/data/careerExpanded';
import { SectionCard } from '@/components/layout/ContentSection/ContentSection';
import { MinorHeading } from '@/components/blocks/MinorHeading/MinorHeading';

// Mercado pos pandemia e a inteligencia artificial na programacao,
// lido de src/data/careerExpanded.
export function AiMarket() {
  const data = postPandemicAndAiMarketData;
  return (
    <SectionCard icon="trending-up" iconSize={24} title={data.title} subtitle={data.description}>
      <div>
        {data.pandemiaVsHoje.map((period, idx) => (
          <div key={idx}>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-text)', marginBottom: '0.5rem' }}>
              {period.periodo}
            </h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: '0.5rem', lineHeight: 1.5 }}>
              {period.contexto}
            </p>
            <p style={{ fontSize: '0.8125rem', color: 'var(--color-brand)', fontWeight: 600 }}>
              Perfil Buscado: {period.perfilBuscado}
            </p>
          </div>
        ))}
      </div>

      <div id="ia-verdade-programacao" style={{ marginTop: '2.5rem' }}>
        <MinorHeading variant="wide" title="Mitos ou Realidade da Inteligência Artificial na Engenharia" />
        <div>
          {data.mitosIA.map((item, idx) => (
            <div key={idx}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--palette-red-600)', textTransform: 'uppercase' }}>
                Mito Propagado
              </span>
              <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text)', margin: '0.25rem 0 0.5rem 0' }}>
                {item.mito}
              </p>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-accent)', textTransform: 'uppercase' }}>
                Realidade na Industria
              </span>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', margin: '0.25rem 0 0.5rem 0', lineHeight: 1.5 }}>
                {item.realidade}
              </p>
              <p style={{ fontSize: '0.8125rem', color: 'inherit', fontStyle: 'italic', margin: 0 }}>
                Impacto para o Aluno da FT: {item.impactoNaFT}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div id="era-devs-produto" style={{ marginTop: '2.5rem' }}>
        <div>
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
      </div>
    </SectionCard>
  );
}
