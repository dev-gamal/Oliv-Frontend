import { useContext } from 'react';
import { FiltersContext } from '../context/filtersContextDef';

export function useFilters() {
  const ctx = useContext(FiltersContext);
  if (!ctx) {
    throw new Error('useFilters must be used within a FiltersProvider');
  }
  return ctx;
}
