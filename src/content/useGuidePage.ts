'use client';

import { useMemo } from 'react';
import { usePreferences } from '@/modules/preferences';
import { getGuidePage, type GuidePageSlug } from './index';

// Conteudo da pagina para o curso salvo nas preferencias. Troca na hora quando
// o estudante muda de curso, sem recarregar a pagina.
export function useGuidePage(slug: GuidePageSlug) {
  const { profile } = usePreferences();
  return useMemo(() => getGuidePage(slug, profile.course), [slug, profile.course]);
}
