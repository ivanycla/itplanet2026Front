import React, { useEffect, useState } from "react";
import { getNotificationList } from "../api/GetAndReadNotification";
import { getFriendRequests, acceptFriendRequest, rejectFriendRequest } from "../../Friends/api/getAccepteRejectFriends";
import type { notification } from "../model/types";
import styles from "./Notifications.module.css";

const Notifications: React.FC = () => {
  const [notifications, setNotifications] = useState<notification[]>([]);
  const [friendRequests, setFriendRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [processing, setProcessing] = useState<number | null>(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [notifs, requests] = await Promise.all([
        getNotificationList(),
        getFriendRequests(),
      ]);
      setNotifications(notifs);
      setFriendRequests(requests);
      console.log('Notifs:', notifs);
console.log('Requests:', requests);
    } catch (err) {
      console.error(err);
      setError("Не удалось загрузить данные");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    
  }, []);

  const handleAccept = async (seekerId: number) => {
    setProcessing(seekerId);
    try {
      await acceptFriendRequest(seekerId);
      // Удаляем запрос из списка
      setFriendRequests(prev => prev.filter(req => req.id !== seekerId));
      // Можно добавить уведомление об успехе
    } catch (err) {
      console.error(err);
      alert("Не удалось принять запрос");
    } finally {
      setProcessing(null);
    }
  };

  const handleReject = async (seekerId: number) => {
    setProcessing(seekerId);
    try {
      await rejectFriendRequest(seekerId);
      setFriendRequests(prev => prev.filter(req => req.id !== seekerId));
    } catch (err) {
      console.error(err);
      alert("Не удалось отклонить запрос");
    } finally {
      setProcessing(null);
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) return <div className={styles.loading}>Загрузка...</div>;
  if (error) return <div className={styles.error}>{error}</div>;

  return (
    <div className={styles.container}>
      {/* Запросы в друзья */}
      {friendRequests.length > 0 && (
        <>
          <h3 className={styles.title}>Запросы в друзья</h3>
          <ul className={styles.list}>
            {friendRequests.map((req) => (
              <li key={req.id} className={styles.requestItem}>
                <div className={styles.requestInfo}>
                  <span className={styles.userName}>{req.displayName || req.name}</span>
                  <span className={styles.userEmail}>{req.email}</span>
                </div>
                <div className={styles.requestActions}>
                  <button
                    className={styles.acceptBtn}
                    onClick={() => handleAccept(req.id)}
                    disabled={processing === req.id}
                  >
                    Принять
                  </button>
                  <button
                    className={styles.rejectBtn}
                    onClick={() => handleReject(req.id)}
                    disabled={processing === req.id}
                  >
                    Отклонить
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      {/* Обычные уведомления */}
      <h3 className={styles.title}>Уведомления</h3>
      {notifications.length === 0 ? (
        <p className={styles.empty}>Нет новых уведомлений</p>
      ) : (
        <ul className={styles.list}>
          {notifications.map((notif) => (
            <li key={notif.id} className={`${styles.item} ${!notif.isRead ? styles.unread : ""}`}>
              <div className={styles.message}>{notif.message}</div>
              <div className={styles.date}>{formatDate(notif.createdAt)}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Notifications;