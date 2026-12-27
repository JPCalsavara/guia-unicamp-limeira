'use client';

import { createContext, useContext } from 'react';

// Registra interacoes de blocos na telemetria do topico da secao, quando a
// secao e rastreada.
export const TopicActionContext = createContext<((action: string) => void) | null>(null);

export function useTopicAction() {
  return useContext(TopicActionContext);
}
