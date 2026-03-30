import React, { useEffect, useState } from "react";
import { GetDetailInfo } from "../api/GetDetailInfo";
import type { DetailVacation } from "../types/types";
import styles from "./DetailPageInfoWidget.module.css";
import EmployerModalInfoForUsers from "../../../features/EmployerModalInfoForUsers/ui/EmployerModalInfoForUsers";
import { applyToVacancy } from "../api/OtckickApi";
import { removeFavorite, addFavorite } from "../../../features/Favorites/api/FavoritesApi";
import { recommendFriend } from "../api/GetDetailInfo";
import { getFriendsList } from "../../../features/Friends/api/getAccepteRejectFriends";

interface DtailPageInfoWidgetProps {
  id: number;
}

const DtailPageInfoWidget: React.FC<DtailPageInfoWidgetProps> = ({ id }) => {
  const [info, setInfo] = useState<DetailVacation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [applying, setApplying] = useState(false);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isRecommendModalOpen, setIsRecommendModalOpen] = useState(false);
  const [friends, setFriends] = useState<any[]>([]);
  const [selectedFriendId, setSelectedFriendId] = useState<number | ''>('');
  const [recommendMsg, setRecommendMsg] = useState('');
  const [recommending, setRecommending] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await GetDetailInfo(id);
        setInfo(data);
        setIsFavorite(data.isFavorite);
      } catch (err) {
        console.error(err);
        setError("Не удалось загрузить данные");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleFavoriteToggle = async () => {
    try {
      if (isFavorite) {
        await removeFavorite(info!.id);
        setIsFavorite(false);
      } else {
        await addFavorite(info!.id);
        setIsFavorite(true);
      }
    } catch (err) {
      console.error(err);
      alert('Не удалось изменить статус избранного');
    }
  };

  const handleApply = async () => {
    setApplying(true);
    try {
      await applyToVacancy(info!.id, coverLetter.trim() || undefined);
      alert('Отклик отправлен!');
      setIsApplyModalOpen(false);
    } catch (err) {
      console.error(err);
      alert('Не удалось отправить отклик');
    } finally {
      setApplying(false);
    }
  };

  const openRecommendModal = async () => {
    setIsRecommendModalOpen(true);
    try {
      const data = await getFriendsList();
      setFriends(data);
    } catch (err) {
      console.error("Не удалось загрузить список друзей");
      alert("Не удалось загрузить список друзей");
    }
  };

  const handleRecommend = async () => {
    if (!selectedFriendId) return alert("Выберите друга");
    setRecommending(true);
    try {
      await recommendFriend(Number(selectedFriendId), info!.id, recommendMsg);
      alert("Рекомендация успешно отправлена!");
      setIsRecommendModalOpen(false);
      setRecommendMsg('');
      setSelectedFriendId('');
    } catch (err) {
      alert("Ошибка при отправке рекомендации");
    } finally {
      setRecommending(false);
    }
  };

  if (loading) return <div className={styles.loading}>Загрузка...</div>;
  if (error) return <div className={styles.error}>{error}</div>;
  if (!info) return null;

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  return (
    <div className={styles.container}>
      {/* Левая колонка — фото офиса + информация о компании */}
      <div className={styles.leftColumn}>
        <div className={styles.officePhoto}>
          {info.imageUrl ? (
            <img src={info.imageUrl} alt="Офис компании" className={styles.officeImage} />
          ) : (
            <div className={styles.photoPlaceholder}>🏢 Фото офиса</div>
          )}
        </div>
        <div className={styles.companyCard}>
          <div className={styles.companyLogoWrapper}>
            {info.employerLogoUrl ? (
              <img
                src={info.employerLogoUrl}
                alt={info.companyName}
                className={styles.companyLogo}
              />
            ) : (
              <div className={styles.logoPlaceholder}>🏢</div>
            )}
          </div>
          <h3 className={styles.companyName}>{info.companyName}</h3>
          {info.website && (
            <a
              href={info.website}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.companyWebsite}
            >
              {info.website}
            </a>
          )}
          <p className={styles.companyDescription}>
            {info.companyDescription?.length > 100
              ? info.companyDescription.slice(0, 100) + '...'
              : info.companyDescription || "Описание компании отсутствует"}
          </p>
          <button className={styles.detailsBtn} onClick={() => setIsModalOpen(true)}>
            Подробнее о компании
          </button>
        </div>
      </div>

      {/* Центральная колонка — детали вакансии */}
      <div className={styles.centerColumn}>
        <div className={styles.vacancyCard}>
          <h1 className={styles.title}>{info.title}</h1>
          <div className={styles.meta}>
            <span className={styles.salary}>{info.salary.toLocaleString()} ₽</span>
            <span className={styles.type}>{info.type}</span>
            <span className={styles.format}>{info.workFormat}</span>
          </div>
          <div className={styles.location}>
            <span>Адрес: {info.city}, {info.exactAddress}</span>
          </div>
          <div className={styles.description}>
            <h4>Описание</h4>
            <p>{info.description}</p>
          </div>
        </div>
      </div>

      {/* Правая колонка — дополнительная информация */}
      <div className={styles.rightColumn}>
        <div className={styles.infoCard}>
          <div className={styles.dates}>
            <p><span> Опубликовано:</span> {formatDate(info.publishedAt)}</p>
            <p><span> Дедлайн:</span> {formatDate(info.deadline)}</p>
          </div>
          <div className={styles.status}>
            <span className={`${styles.statusBadge} ${info.status === "OPEN" ? styles.open : styles.closed}`}>
              {info.status === "OPEN" ? "Открыта" : "Закрыта"}
            </span>
          </div>
          <div className={styles.actions}>
            <button className={styles.favoriteBtn} onClick={handleFavoriteToggle}>
              {isFavorite ? '❤️ В избранном' : '🤍 В избранное'}
            </button>
            <button className={styles.recommendBtn} onClick={openRecommendModal}>
              🤝 Рекомендовать друга
            </button>
            <button className={styles.applyBtn} onClick={() => setIsApplyModalOpen(true)}>
              Откликнуться
            </button>
          </div>
        </div>
        <EmployerModalInfoForUsers
          employerId={info.employerId}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </div>

      {/* Модалка отклика */}
      {isApplyModalOpen && (
        <div className={styles.modalOverlay} onClick={() => setIsApplyModalOpen(false)}>
          <div className={styles.applyModal} onClick={e => e.stopPropagation()}>
            <h3>Отклик на вакансию</h3>
            <textarea
              placeholder="Сопроводительное письмо (необязательно)"
              value={coverLetter}
              onChange={e => setCoverLetter(e.target.value)}
              rows={4}
            />
            <div className={styles.modalActions}>
              <button onClick={() => setIsApplyModalOpen(false)}>Отмена</button>
              <button onClick={handleApply} disabled={applying}>
                {applying ? 'Отправка...' : 'Отправить'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Модалка рекомендации */}
      {isRecommendModalOpen && (
        <div className={styles.modalOverlay} onClick={() => setIsRecommendModalOpen(false)}>
          <div className={styles.applyModal} onClick={e => e.stopPropagation()}>
            <h3>Рекомендовать друга</h3>
            <div className={styles.field}>
              <label>Выберите друга из списка:</label>
              <select
                value={selectedFriendId}
                onChange={e => setSelectedFriendId(e.target.value as any)}
                className={styles.friendSelect}
              >
                <option value="">-- Выберите друга --</option>
                {friends.map(f => (
                  <option key={f.id} value={f.id}>{f.displayName}</option>
                ))}
              </select>
            </div>
            <div className={styles.field} style={{marginTop: '1rem'}}>
              <label>Ваше сообщение:</label>
              <textarea
                placeholder="Почему вы его рекомендуете?"
                value={recommendMsg}
                onChange={e => setRecommendMsg(e.target.value)}
                rows={4}
              />
            </div>
            <div className={styles.modalActions}>
              <button onClick={() => setIsRecommendModalOpen(false)}>Отмена</button>
              <button
                onClick={handleRecommend}
                disabled={recommending || !selectedFriendId}
                className={styles.confirmRecommendBtn}
              >
                {recommending ? 'Отправка...' : 'Отправить рекомендацию'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DtailPageInfoWidget;