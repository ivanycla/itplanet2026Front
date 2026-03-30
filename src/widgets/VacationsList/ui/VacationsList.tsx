// widgets/VacationsList/ui/VacationsList.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import styles from './VacationList.module.css';
import type { Vacation } from '../../../features/CreateVacationForm/model/types';


const formatDate = (dateString?: string) => {
  if (!dateString) return 'не указан';
  const date = new Date(dateString);
  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

interface Vacancy {
  id: number;
  title: string;
  exactAddress: string;
  city: string;
  workFormat: string;
  status: string;
  deadline: string;
  imageUrl?:string;
}

interface VacationsListProps {
  vacancies: Vacancy[];
  isLoading?: boolean;
  error?: string | null;
}

const VacationsList: React.FC<VacationsListProps> = ({ vacancies, isLoading, error }) => {
  if (isLoading) return <div className={styles.loading}>Загрузка...</div>;
  if (error) return <div className={styles.error}>Ошибка загрузки</div>;

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Вакансии и стажировки</h2>
      <div className={styles.grid}>
        {vacancies.map((vacancy) => (
          <div key={vacancy.id} className={styles.card}>
            <Link to={`/vacation/${vacancy.id}`} className={styles.cardLink}>
              <div className={styles.imagePlaceholder}>
                <img src={vacancy.imageUrl} alt="" />
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{vacancy.title}</h3>
                <div className={styles.addressWrapper}>
                  <span className={styles.address}>{vacancy.exactAddress}</span>
                </div>
                <div className={styles.cardDetails}>
                  <span className={styles.city}>{vacancy.city}</span>
                  <span className={styles.format}>{vacancy.workFormat}</span>
                  <span className={`${styles.status} ${vacancy.status === 'OPEN' ? styles.statusOpen : ''}`}>
                    {vacancy.status === 'OPEN' ? 'Открыта' : vacancy.status}
                  </span>
                </div>
                <div className={styles.deadlineWrapper}>
                  <span className={styles.deadline}>Дедлайн: {formatDate(vacancy.deadline)}</span>
                </div>
                <div className={styles.cardFooter}>
                  
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VacationsList;