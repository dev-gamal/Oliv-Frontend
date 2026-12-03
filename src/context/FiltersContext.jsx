import { useCallback, useMemo, useState } from 'react';
import { FiltersContext } from './filtersContextDef';

export const FiltersProvider = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentFilter, setCurrentFilter] = useState('all');
  const [selectedOriginCity, setSelectedOriginCity] = useState('');
  const [selectedDestCity, setSelectedDestCity] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [maxPrice, setMaxPrice] = useState(null);

  const resetFilters = useCallback(() => {
    setSearchQuery('');
    setCurrentFilter('all');
    setSelectedOriginCity('');
    setSelectedDestCity('');
    setSelectedSize('');
    setMaxPrice(null);
  }, []);

  const value = useMemo(
    () => ({
      searchQuery,
      setSearchQuery,
      currentFilter,
      setCurrentFilter,
      selectedOriginCity,
      setSelectedOriginCity,
      selectedDestCity,
      setSelectedDestCity,
      selectedSize,
      setSelectedSize,
      maxPrice,
      setMaxPrice,
      resetFilters,
    }),
    [searchQuery, currentFilter, selectedOriginCity, selectedDestCity, selectedSize, maxPrice, resetFilters]
  );

  return <FiltersContext.Provider value={value}>{children}</FiltersContext.Provider>;
};

export default FiltersProvider;
