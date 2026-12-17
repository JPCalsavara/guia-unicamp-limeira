import React from 'react';
import { selectionJourneyData, veteransNetworkData } from '@/data/careerExpanded';
import { SelectionJourneyTrail } from '@/components/SelectionJourneyTrail/SelectionJourneyTrail';

// Trilha do processo seletivo e rede de veteranos, lidas de src/data/careerExpanded.
export function SelectionTrail() {
  return <SelectionJourneyTrail stages={selectionJourneyData} veterans={veteransNetworkData} />;
}
