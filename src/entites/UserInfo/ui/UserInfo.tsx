import React, { useEffect, useState } from "react";
import { getUserInfo } from "../api/getUserInfo";
import type { userInfo } from "../types/type"; 
import styles from "./UserInfo.module.css";





interface UserInfoProps {
  refreshKey?: number; 
}

const UserInfo: React.FC<UserInfoProps> = ({ refreshKey }) => {
  const [info, setInfo] = useState<userInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProfile = async () => {
      setLoading(true);
      try {
        const data = await getUserInfo();
        setInfo(data);
      } catch (err) {
        console.error(err);
        setError("Не удалось загрузить данные профиля");
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, [refreshKey]); // перезагружаем при изменении refreshKey

  if (loading) return <div className={styles.loading}>Загрузка...</div>;
  if (error) return <div className={styles.error}>{error}</div>;
  if (!info) return null;
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.avatarPlaceholder}>
          <span className={styles.avatarIcon}>👤</span>
        </div>
        <h2 className={styles.userName}>{info.name}</h2>
      </div>
      <div className={styles.content}>
        <div className={styles.details}>
          <div className={styles.detailRow}>
            <span className={styles.label}>Email:</span>
            <span>{info.email}</span>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.label}>Университет:</span>
            <span>{info.university || "—"}</span>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.label}>Год выпуска:</span>
            <span>{info.graduationYear || "—"}</span>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.label}>Резюме:</span>
            <span className={styles.resumeText}>
              {info.resumeText || "не указано"}
            </span>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.label}>Статус резюме:</span>
            <span className={info.isPublic ? styles.public : styles.private}>
              {info.isPublic ? "Публичное" : "Скрытое"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserInfo;