import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { getSeekerDetailedProfile } from "../../OtherSeekerProfile/api/GetSeekerDetailed";
import { updateSeekerProfile } from "../api/updateUser";
import styles from "./AdminUserModal.module.css"; // Используем те же стили + добавим для форм

interface AdminSeekerEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  userId: number;
  onSuccess: () => void;
}

const AdminSeekerEditModal: React.FC<AdminSeekerEditModalProps> = ({ isOpen, onClose, userId, onSuccess }) => {
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    university: '',
    graduationYear: 2024,
    resumeText: '',
    portfolioLinks: '',
    isPublic: true
  });

  useEffect(() => {
    if (!isOpen) return;
    setLoading(true);
    getSeekerDetailedProfile(userId)
      .then(data => {
        const p = data;
        setFormData({
          university: p.description || '',
          graduationYear: p.graduationYear || 2024,
          resumeText: p.resumeText || '',
          portfolioLinks: p.portfolioLinks || '',
          isPublic: p.isPublic ?? true
        });
      })
      .finally(() => setLoading(false));
  }, [isOpen, userId]);

  const handleSave = async () => {
    setSubmitting(true);
    try {
      await updateSeekerProfile(userId, formData);
      alert("Профиль успешно обновлен");
      onSuccess();
      onClose();
    } catch (err) {
      alert("Ошибка сохранения");
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>✕</button>
        
        <h2 className={styles.displayName}>Редактирование профиля #{userId}</h2>
        
        {loading ? (
          <div className={styles.loading}>Загрузка данных...</div>
        ) : (
          <div className={styles.editForm}>
            <div className={styles.field}>
              <label>Университет</label>
              <input 
                type="text" 
                value={formData.university}
                onChange={e => setFormData({...formData, university: e.target.value})}
              />
            </div>

            <div className={styles.field}>
              <label>Год выпуска</label>
              <input 
                type="number" 
                value={formData.graduationYear}
                onChange={e => setFormData({...formData, graduationYear: Number(e.target.value)})}
              />
            </div>

            <div className={styles.field}>
              <label>Резюме / О себе</label>
              <textarea 
                rows={5}
                value={formData.resumeText}
                onChange={e => setFormData({...formData, resumeText: e.target.value})}
              />
            </div>

            <div className={styles.field}>
              <label>Портфолио (ссылка)</label>
              <input 
                type="text" 
                value={formData.portfolioLinks}
                onChange={e => setFormData({...formData, portfolioLinks: e.target.value})}
              />
            </div>

            <div className={styles.fieldRow}>
              <label>
                <input 
                  type="checkbox" 
                  checked={formData.isPublic}
                  onChange={e => setFormData({...formData, isPublic: e.target.checked})}
                />
                Профиль публичный
              </label>
            </div>

            <div className={styles.footerActions}>
              <button className={styles.cancelBtn} onClick={onClose}>Отмена</button>
              <button 
                className={styles.saveBtn} 
                onClick={handleSave}
                disabled={submitting}
              >
                {submitting ? 'Сохранение...' : 'Сохранить изменения'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};

export default AdminSeekerEditModal;