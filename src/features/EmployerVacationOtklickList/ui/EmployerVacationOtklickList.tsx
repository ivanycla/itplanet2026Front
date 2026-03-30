import { useEffect, useState } from "react";
import type { Otklick } from "../../../widgets/DetailPageInfoWidget/types/types";
import { VacationOtclikListApi } from "../api/GetVacationOtclickList";
import { updateApplicationStatus } from "../api/AcceptRejectSeeker";
import styles from "./EmployerVacationOtlickList.module.css";

const EmployerVacationOtclickList = () => {
  const [applications, setApplications] = useState<Otklick[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const data = await VacationOtclikListApi();
      setApplications(data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Не удалось загрузить отклики");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleStatusChange = async (appId: number, newStatus: 'ACCEPTED' | 'REJECTED') => {
    setUpdatingId(appId);
    try {
      const updated = await updateApplicationStatus(appId, newStatus);
      // Обновляем список (заменяем изменённый элемент)
      setApplications(prev =>
        prev.map(app => (app.applicationId === appId ? updated : app))
      );
    } catch (err) {
      console.error(err);
      alert("Ошибка при изменении статуса");
    } finally {
      setUpdatingId(null);
    }
  };

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  const getStatusText = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'ACCEPTED': return 'Принят';
      case 'REJECTED': return 'Отклонён';
      case 'RESERVE': return 'Резерв';
      default: return status || 'Новый';
    }
  };

  const getStatusClass = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'ACCEPTED': return styles.statusAccepted;
      case 'REJECTED': return styles.statusRejected;
      case 'RESERVE': return styles.statusReserve;
      default: return styles.statusDefault;
    }
  };

  if (loading) return <div className={styles.loading}>Загрузка...</div>;
  if (error) return <div className={styles.error}>{error}</div>;

  if (applications.length === 0) {
    return <div className={styles.empty}>Нет откликов</div>;
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Отклики на вакансии</h2>
      <div className={styles.list}>
        {applications.map((app) => (
          <div key={app.applicationId} className={styles.card}>
            <div className={styles.cardHeader}>
              <h3 className={styles.opportunityTitle}>{app.opportunityTitle}</h3>
              <span className={styles.companyName}>{app.companyName}</span>
            </div>

            <div className={styles.cardBody}>
             <div className={styles.infoRow}>
  <span className={styles.label}>Соискатель:</span>
  <span className={styles.seekerName}>
    {app.seekerName}
    {app.recommendations && app.recommendations.length > 0 && (
      <span
        className={styles.recommendationsBadge}
        title={app.recommendations.map(r => r.from).join(', ')}
      >
        🔥 {app.recommendations.length}
      </span>
    )}
  </span>
</div>

              {app.coverLetter && (
                <div className={styles.infoRow}>
                  <span className={styles.label}>Сопроводительное письмо:</span>
                  <p className={styles.coverLetter}>{app.coverLetter}</p>
                </div>
              )}

              <div className={styles.infoRow}>
                <span className={styles.label}>Дата отклика:</span>
                <span className={styles.date}>{formatDate(app.appliedAt)}</span>
              </div>

              <div className={styles.infoRow}>
                <span className={styles.label}>Текущий статус:</span>
                <span className={`${styles.statusBadge} ${getStatusClass(app.status)}`}>
                  {getStatusText(app.status)}
                </span>
              </div>
              

              <div className={styles.actions}>
                <button
                  className={styles.acceptBtn}
                  onClick={() => handleStatusChange(app.applicationId, 'ACCEPTED')}
                  disabled={updatingId === app.applicationId || app.status === 'ACCEPTED'}
                >
                  {updatingId === app.applicationId ? 'Обновление...' : 'Принять'}
                </button>
                <button
                  className={styles.rejectBtn}
                  onClick={() => handleStatusChange(app.applicationId, 'REJECTED')}
                  disabled={updatingId === app.applicationId || app.status === 'REJECTED'}
                >
                  {updatingId === app.applicationId ? 'Обновление...' : 'Отклонить'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmployerVacationOtclickList;