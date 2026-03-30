import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import { getPendingList } from "../api/PendingEmployesApi";
import ApproveBtn from "../../../entites/Admin/AproveRejectBtns/AproveBtn/ui/AproveBtn";
import RejectBtn from "../../../entites/Admin/AproveRejectBtns/RejectBtn/ui/RejectBtn";
import styles from "./PendingEmployes.module.css";

const PendingEmployesList = () => {
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["pendingEmployers"],
    queryFn: () => getPendingList(),
  });

  const handleActionSuccess = async (message: string) => {
    setSuccessMessage(message);
    await refetch(); // немедленно перезапрашиваем данные
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  if (isLoading) return <div className={styles.loading}>Загрузка...</div>;
  if (error) return <div className={styles.error}>Ошибка загрузки</div>;

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Ожидают подтверждения</h2>

      {successMessage && (
        <div className={styles.successToast}>{successMessage}</div>
      )}

      <div className={styles.cardGrid}>
        {data?.map((employer) => (
          <div key={employer.id} className={styles.card}>
            <div className={styles.cardHeader}>
              {employer.logoUrl ? (
                <img
                  src={employer.logoUrl}
                  alt={`${employer.companyName} logo`}
                  className={styles.logo}
                />
              ) : (
                <div className={styles.logoPlaceholder}>🏢</div>
              )}
              <h3 className={styles.companyName}>{employer.companyName}</h3>
            </div>
            <div className={styles.cardBody}>
              <p className={styles.description}>
                {employer.description || "Описание отсутствует"}
              </p>
              <div className={styles.details}>
                <span className={styles.detailItem}>
                  <strong>ИНН:</strong> {employer.inn}
                </span>
                <span className={styles.detailItem}>
                  <strong>Отрасль:</strong> {employer.industry || "—"}
                </span>
                <span className={styles.detailItem}>
                  <strong>Сайт:</strong>{" "}
                  {employer.website ? (
                    <a
                      href={employer.website}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {employer.website}
                    </a>
                  ) : (
                    "—"
                  )}
                </span>
                <span
                  className={`${styles.status} ${
                    styles[employer.verificationStatus?.toLowerCase()]
                  }`}
                >
                  {employer.verificationStatus || "На рассмотрении"}
                </span>
                <div className={styles.buttonRow}>
                  <ApproveBtn
                    id={employer.id}
                    onSuccess={() =>
                      handleActionSuccess("Компания успешно одобрена!")
                    }
                  />
                  <RejectBtn
                    id={employer.id}
                    onSuccess={() =>
                      handleActionSuccess("Заявка отклонена.")
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PendingEmployesList;