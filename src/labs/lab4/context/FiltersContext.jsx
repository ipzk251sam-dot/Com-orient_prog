import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';

export const INITIAL_FILTERS = {
  search: '',
  minMagnitude: '2.5',
  orderBy: 'time',
  limit: '25',
};

const FiltersContext = createContext(null);

export function FiltersProvider({ children }) {
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  const updateFilters = useCallback((nextValues) => {
    setFilters(nextValues);
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(INITIAL_FILTERS);
  }, []);

  const value = useMemo(
    () => ({
      filters,
      setFilters: updateFilters,
      resetFilters,
    }),
    [filters, updateFilters, resetFilters]
  );

  return <FiltersContext.Provider value={value}>{children}</FiltersContext.Provider>;
}

export function useFilters() {
  const ctx = useContext(FiltersContext);
  if (!ctx) {
    throw new Error('useFilters має використовуватися всередині FiltersProvider');
  }
  return ctx;
}