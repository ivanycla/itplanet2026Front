import React, { useEffect, useState } from "react";
import { VacationApplyListApi } from "../api/VacationApplySeekerList";
import type { Otklick } from "../../../widgets/DetailPageInfoWidget/types/types";
import styles from "./VacationApplySeekerList.module.css";
import EmployerModalInfoForUsers from "../../EmployerModalInfoForUsers/ui/EmployerModalInfoForUsers";

const VacationApplySeekerList: React.FC = () => {
  const [applications, setApplications] = useState<Otklick[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modalEmployer,setModalEmployer] = useState(false)
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const data = await VacationApplyListApi();
        setApplications(data);
      } catch (err) {
        console.error(err);
        setError("Не удалось загрузить историю откликов");
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const getStatusColor = (status: string) => {
    switch (status?.toUpperCase()) {
      case "ACCEPTED":
        return styles.statusAccepted;
      case "REJECTED":
        return styles.statusRejected;
      case "RESERVE":
        return styles.statusReserve;
      default:
        return styles.statusDefault;
    }
  };

  const getStatusText = (status: string) => {
    switch (status?.toUpperCase()) {
      case "ACCEPTED":
        return "Принят";
      case "REJECTED":
        return "Отклонён";
      case "RESERVE":
        return "Резерв";
      default:
        return status || "Неизвестно";
    }
  };

  if (loading) return <div className={styles.loading}>Загрузка...</div>;
  if (error) return <div className={styles.error}>{error}</div>;

  if (applications.length === 0) {
    return <div className={styles.empty}>У вас пока нет откликов</div>;
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Мои отклики</h2>
      <div className={styles.list}>
        {applications.map((app) => (
          <div key={app.applicationId} className={styles.card}>
            <div className={styles.cardHeader}>
              <h3 className={styles.opportunityTitle}>{app.opportunityTitle}</h3>
              <span className={styles.companyName} onClick={()=>setModalEmployer(!modalEmployer)}>{app.companyName}</span>
            </div>

            <div className={styles.cardBody}>
              <div className={styles.infoRow}>
                <span className={styles.label}>Статус отклика:</span>
                <span className={`${styles.statusBadge} ${getStatusColor(app.status)}`}>
                  {getStatusText(app.status)}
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

              {/* Плашка "Вакансия удалена/закрыта" – если приходит поле opportunityStatus */}
              {(app as any).opportunityStatus === "DELETED" && (
                <div className={styles.deletedBadge}>Вакансия удалена/закрыта</div>
              )}
            </div>
            {modalEmployer && (
         <EmployerModalInfoForUsers
        employerId={app.applicationId}
        isOpen={modalEmployer}
        onClose={() => setModalEmployer(false)}
        />
      )}
          </div>
        ))}
      </div>
      
    </div>
  );
};

export default VacationApplySeekerList;