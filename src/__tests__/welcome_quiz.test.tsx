import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { readPreferencesCookie } from '../modules/preferences/prefsCookie';
import { render, screen, fireEvent } from '@testing-library/react';
import { StudentProfileProvider } from '../contexts/StudentProfileContext';
import { WelcomeQuizModal } from '../components/WelcomeQuizModal/WelcomeQuizModal';
import { welcomeQuizSteps } from '../data/welcomeQuiz';
import { buildRecommendation } from '../lib/quizRecommendation';
import {
  CourseId,
  JourneyStage,
  StudentPriority,
  StudentAvailability,
} from '../types/studentProfile';

describe('Logica de recomendacao do quiz', () => {
  const courses: CourseId[] = ['bsi', 'tads'];
  const stages: JourneyStage[] = ['calouro', 'meio', 'formando'];
  const priorities: StudentPriority[] = ['mercado', 'pesquisa', 'empreendedorismo', 'cicloBasico'];
  const availabilities: StudentAvailability[] = ['baixa', 'media', 'alta'];

  it('retorna secoes, armadilhas e mensagem de equilibrio nao vazias para toda combinacao', () => {
    courses.forEach((course) => {
      stages.forEach((stage) => {
        priorities.forEach((priority) => {
          availabilities.forEach((availability) => {
            const rec = buildRecommendation({ course, stage, priority, availability });
            expect(rec.sections.length).toBeGreaterThanOrEqual(1);
            rec.sections.forEach((section) => {
              expect(section.href.startsWith('/')).toBe(true);
              expect(section.label.length).toBeGreaterThan(0);
              expect(section.reason.length).toBeGreaterThan(0);
            });
            expect(rec.pitfalls.length).toBeGreaterThanOrEqual(1);
            expect(rec.balanceMessage.length).toBeGreaterThan(0);
          });
        });
      });
    });
  });

  it('nao repete secoes com o mesmo destino', () => {
    const rec = buildRecommendation({
      course: 'bsi',
      stage: 'formando',
      priority: 'mercado',
      availability: 'alta',
    });
    const hrefs = rec.sections.map((s) => s.href);
    expect(new Set(hrefs).size).toBe(hrefs.length);
  });

  it('enfatiza a saude mental quando a disponibilidade e alta', () => {
    const rec = buildRecommendation({
      course: 'bsi',
      stage: 'meio',
      priority: 'mercado',
      availability: 'alta',
    });
    expect(rec.balanceMessage.toLowerCase()).toContain('sobrecarga');
  });
});

describe('Dados do quiz de boas vindas', () => {
  it('expoe cinco passos com opcoes nao vazias', () => {
    expect(welcomeQuizSteps.length).toBe(5);
    welcomeQuizSteps.forEach((step) => {
      expect(step.title.length).toBeGreaterThan(0);
      expect(step.question.length).toBeGreaterThan(0);
      expect(step.options.length).toBeGreaterThanOrEqual(2);
      step.options.forEach((option) => {
        expect(String(option.value).length).toBeGreaterThan(0);
        expect(option.label.length).toBeGreaterThan(0);
        expect(option.description.length).toBeGreaterThan(0);
      });
    });
  });

  it('segue a ordem campus, curso, momento, interesse e carga', () => {
    expect(welcomeQuizSteps.map((s) => s.id)).toEqual(['campus', 'curso', 'momento', 'interesse', 'carga']);
  });
});

describe('Componente WelcomeQuizModal', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('abre automaticamente na primeira visita exibindo a selecao de faculdade FT ou FCA', () => {
    render(
      <StudentProfileProvider>
        <WelcomeQuizModal />
      </StudentProfileProvider>
    );

    expect(screen.getByText('Boas vindas ao Guia Unicamp Limeira')).toBeDefined();
    expect(screen.getByText('Em qual faculdade voce estuda')).toBeDefined();
    expect(screen.getByText('Passo 1 de 5')).toBeDefined();
    expect(screen.getByText('FT, Faculdade de Tecnologia')).toBeDefined();
    expect(screen.getByText('FCA, Faculdade de Ciencias Aplicadas')).toBeDefined();
  });

  it('filtra os cursos pela unidade escolhida e avanca automaticamente ao clicar nas opcoes', () => {
    render(
      <StudentProfileProvider>
        <WelcomeQuizModal />
      </StudentProfileProvider>
    );

    // Passo 1: seleciona FT e avanca automaticamente para os cursos da FT
    fireEvent.click(screen.getByText('FT, Faculdade de Tecnologia'));
    expect(screen.getByText('Passo 2 de 5')).toBeDefined();
    expect(screen.getByText('Sistemas de Informacao')).toBeDefined();
    expect(screen.queryByText('Nutrição')).toBeNull();

    // Volta para testar filtro da FCA
    fireEvent.click(screen.getByText('Voltar'));
    fireEvent.click(screen.getByText('FCA, Faculdade de Ciencias Aplicadas'));
    expect(screen.getByText('Nutrição')).toBeDefined();
    expect(screen.queryByText('Sistemas de Informacao')).toBeNull();

    // Volta para FT e conclui o fluxo escolhendo o 3o Ano de BSI (Meio · Cursando) sem precisar apertar Avancar
    fireEvent.click(screen.getByText('Voltar'));
    fireEvent.click(screen.getByText('FT, Faculdade de Tecnologia'));
    fireEvent.click(screen.getByText('Sistemas de Informacao'));
    expect(screen.getByText('1º Ano')).toBeDefined();
    expect(screen.getByText('Início · Calouro')).toBeDefined();
    expect(screen.getByText('3º Ano')).toBeDefined();
    expect(screen.getByText('Fim · Formando')).toBeDefined();
    fireEvent.click(screen.getByText('3º Ano'));
    fireEvent.click(screen.getByText('Mercado corporativo'));
    fireEvent.click(screen.getByText('Bastante tempo livre'));

    expect(screen.getByText('Seu plano sugerido')).toBeDefined();
    expect(screen.getByText('Equilibrio e saude mental')).toBeDefined();
    expect(screen.getByText('Secoes para consultar primeiro')).toBeDefined();

    fireEvent.click(screen.getByText('Salvar e aplicar'));

    const stored = readPreferencesCookie();
    expect(stored.course).toBe('bsi');
    expect(stored.year).toBe(3);
    expect(stored.semester).toBe(6);
  });

  it('exibe o 4o Ano para TADS no quiz e salva ano 4 com fase formando', () => {
    render(
      <StudentProfileProvider>
        <WelcomeQuizModal />
      </StudentProfileProvider>
    );

    fireEvent.click(screen.getByText('FT, Faculdade de Tecnologia'));
    fireEvent.click(screen.getByText('Analise e Desenvolvimento de Sistemas'));
    expect(screen.getByText('4º Ano')).toBeDefined();

    fireEvent.click(screen.getByText('4º Ano'));
    fireEvent.click(screen.getByText('Mercado corporativo'));
    fireEvent.click(screen.getByText('Tempo moderado'));
    fireEvent.click(screen.getByText('Salvar e aplicar'));

    const stored = readPreferencesCookie();
    expect(stored.course).toBe('tads');
    expect(stored.year).toBe(4);
    expect(stored.semester).toBe(8);
  });

  it('permite pular o diagnostico e fechar o modal', () => {
    render(
      <StudentProfileProvider>
        <WelcomeQuizModal />
      </StudentProfileProvider>
    );

    fireEvent.click(screen.getByText('Pular diagnostico'));
    expect(screen.queryByText('Em qual faculdade voce estuda')).toBeNull();
    expect(readPreferencesCookie().course).toBeUndefined();
  });

  it('nao abre automaticamente quando o quiz ja foi concluido', () => {
    localStorage.setItem(
      'ft_student_profile',
      JSON.stringify({
        course: 'bsi',
        year: 2,
        semester: 4,
        stage: 'meio',
      })
    );

    render(
      <StudentProfileProvider>
        <WelcomeQuizModal />
      </StudentProfileProvider>
    );

    expect(screen.queryByText('Boas vindas ao Guia Unicamp Limeira')).toBeNull();
  });
});
