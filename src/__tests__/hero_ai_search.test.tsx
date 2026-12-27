import React from 'react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { HeroAiSearch } from '../components/HeroAiSearch/HeroAiSearch';
import { PreferencesProvider } from '../modules/preferences';
import { writePreferencesCookie } from '../modules/preferences/prefsCookie';
import { setStoredApiKey, clearStoredApiKey } from '../services/searchEngine';

const mockAsk = vi.fn();

vi.mock('../services/searchEngine/geminiAdapter', () => ({
  askGeminiSearch: (...args: unknown[]) => mockAsk(...args),
}));

function renderHeroSearch() {
  return render(
    <PreferencesProvider>
      <HeroAiSearch />
    </PreferencesProvider>
  );
}

describe('Componente HeroAiSearch', () => {
  beforeEach(() => {
    document.cookie = 'ft_prefs=; Path=/; Max-Age=0';
    localStorage.clear();
    clearStoredApiKey();
    mockAsk.mockReset();
  });

  it('renderiza a barra de busca estilo IA com chips rapidos e executa busca local instantanea', () => {
    renderHeroSearch();

    const searchRegion = screen.getByRole('search');
    expect(searchRegion).toBeDefined();

    const input = screen.getByPlaceholderText(/Pergunte sobre FT, FCA, DAC/i);
    expect(screen.getByRole('button', { name: 'Grades da FT e da FCA' })).toBeDefined();

    fireEvent.change(input, { target: { value: 'bandejao' } });
    expect(screen.getByText(/Encontrado agora no guia/i)).toBeDefined();
    expect(screen.getAllByRole('link').length).toBeGreaterThan(0);

    fireEvent.keyDown(input, { key: 'Escape' });
    expect(screen.queryByText(/Encontrado agora no guia/i)).toBeNull();
  });

  it('adapta os chips de sugestao ao curso e fase salvos no perfil e executa busca ao clicar', () => {
    writePreferencesCookie({ course: 'nutricao', year: 3 });
    renderHeroSearch();

    const courseChip = screen.getByRole('button', { name: 'Grade curricular de Nutrição' });
    expect(courseChip).toBeDefined();
    expect(screen.getByRole('button', { name: 'Horas complementares' })).toBeDefined();

    fireEvent.click(screen.getByRole('button', { name: 'Horas complementares' }));
    const input = screen.getByPlaceholderText(/Pergunte sobre FT, FCA, DAC/i) as HTMLInputElement;
    expect(input.value).toBe('Horas complementares');
    expect(screen.getByText(/Encontrado agora no guia/i)).toBeDefined();
  });

  it('abre configuracao de chave quando IA e acionada sem chave e exibe resposta quando configurada', async () => {
    renderHeroSearch();
    const input = screen.getByPlaceholderText(/Pergunte sobre FT, FCA, DAC/i);
    fireEvent.change(input, { target: { value: 'Como funciona o estagio obrigatorio?' } });

    fireEvent.click(screen.getByRole('button', { name: 'Perguntar com IA' }));
    expect(screen.getByText('Conectar chave gratuita do Google Gemini')).toBeDefined();

    setStoredApiKey('chave-teste-gemini');
    mockAsk.mockResolvedValueOnce({
      answer: 'O estagio supervisionado segue as regras da DEAPE e exige contemporaneidade.',
      recommendedDocs: [
        {
          id: 'doc-estagio',
          title: 'Regras de Estágio',
          page: 'Carreira',
          url: '/carreira#estagio',
          summary: 'Normas oficiais de estagio.',
          category: 'carreira',
          tokens: [],
          vector: {},
        },
      ],
    });

    fireEvent.click(screen.getByRole('button', { name: 'Perguntar com IA' }));

    await waitFor(() => {
      expect(screen.getByText('Resposta do Assistente do Guia')).toBeDefined();
    });
    expect(screen.getByText(/contemporaneidade/i)).toBeDefined();
    const sourceLink = screen.getByRole('link', { name: 'Regras de Estágio' });
    expect(sourceLink.getAttribute('href')).toBe('/carreira#estagio');
  });
});
