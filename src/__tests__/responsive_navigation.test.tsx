import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MobileTopicPills } from '@/components/MobileTopicPills/MobileTopicPills';
import { DocSidebar, TopicItem } from '@/components/DocSidebar/DocSidebar';

vi.mock('next/navigation', () => ({
  usePathname: () => '/carreira',
}));

describe('Navegacao responsiva de topicos', () => {
  it('renderiza a navegacao responsiva de topicos para desktop e mobile', () => {
    const mockTopics: TopicItem[] = [
      {
        id: 'sazonalidade-estagio',
        title: 'Sazonalidade e Feiras',
        subtopics: [{ id: 'janela-contratacao', title: 'Janela de Contratacao' }]
      }
    ];

    const { container: desktopContainer } = render(
      <DocSidebar topics={mockTopics} title="Sumario Desktop" />
    );
    expect(desktopContainer.querySelector('nav')).toBeDefined();
    expect(screen.getByText('Sumario Desktop')).toBeDefined();

    const { container: mobileContainer } = render(
      <MobileTopicPills topics={mockTopics} />
    );
    expect(mobileContainer.querySelector('nav')).toBeDefined();
    expect(screen.getAllByText('Sazonalidade e Feiras').length).toBeGreaterThan(0);
  });
});
