// widgets/VacancyFilters/ui/VacancyFilters.tsx
import React from 'react';
import styles from './VacancyFilters.module.css';

interface Filters {
  city: string;
  format: string;
  tag: string;
  minSalary: number | '';
}

interface VacancyFiltersProps {
  filters: Filters;
  onFilterChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onSearch: () => void;
  onReset: () => void;
}

const VacancyFilters: React.FC<VacancyFiltersProps> = ({
  filters,
  onFilterChange,
  onSearch,
  onReset,
}) => {
  return (
    <div className={styles.filters}>
      <input
        type="text"
        name="city"
        placeholder="Город"
        value={filters.city}
        onChange={onFilterChange}
        className={styles.filterInput}
      />
      <select
        name="format"
        value={filters.format}
        onChange={onFilterChange}
        className={styles.filterSelect}
      >
        <option value="">Формат работы</option>
        <option value="OFFICE">Офис</option>
        <option value="REMOTE">Удалённо</option>
        <option value="HYBRID">Гибрид</option>
      </select>
      <input
        type="text"
        name="tag"
        placeholder="Тег (например, Java)"
        value={filters.tag}
        onChange={onFilterChange}
        className={styles.filterInput}
      />
      <input
        type="number"
        name="minSalary"
        placeholder="Мин. зарплата"
        value={filters.minSalary}
        onChange={onFilterChange}
        className={styles.filterInput}
      />
      <button onClick={onSearch} className={styles.searchBtn}>Поиск</button>
      <button onClick={onReset} className={styles.resetBtn}>Сбросить</button>
    </div>
  );
};

export default VacancyFilters;