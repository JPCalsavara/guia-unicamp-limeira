import React from 'react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { readPreferencesCookie } from '../modules/preferences/prefsCookie';
import { render, screen, fireEvent } from '@testing-library/react';
import { PreferencesProvider, usePreferences } from '../modules/preferences';
import { STORAGE_KEYS } from '../modules/preferences/storageKeys';

function PreferencesConsumer() {
  const {
    fontSize,
    setFontSize,
    colorFilter,
    setColorFilter,
    vlibrasActive,
    toggleVlibras,
    resetAccessibility,
    profile,
    setProfile,
    clearProfile,
    journeyStage,
    selectJourneyStage,
    isJourneyInitialized,
  } = usePreferences();

  return (
    <div>
      <span data-testid="font">{fontSize}</span>
      <span data-testid="filter">{colorFilter}</span>
      <span data-testid="vlibras">{String(vlibrasActive)}</span>
      <span data-testid="course">{profile.course || 'nenhum'}</span>
      <span data-testid="stage">{profile.stage || 'nenhum'}</span>
      <span data-testid="journey">{journeyStage}</span>
      <span data-testid="journey-init">{String(isJourneyInitialized)}</span>

      <button type="button" onClick={() => setFontSize('large')}>set-font-large</button>
      <button type="button" onClick={() => setColorFilter('protanopia')}>set-filter-prot</button>
      <button type="button" onClick={() => setColorFilter('none')}>set-filter-none</button>
      <button type="button" onClick={toggleVlibras}>toggle-vlibras</button>
      <button type="button" onClick={resetAccessibility}>reset-a11y</button>
      <button type="button" onClick={() => setProfile('bsi', 1, 2)}>set-bsi-1</button>
      <button type="button" onClick={() => setProfile('tads', 3, 6)}>set-tads-3</button>
      <button type="button" onClick={clearProfile}>clear-profile</button>
      <button type="button" onClick={() => selectJourneyStage('calouro')}>journey-calouro</button>
      <button type="button" onClick={() => selectJourneyStage('all')}>journey-all</button>
    </div>
  );
}

function renderModule() {
  return render(
    <PreferencesProvider>
      <PreferencesConsumer />
    </PreferencesProvider>
  );
}

describe('Modulo de preferencias, modo de cor', () => {
  beforeEach(() => {
    document.cookie = 'ft_prefs=; Path=/; Max-Age=0';
    document.documentElement.removeAttribute('data-theme');
  });

  function ColorModeProbe() {
    const { colorMode, toggleColorMode } = usePreferences();
    return (
      <button type="button" onClick={toggleColorMode}>
        modo-{colorMode}
      </button>
    );
  }

  it('comeca no modo claro, alterna para o escuro e guarda a escolha no cookie, nao no localStorage', () => {
    render(
      <PreferencesProvider>
        <ColorModeProbe />
      </PreferencesProvider>
    );
    expect(screen.getByText('modo-light')).toBeTruthy();

    fireEvent.click(screen.getByText('modo-light'));
    expect(screen.getByText('modo-dark')).toBeTruthy();
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(decodeURIComponent(document.cookie)).toContain('"colorMode":"dark"');

    fireEvent.click(screen.getByText('modo-dark'));
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(STORAGE_KEYS).not.toHaveProperty('THEME');
  });

  it('restaura o modo escuro salvo no cookie', () => {
    document.cookie = `ft_prefs=${encodeURIComponent(JSON.stringify({ colorMode: 'dark' }))}; Path=/`;
    render(
      <PreferencesProvider>
        <ColorModeProbe />
      </PreferencesProvider>
    );
    expect(screen.getByText('modo-dark')).toBeTruthy();
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });
});

describe('Modulo de preferencias, acessibilidade', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-font-size');
    document.documentElement.removeAttribute('data-color-filter');
  });

  it('setFontSize persiste e aplica data-font-size', () => {
    renderModule();
    fireEvent.click(screen.getByText('set-font-large'));
    expect(screen.getByTestId('font').textContent).toBe('large');
    expect(readPreferencesCookie().fontSize).toBe('large');
    expect(document.documentElement.getAttribute('data-font-size')).toBe('large');
  });

  it('setColorFilter com valor aplica e com none remove o atributo', () => {
    renderModule();
    fireEvent.click(screen.getByText('set-filter-prot'));
    expect(document.documentElement.getAttribute('data-color-filter')).toBe('protanopia');
    expect(readPreferencesCookie().colorFilter).toBe('protanopia');

    fireEvent.click(screen.getByText('set-filter-none'));
    expect(document.documentElement.getAttribute('data-color-filter')).toBeNull();
    expect(readPreferencesCookie().colorFilter).toBe('none');
  });

  it('toggleVlibras alterna e persiste no cookie de preferencias', () => {
    renderModule();
    fireEvent.click(screen.getByText('toggle-vlibras'));
    expect(screen.getByTestId('vlibras').textContent).toBe('true');
    expect(readPreferencesCookie().vlibras).toBe(true);
  });

  it('resetAccessibility volta tudo ao padrao', () => {
    renderModule();
    fireEvent.click(screen.getByText('set-font-large'));
    fireEvent.click(screen.getByText('set-filter-prot'));
    fireEvent.click(screen.getByText('toggle-vlibras'));

    fireEvent.click(screen.getByText('reset-a11y'));
    expect(screen.getByTestId('font').textContent).toBe('normal');
    expect(screen.getByTestId('filter').textContent).toBe('none');
    expect(screen.getByTestId('vlibras').textContent).toBe('false');
    expect(document.documentElement.getAttribute('data-color-filter')).toBeNull();
    expect(document.documentElement.getAttribute('data-font-size')).toBe('normal');
  });
});

describe('Modulo de preferencias, perfil', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('setProfile persiste curso e ano no cookie e deriva a fase', () => {
    renderModule();
    fireEvent.click(screen.getByText('set-bsi-1'));
    expect(screen.getByTestId('course').textContent).toBe('bsi');
    expect(screen.getByTestId('stage').textContent).toBe('calouro');
    const stored = readPreferencesCookie();
    expect(stored.course).toBe('bsi');
    expect(stored.year).toBe(1);
  });

  it('clearProfile remove o curso do cookie e zera o perfil', () => {
    renderModule();
    fireEvent.click(screen.getByText('set-bsi-1'));
    fireEvent.click(screen.getByText('clear-profile'));
    expect(screen.getByTestId('course').textContent).toBe('nenhum');
    expect(readPreferencesCookie().course).toBeUndefined();
  });
});

describe('Modulo de preferencias, eliminacao do CustomEvent', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('setProfile reflete a fase derivada sem disparar CustomEvent de perfil', () => {
    const dispatchSpy = vi.spyOn(window, 'dispatchEvent');
    renderModule();
    fireEvent.click(screen.getByText('set-tads-3'));

    expect(screen.getByTestId('journey').textContent).toBe('formando');

    const profileEvents = dispatchSpy.mock.calls.filter(
      ([event]) => event instanceof Event && event.type === 'ft_student_profile_changed'
    );
    expect(profileEvents.length).toBe(0);
    dispatchSpy.mockRestore();
  });
});

describe('Modulo de preferencias, sincronia de URL', () => {
  const originalSearch = window.location.search;

  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState({}, '', '/');
  });

  afterEach(() => {
    window.history.replaceState({}, '', `/${originalSearch}`);
  });

  it('selectJourneyStage para calouro escreve fase na URL e para all remove', () => {
    const replaceSpy = vi.spyOn(window.history, 'replaceState');
    renderModule();

    fireEvent.click(screen.getByText('journey-calouro'));
    expect(new URLSearchParams(window.location.search).get('fase')).toBe('calouro');
    expect(localStorage.getItem(STORAGE_KEYS.JOURNEY_STAGE)).toBe('calouro');

    fireEvent.click(screen.getByText('journey-all'));
    expect(new URLSearchParams(window.location.search).get('fase')).toBeNull();
    expect(localStorage.getItem(STORAGE_KEYS.JOURNEY_STAGE)).toBe('all');

    expect(replaceSpy).toHaveBeenCalled();
    replaceSpy.mockRestore();
  });

  it('o parametro fase vence sobre o armazenamento na leitura inicial', () => {
    localStorage.setItem(STORAGE_KEYS.JOURNEY_STAGE, 'formando');
    window.history.replaceState({}, '', '/?fase=meio');

    renderModule();
    expect(screen.getByTestId('journey').textContent).toBe('meio');
    expect(localStorage.getItem(STORAGE_KEYS.JOURNEY_STAGE)).toBe('meio');
  });
});
