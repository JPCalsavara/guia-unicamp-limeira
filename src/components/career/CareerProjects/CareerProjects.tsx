import React from 'react';
import { careerProjectsData } from '@/data/careerExpanded';
import { Heading } from '@/components/blocks/Heading/Heading';
import { Cards } from '@/components/blocks/Cards/Cards';
import { Flow } from '@/components/blocks/Flow/Flow';

// Catalogo de projetos de portfolio por categoria, lido de src/data/careerExpanded.
export function CareerProjects() {
  return (
    <Flow gap="xl">
      {careerProjectsData.map((cat) => (
        <Flow key={cat.category}>
          <Heading title={cat.category} subtitle={cat.description} />
          <Cards
            headingLevel="h4"
            items={cat.projects.map((proj) => ({
              badge: { label: proj.level, tone: 'neutral' },
              title: proj.title,
              text: proj.description,
              tags: proj.tools,
            }))}
          />
        </Flow>
      ))}
    </Flow>
  );
}
