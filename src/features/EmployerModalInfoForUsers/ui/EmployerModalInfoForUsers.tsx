import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { getEmployerInfoById } from '../api/getEmployerInfoById';
import { subscribeApi } from '../api/subscribeApi';
import type { EmployerInfo } from '../model/types';
import styles from './EmployerModalInfoForUsers.module.css';

interface EmployerModalInfoForUsersProps {
  isOpen: boolean;
  onClose: () => void;
  employerId: number;
}

const EmployerModalInfoForUsers: React.FC<EmployerModalInfoForUsersProps> = ({
  isOpen,
  onClose,
  employerId,
}) => {
  const [employer, setEmployer] = useState<EmployerInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [subscribing, setSubscribing] = useState(false); // новое состояние

  useEffect(() => {
    if (!isOpen) return;
    setLoading(true);
    setError(null);
    getEmployerInfoById(employerId)
      .then(setEmployer)
      .catch(err => {
        console.error(err);
        setError('Не удалось загрузить информацию о работодателе');
      })
      .finally(() => setLoading(false));
  }, [isOpen, employerId]);

  const handleSubscribe = async () => {
    setSubscribing(true);
    try {
      await subscribeApi(employerId);
      alert('Вы подписались на обновления компании');
      // Можно также обновить состояние подписки в UI, если бэкенд возвращает статус
    } catch (err) {
      console.error(err);
      alert('Не удалось подписаться. Попробуйте позже.');
    } finally {
      setSubscribing(false);
    }
  };

  if (!isOpen) return null;

  const renderContent = () => {
    if (loading) return <div className={styles.loading}>Загрузка...</div>;
    if (error) return <div className={styles.error}>{error}</div>;
    if (!employer) return null;

    const getStatusText = (status: string) => {
      switch (status) {
        case 'VERIFIED': return 'Верифицирована';
        case 'PENDING': return 'На рассмотрении';
        case 'REJECTED': return 'Отклонена';
        default: return status;
      }
    };
    const statusClass = employer.verificationStatus.toLowerCase();

    return (
      <div className={styles.modalContent}>
        <div className={styles.header}>
          {employer.logoUrl ? (
            <img src={employer.logoUrl} alt={employer.companyName} className={styles.logo} />
          ) : (
            <div className={styles.logoPlaceholder}>🏢</div>
          )}
          <h2 className={styles.companyName}>{employer.companyName}</h2>
        </div>
        <div className={styles.details}>
         
          <div className={styles.detailRow}>
            <span className={styles.label}>Отрасль:</span>
            <span>{employer.industry || '—'}</span>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.label}>Сайт:</span>
            {employer.website ? (
              <a href={employer.website} target="_blank" rel="noopener noreferrer">
                {employer.website}
              </a>
            ) : (
              <span>—</span>
            )}
          </div>
          <div className={styles.detailRow}>
            <span className={styles.label}>Статус:</span>
            <span className={`${styles.status} ${styles[statusClass]}`}>
              {getStatusText(employer.verificationStatus)}
            </span>
          </div>
          <div className={styles.description}>
            <span className={styles.label}>Описание:</span>
            <p>{employer.description || 'Описание отсутствует'}</p>
          </div>
        </div>
        <div className={styles.actions}>
          <button
            onClick={handleSubscribe}
            disabled={subscribing}
            className={styles.subscribeButton}
          >
            {subscribing ? 'Подписка...' : 'Подписаться'}
          </button>
        </div>
      </div>
    );
  };

  return ReactDOM.createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>✕</button>
        {renderContent()}
      </div>
    </div>,
    document.body
  );
};

export default EmployerModalInfoForUsers;