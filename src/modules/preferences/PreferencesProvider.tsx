'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  StudentProfile,
  CourseId,
  computeJourneyStage,
  computeJourneyStageFromYear,
  COURSE_MAX_YEARS,
} from '@/types/studentProfile';
import { JourneyStage } from '@/components/JourneyFilter/JourneyFilter';
import { STORAGE_KEYS } from './storageKeys';
import { migrateLegacyPreferences, updatePreferencesCookie, type StoredPreferences } from './prefsCookie';
import { applyColorMode, applyFontSize, applyColorFilter, applyCourseTheme } from './applyAttributes';
import { getThemeIdForCourse } from '@/modules/theme/registry';
import type { FontSizeOption, ColorFilterOption, ColorModeOption } from './types';

interface PreferencesContextValue {
  // Modo de cor, unico para todos os cursos no escuro
  colorMode: ColorModeOption;
  setColorMode: (mode: ColorModeOption) => void;
  toggleColorMode: () => void;
  // Acessibilidade
  fontSize: FontSizeOption;
  setFontSize: (size: FontSizeOption) => void;
  colorFilter: ColorFilterOption;
  setColorFilter: (filter: ColorFilterOption) => void;
  vlibrasActive: boolean;
  toggleVlibras: () => void;
  resetAccessibility: () => void;
  // Perfil do estudante
  profile: StudentProfile;
  setProfile: (course: CourseId, year: number, semester?: number | null) => void;
  clearProfile: () => void;
  isLoaded: boolean;
  // Fase da jornada
  journeyStage: JourneyStage;
  selectJourneyStage: (stage: JourneyStage) => void;
  isJourneyInitialized: boolean;
}

const defaultProfile: StudentProfile = {
  course: null,
  year: null,
  semester: null,
  stage: null,
};

const VALID_JOURNEY_STAGES: JourneyStage[] = ['all', 'calouro', 'meio', 'formando'];

const PreferencesContext = createContext<PreferencesContextValue>({
  colorMode: 'light',
  setColorMode: () => {},
  toggleColorMode: () => {},
  fontSize: 'normal',
  setFontSize: () => {},
  colorFilter: 'none',
  setColorFilter: () => {},
  vlibrasActive: false,
  toggleVlibras: () => {},
  resetAccessibility: () => {},
  profile: defaultProfile,
  setProfile: () => {},
  clearProfile: () => {},
  isLoaded: false,
  journeyStage: 'all',
  selectJourneyStage: () => {},
  isJourneyInitialized: false,
});

function profileFromPreferences(prefs: StoredPreferences): StudentProfile | null {
  const { course } = prefs;
  if (!course) return null;
  let year = prefs.year ?? null;
  let semester = prefs.semester ?? null;
  if (year) {
    year = Math.min(year, COURSE_MAX_YEARS[course]);
  } else if (semester) {
    year = Math.min(Math.max(1, Math.ceil(semester / 2)), COURSE_MAX_YEARS[course]);
  }
  if (!semester && year) {
    semester = year * 2;
  }
  const stage = year ? computeJourneyStageFromYear(year, course) : computeJourneyStage(semester);
  return { course, year, semester, stage };
}

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [colorMode, setColorModeState] = useState<ColorModeOption>('light');
  const [fontSize, setFontSizeState] = useState<FontSizeOption>('normal');
  const [colorFilter, setColorFilterState] = useState<ColorFilterOption>('none');
  const [vlibrasActive, setVlibrasActive] = useState(false);
  const [profile, setProfileState] = useState<StudentProfile>(defaultProfile);
  const [isLoaded, setIsLoaded] = useState(false);
  const [journeyStage, setJourneyStageState] = useState<JourneyStage>('all');
  const [isJourneyInitialized, setIsJourneyInitialized] = useState(false);

  // Leitura inicial do armazenamento e aplicacao dos atributos de dado.
  useEffect(() => {
    // Preferencias persistidas no cookie, migrando o localStorage antigo uma vez
    const prefs = migrateLegacyPreferences();
    if (prefs.colorMode) {
      setColorModeState(prefs.colorMode);
      applyColorMode(prefs.colorMode);
    }
    if (prefs.fontSize) {
      setFontSizeState(prefs.fontSize);
      applyFontSize(prefs.fontSize);
    }
    if (prefs.colorFilter) {
      setColorFilterState(prefs.colorFilter);
      applyColorFilter(prefs.colorFilter);
    }
    if (prefs.vlibras) {
      setVlibrasActive(true);
    }

    // Perfil do estudante
    const storedProfile = profileFromPreferences(prefs);
    if (storedProfile) {
      setProfileState(storedProfile);
    }
    setIsLoaded(true);

    // Fase da jornada, prioridade ao parametro fase na querystring.
    const params = new URLSearchParams(window.location.search);
    const faseParam = params.get('fase') as JourneyStage | null;

    if (faseParam && VALID_JOURNEY_STAGES.includes(faseParam)) {
      setJourneyStageState(faseParam);
      try {
        localStorage.setItem(STORAGE_KEYS.JOURNEY_STAGE, faseParam);
      } catch {
        // Ignora erros de armazenamento local restrito
      }
      setIsJourneyInitialized(true);
      return;
    }

    try {
      if (storedProfile?.stage && VALID_JOURNEY_STAGES.includes(storedProfile.stage)) {
        setJourneyStageState(storedProfile.stage);
        setIsJourneyInitialized(true);
        return;
      }

      const saved = localStorage.getItem(STORAGE_KEYS.JOURNEY_STAGE) as JourneyStage | null;
      if (saved && VALID_JOURNEY_STAGES.includes(saved)) {
        setJourneyStageState(saved);
      }
    } catch {
      // Ignora erros de armazenamento local restrito
    }
    setIsJourneyInitialized(true);
  }, []);

  // Tema visual segue o curso salvo. Espera a leitura do cookie para nao
  // apagar o tema que o script anterior a pintura ja aplicou.
  useEffect(() => {
    if (!isLoaded) return;
    applyCourseTheme(getThemeIdForCourse(profile.course));
  }, [isLoaded, profile.course]);

  const setColorMode = useCallback((mode: ColorModeOption) => {
    setColorModeState(mode);
    updatePreferencesCookie({ colorMode: mode });
    applyColorMode(mode);
  }, []);

  const toggleColorMode = useCallback(() => {
    setColorMode(colorMode === 'dark' ? 'light' : 'dark');
  }, [colorMode, setColorMode]);

  const setFontSize = useCallback((size: FontSizeOption) => {
    setFontSizeState(size);
    updatePreferencesCookie({ fontSize: size });
    applyFontSize(size);
  }, []);

  const setColorFilter = useCallback((filter: ColorFilterOption) => {
    setColorFilterState(filter);
    updatePreferencesCookie({ colorFilter: filter });
    applyColorFilter(filter);
  }, []);

  const toggleVlibras = useCallback(() => {
    setVlibrasActive((current) => {
      const next = !current;
      updatePreferencesCookie({ vlibras: next });
      return next;
    });
  }, []);

  const resetAccessibility = useCallback(() => {
    setFontSize('normal');
    setColorFilter('none');
    setVlibrasActive(false);
    updatePreferencesCookie({ vlibras: undefined });
  }, [setFontSize, setColorFilter]);

  const setProfile = useCallback((course: CourseId, year: number, customSemester?: number | null) => {
    const maxYear = COURSE_MAX_YEARS[course];
    const validYear = Math.min(Math.max(1, year), maxYear);
    const semester = typeof customSemester === 'number' ? customSemester : validYear * 2;
    const stage = computeJourneyStageFromYear(validYear, course);
    const updated: StudentProfile = { course, year: validYear, semester, stage };
    setProfileState(updated);
    updatePreferencesCookie({ course, year: validYear, semester });
    // Deriva a fase da jornada no mesmo estado React, sem CustomEvent global.
    // Nao escreve o parametro fase na URL, mantendo o comportamento anterior.
    if (stage && VALID_JOURNEY_STAGES.includes(stage)) {
      setJourneyStageState(stage);
    }
  }, []);

  const clearProfile = useCallback(() => {
    setProfileState(defaultProfile);
    updatePreferencesCookie({ course: undefined, year: undefined, semester: undefined });
  }, []);

  const selectJourneyStage = useCallback((newStage: JourneyStage) => {
    setJourneyStageState(newStage);
    try {
      localStorage.setItem(STORAGE_KEYS.JOURNEY_STAGE, newStage);
    } catch {
      // Ignora erros de armazenamento local restrito
    }

    const url = new URL(window.location.href);
    if (newStage === 'all') {
      url.searchParams.delete('fase');
    } else {
      url.searchParams.set('fase', newStage);
    }
    window.history.replaceState({}, '', url.toString());
  }, []);

  return (
    <PreferencesContext.Provider
      value={{
        colorMode,
        setColorMode,
        toggleColorMode,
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
        isLoaded,
        journeyStage,
        selectJourneyStage,
        isJourneyInitialized,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  return useContext(PreferencesContext);
}
