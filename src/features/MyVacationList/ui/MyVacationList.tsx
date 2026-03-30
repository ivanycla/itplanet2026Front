import React, { useEffect, useState } from "react";
import { getMyVaction } from "../api/getMyVacation";
import { updateVacationStatus } from "../api/updateVacationStatus";
import { updateVacation } from "../api/updateVacation";
import type { Vacation, VacantionCreateRequest } from "../../CreateVacationForm/model/types";
import CreateVacationModal from "../../CreateVacationForm/ui/CreateVacationForm";
import styles from "./MyVacationList.module.css";
import {uploadOpportunityImage}  from "../../CreateVacationForm/api/UploadImage.ts";


const MyVacationList: React.FC = () => {
  const [vacancies, setVacancies] = useState<Vacation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingVacancy, setEditingVacancy] = useState<Vacation | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [updatingId, setUpdatingId] = useState<number | null>(null);


const [uploadingId, setUploadingId] = useState<number | null>(null);

  const handleFileChange = async (id: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingId(id);
    try {
      await uploadOpportunityImage(id, file);
      alert("Изображение успешно загружено!");
      fetchVacancies(); // Обновляем список, чтобы увидеть новую картинку
    } catch (err) {
      console.error(err);
      alert("Ошибка при загрузке файла");
    } finally {
      setUploadingId(null);
    }
  };


  const fetchVacancies = async () => {
    setLoading(true);
    try {
      const data = await getMyVaction();
      setVacancies(data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Не удалось загрузить вакансии");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVacancies();
  }, []);

  const handleStatusChange = async (id: number, newStatus: 'OPEN' | 'ARCHIVED' | 'DELETED') => {
    setUpdatingId(id);
    try {
      await updateVacationStatus(id, newStatus);
      // Обновляем локально
      setVacancies(prev => prev.map(v => v.id === id ? { ...v, status: newStatus } : v));
    } catch (err) {
      console.error(err);
      alert("Не удалось изменить статус");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleEdit = (vacancy: Vacation) => {
    setEditingVacancy(vacancy);
    setIsEditModalOpen(true);
  };

  const handleEditSuccess = () => {
    setIsEditModalOpen(false);
    setEditingVacancy(null);
    fetchVacancies(); // обновить список
  };

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  if (loading) return <div className={styles.loading}>Загрузка...</div>;
  if (error) return <div className={styles.error}>{error}</div>;

  if (vacancies.length === 0) {
    return <div className={styles.empty}>У вас пока нет созданных вакансий</div>;
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Мои вакансии</h2>
      <div className={styles.grid}>
        {vacancies.map((vacancy) => {
          const isDeleted = vacancy.status === "DELETED";
          return (
            <div
              key={vacancy.id}
              className={`${styles.card} ${isDeleted ? styles.deletedCard : ""}`}
            >
              <div className={styles.imageContainer}>
                {vacancy.imageUrl ? (
                  <img src={vacancy.imageUrl} className={styles.preview} alt="Vacancy" />
                ) : (
                  <div className={styles.noImage}>Нет изображения</div>
                )}
              </div>
              <div className={styles.cardHeader}>
                <h3 className={styles.titleCard}>{vacancy.title}</h3>
                <span
                  className={`${styles.status} ${
                    vacancy.status === "OPEN"
                      ? styles.open
                      : vacancy.status === "ARCHIVED"
                      ? styles.archived
                      : styles.deleted
                  }`}
                >
                  {vacancy.status === "OPEN"
                    ? "Открыта"
                    : vacancy.status === "ARCHIVED"
                    ? "В архиве"
                    : "Удалена"}
                </span>
              </div>
              <div className={styles.cardBody}>
                <div className={styles.meta}>
                  <span className={styles.type}>{vacancy.type}</span>
                  <span className={styles.format}>{vacancy.workFormat}</span>
                  <span className={styles.salary}>
                    {vacancy.salary.toLocaleString()} ₽
                  </span>
                </div>
                <p className={styles.description}>
                  {vacancy.description.length > 120
                    ? vacancy.description.slice(0, 120) + "..."
                    : vacancy.description}
                </p>
                <div className={styles.location}>
                  📍 {vacancy.city}, {vacancy.exactAddress}
                </div>
                <div className={styles.date}>
                  📅 Опубликовано: {formatDate(vacancy.publishedAt)}
                </div>
             {!isDeleted && (
                  <div className={styles.photoUploadGroup}>
                    <label className={styles.uploadLabel}>
                      {uploadingId === vacancy.id ? "Загрузка..." : "Выбрать фото"}
                      <input 
                        type="file" 
                        accept="image/*"
                        style={{ display: 'none' }} // Прячем стандартный убогий инпут
                        onChange={(e) => handleFileChange(vacancy.id, e)}
                        disabled={uploadingId === vacancy.id}
                      />
                    </label>
                  </div>
                )}
              </div>
              <div className={styles.cardFooter}>
                {isDeleted ? (
                  <button
                    className={styles.restoreBtn}
                    onClick={() => handleStatusChange(vacancy.id, "OPEN")}
                    disabled={updatingId === vacancy.id}
                  >
                    {updatingId === vacancy.id ? "Восстановление..." : "Восстановить"}
                  </button>
                ) : (
                  <>
                    <button
                      className={styles.editBtn}
                      onClick={() => handleEdit(vacancy)}
                      disabled={updatingId === vacancy.id}
                    >
                      Редактировать
                    </button>
                    {vacancy.status === "OPEN" && (
                      <>
                        <button
                          className={styles.archiveBtn}
                          onClick={() => handleStatusChange(vacancy.id, "ARCHIVED")}
                          disabled={updatingId === vacancy.id}
                        >
                          В архив
                        </button>
                        <button
                          className={styles.deleteBtn}
                          onClick={() => handleStatusChange(vacancy.id, "DELETED")}
                          disabled={updatingId === vacancy.id}
                        >
                          Удалить
                        </button>
                      </>
                    )}
                    {vacancy.status === "ARCHIVED" && (
                      <button
                        className={styles.restoreBtn}
                        onClick={() => handleStatusChange(vacancy.id, "OPEN")}
                        disabled={updatingId === vacancy.id}
                      >
                        Восстановить
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Модальное окно редактирования */}
      {editingVacancy && (
        <CreateVacationModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          onSuccess={handleEditSuccess}
          initialData={editingVacancy} // передаём данные для редактирования
          isEditMode={true}
        />
      )}
    </div>
  );
};

export default MyVacationList;