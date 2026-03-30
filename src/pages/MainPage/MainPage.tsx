// pages/MainPage/ui/MainPage.tsx
import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getVacationList } from '../../widgets/VacationsList/api/GetVacationList';
import type { VacationFilters } from '../../widgets/VacationsList/api/GetVacationList';
// путь к API
import Header from '../../widgets/Header/Header';
import VacancyFilters from "../../features/VacancyFilters/VacancyFilters";
import VacationsList from '../../widgets/VacationsList/ui/VacationsList';
import MapVacancies from "../../widgets/Map/MapVacations";
import styles from './MainPage.module.css';

const MainPage: React.FC = () => {
  // Состояние формы фильтров (вводимые значения)
  const [filtersForm, setFiltersForm] = useState<VacationFilters>({
    city: '',
    format: '',
    tag: '',
    minSalary: '',
  });
  // Состояние фильтров, отправляемых в запрос
  const [submittedFilters, setSubmittedFilters] = useState<VacationFilters>({
    city: '',
    format: '',
    tag: '',
    minSalary: '',
  });

  const { data, isLoading, error } = useQuery({
    queryKey: ['vacationsList', submittedFilters],
    queryFn: () => getVacationList(submittedFilters),
  });

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFiltersForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSearch = () => {
    setSubmittedFilters({ ...filtersForm });
  };

  const handleReset = () => {
    const empty = { city: '', format: '', tag: '', minSalary: '' };
    setFiltersForm(empty);
    setSubmittedFilters(empty);
  };

  // Преобразуем данные для карты
  const mapMarkers = data
    ?.filter(v => v.latitude && v.longitude)
    .map(v => ({
      id: v.id,
      lat: v.latitude,
      lng: v.longitude,
      title: v.title,
      description: v.description,
      salary: v.salary,
      workFormat: v.workFormat,
      city: v.city,
      exactAddress: v.exactAddress,
      deadline: v.deadline,
      imageUrl: v.imageUrl,
      type: v.type,
    })) || [];

  return (
    <>
      <Header />
      <div className={styles.main}>
        <VacancyFilters
          filters={filtersForm}
          onFilterChange={handleFilterChange}
          onSearch={handleSearch}
          onReset={handleReset}
        />
        <div className={styles.layout}>
          <div className={styles.mapColumn}>
            <MapVacancies markers={mapMarkers} />
          </div>
          <div className={styles.listColumn}>
            <VacationsList
              vacancies={data || []}
              isLoading={isLoading}
              error={error?.message}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default MainPage;