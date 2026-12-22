import React from 'react';
import { Users } from 'lucide-react';
import { appleDeveloperAcademyData, hackathonGuideData } from '@/data/careerExpanded';
import { Heading } from '@/components/blocks/Heading/Heading';
import { Card, Cards } from '@/components/blocks/Cards/Cards';
import { Panel } from '@/components/blocks/Panel/Panel';
import { Paragraph } from '@/components/blocks/Paragraph/Paragraph';
import { Flow } from '@/components/blocks/Flow/Flow';
import styles from './HackathonPrograms.module.scss';

// Guia de hackathons, maratona em destaque e Apple Developer Academy,
// lidos de src/data/careerExpanded.
export function HackathonPrograms() {
  const featured = hackathonGuideData.featuredHackathon;
  const academy = appleDeveloperAcademyData;
  return (
    <>
      <Flow id="guia-hackathons-squads">
        <Heading title={hackathonGuideData.title} subtitle={hackathonGuideData.description} />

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
      </Flow>

      <div id="hackathon-itau-agentes">
        <Card
          item={{
            tone: 'accent',
            badge: { label: 'Maratona em Destaque', tone: 'accent' },
            title: featured.title,
            text: featured.description,
            actions: [
              {
                label: 'Página Oficial do Evento',
                href: featured.url,
                external: true,
                ariaLabel: 'Acessar página do Hackathon Itaú Batalha de Agentes em nova janela',
              },
            ],
          }}
        />
      </div>

      <Panel
        id="apple-developer-academy"
        title="Apple Developer Academy em Campinas"
        subtitle={`Parceria ${academy.partnership} e ${academy.institution} • ${academy.duration}`}
        tags={[{ label: 'Residência Tecnológica Internacional', tone: 'accent' }]}
        actions={[
          {
            label: 'Site Oficial',
            href: academy.websiteUrl,
            external: true,
            icon: 'globe',
            ariaLabel: 'Acessar site oficial da Apple Developer Academy Campinas em nova janela',
          },
          {
            label: 'Instagram',
            href: academy.instagramUrl,
            external: true,
            icon: 'instagram',
            ariaLabel: 'Acessar Instagram da Apple Developer Academy Campinas em nova janela',
          },
        ]}
      >
        <Flow>
          <Paragraph text={academy.description} />
          <Cards
            columns={2}
            headingLevel="h4"
            items={[
              { title: 'Benefícios e Suporte ao Aluno', points: academy.benefits },
              { title: 'Competências Desenvolvidas', points: academy.skills },
            ]}
          />
        </Flow>
      </Panel>
    </>
  );
}
