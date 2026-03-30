import React, { useEffect, useState } from "react";
import type { empoleyerInfoProfile } from "../types/types";
import { getEmployerInfoApi } from "../api/getEmpoleyerInfoApi";
import styles from "./ProfileInfoBlock.module.css";

interface ProfileInfoBlockProps {
  refreshKey?: number;
}

const ProfileInfoBlock: React.FC<ProfileInfoBlockProps> = ({ refreshKey }) => {
  const [info, setInfo] = useState<empoleyerInfoProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProfile = async () => {
      setLoading(true);
      try {
        const data = await getEmployerInfoApi();
        setInfo(data);
      } catch (err) {
        setError("Не удалось загрузить данные профиля");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, [refreshKey]);

  if (loading) return <div className={styles.loading}>Загрузка...</div>;
  if (error) return <div className={styles.error}>{error}</div>;
  if (!info) return null;

  const getStatusText = (status: string) => {
    switch (status) {
      case "VERIFIED":
        return "Верифицирована";
      case "PENDING":
        return "На рассмотрении";
      case "REJECTED":
        return "Отклонена";
      default:
        return status;
    }
  };

  const statusClass = info.verificationStatus?.toLowerCase();

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        {info.logoUrl ? (
          <img src={info.logoUrl} alt="Логотип компании" className={styles.logo} />
        ) : (
          <div className={styles.logoPlaceholder}>🏢</div>
        )}
        <h2 className={styles.companyName}>{info.companyName}</h2>
      </div>
      <div className={styles.content}>
        <p className={styles.description}>{info.description || "Описание отсутствует"}</p>
        <div className={styles.details}>
          <div className={styles.detailRow}>
            <span className={styles.label}>ИНН:</span>
            <span>{info.inn}</span>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.label}>Отрасль:</span>
            <span>{info.industry || "—"}</span>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.label}>Сайт:</span>
            {info.website ? (
              <a href={info.website} target="_blank" rel="noopener noreferrer">
                {info.website}
              </a>
            ) : (
              <span>—</span>
            )}
          </div>
          <div className={styles.detailRow}>
            <span className={styles.label}>Статус:</span>
            <span className={`${styles.status} ${styles[statusClass]}`}>
              {getStatusText(info.verificationStatus)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileInfoBlock;