import React from 'react';
import { Users } from 'lucide-react';
import { appleDeveloperAcademyData, hackathonGuideData } from '@/data/careerExpanded';
import { Heading } from '@/components/blocks/Heading/Heading';
import { Card, Cards } from '@/components/blocks/Cards/Cards';
import { Panel } from '@/components/blocks/Panel/Panel';
import { Paragraph } from '@/components/blocks/Paragraph/Paragraph';
import { Flow } from '@/components/blocks/Flow/Flow';
import styles from './HackathonPrograms.module.scss';
import text from '@/content/ui/hackathonPrograms.json';
import { fillTemplate } from '@/content/template';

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
            badge: { label: text.featured.badge, tone: 'accent' },
            title: featured.title,
            text: featured.description,
            actions: [
              {
                label: text.featured.action,
                href: featured.url,
                external: true,
                ariaLabel: text.featured.actionAriaLabel,
              },
            ],
          }}
        />
      </div>

      <Panel
        id="apple-developer-academy"
        title={text.academy.title}
        subtitle={fillTemplate(text.academy.subtitle, { parceria: academy.partnership, instituicao: academy.institution, duracao: academy.duration })}
        tags={[{ label: text.academy.tag, tone: 'accent' }]}
        actions={[
          {
            label: text.academy.website.label,
            href: academy.websiteUrl,
            external: true,
            icon: 'globe',
            ariaLabel: text.academy.website.ariaLabel,
          },
          {
            label: text.academy.instagram.label,
            href: academy.instagramUrl,
            external: true,
            icon: 'instagram',
            ariaLabel: text.academy.instagram.ariaLabel,
          },
        ]}
      >
        <Flow>
          <Paragraph text={academy.description} />
          <Cards
            columns={2}
            headingLevel="h4"
            items={[
              { title: text.academy.benefitsTitle, points: academy.benefits },
              { title: text.academy.skillsTitle, points: academy.skills },
            ]}
          />
        </Flow>
      </Panel>
    </>
  );
}
