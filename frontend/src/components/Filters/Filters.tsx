import { useEffect, useState } from 'react';
import type { WatchCategory, WatchFilters } from '../../types/watch';
import { fetchCategories, fetchBrands, categoryLabels } from '../../services/api';
import './Filters.css';

export interface FiltersProps {
  filters: WatchFilters;
  onChange: (filters: WatchFilters) => void;
  total?: number;
}

export function Filters({ filters, onChange, total }: FiltersProps) {
  const [categories, setCategories] = useState<string[]>([]);
  const [brands, setBrands] = useState<string[]>([]);

  useEffect(() => {
    Promise.all([fetchCategories(), fetchBrands()])
      .then(([cats, brds]) => {
        setCategories(cats);
        setBrands(brds);
      })
      .catch(console.error);
  }, []);

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value as WatchCategory | '';
    onChange({ ...filters, category: value || undefined });
  };

  const handleBrandChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    onChange({ ...filters, brand: value || undefined });
  };

  const handleStockChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...filters, inStock: e.target.checked ? true : undefined });
  };

  const handleClearFilters = () => {
    onChange({});
  };

  const hasActiveFilters = filters.category || filters.brand || filters.inStock;

  return (
    <div className="filters">
      <div className="filters__controls">
        <div className="filters__group">
          <label htmlFor="category-filter" className="filters__label">
            Categoría
          </label>
          <select
            id="category-filter"
            className="filters__select"
            value={filters.category || ''}
            onChange={handleCategoryChange}
          >
            <option value="">Todas</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {categoryLabels[cat] || cat}
              </option>
            ))}
          </select>
        </div>

        <div className="filters__group">
          <label htmlFor="brand-filter" className="filters__label">
            Marca
          </label>
          <select
            id="brand-filter"
            className="filters__select"
            value={filters.brand || ''}
            onChange={handleBrandChange}
          >
            <option value="">Todas</option>
            {brands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
        </div>

        <div className="filters__group filters__group--checkbox">
          <label className="filters__checkbox-label">
            <input
              type="checkbox"
              checked={filters.inStock || false}
              onChange={handleStockChange}
              className="filters__checkbox"
            />
            <span className="filters__checkbox-custom"></span>
            Solo disponibles
          </label>
        </div>

        {hasActiveFilters && (
          <button 
            className="filters__clear"
            onClick={handleClearFilters}
            aria-label="Limpiar filtros"
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {total !== undefined && (
        <div className="filters__results">
          <span className="filters__count">
            {total} {total === 1 ? 'reloj' : 'relojes'}
          </span>
        </div>
      )}
    </div>
  );
}

export default Filters;
