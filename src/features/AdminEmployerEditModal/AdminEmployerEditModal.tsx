import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { getEmployerInfoById } from "../../features/EmployerModalInfoForUsers/api/getEmployerInfoById";
import { updateEmployerProfile } from "./EditEmployerApi";
import type { EmployerInfo } from '../EmployerModalInfoForUsers/model/types';
import styles from './SeekerProfileModal.module.css';

interface AdminEmployerEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  employerId: number;
  onSuccess: () => void;
}

const AdminEmployerEditModal: React.FC<AdminEmployerEditModalProps> = ({
  isOpen,
  onClose,
  employerId,
  onSuccess,
}) => {
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState<Omit<EmployerInfo, 'id' | 'verificationStatus' | 'logoUrl'>>({
    companyName: '',
    inn: '',
    description: '',
    industry: '',
    website: ''
  });

  useEffect(() => {
    if (!isOpen) return;
    setLoading(true);
    getEmployerInfoById(employerId)
      .then(data => {
        setFormData({
          companyName: data.companyName || '',
          inn: data.inn || '',
          description: data.description || '',
          industry: data.industry || '',
          website: data.website || ''
        });
      })
      .catch(() => alert("Ошибка загрузки данных компании"))
      .finally(() => setLoading(false));
  }, [isOpen, employerId]);

  const handleSave = async () => {
    setSubmitting(true);
    try {
      await updateEmployerProfile(employerId, formData);
      alert("Данные компании обновлены");
      onSuccess();
      onClose();
    } catch (err) {
      alert("Не удалось сохранить изменения");
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>✕</button>

        <div className={styles.modalContent}>
          <h2 className={styles.companyName}>
            Редактирование компании #{employerId}
          </h2>

          {loading ? (
            <div className={styles.loading}>Загрузка данных...</div>
          ) : (
            <>
              <div className={styles.detailRow}>
                <span className={styles.label}>Название компании</span>
                <input
                  type="text"
                  className={styles.input}
                  value={formData.companyName}
                  onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                />
              </div>

              <div className={styles.detailRow}>
                <span className={styles.label}>ИНН (10 или 12 цифр)</span>
                <input
                  type="text"
                  className={styles.input}
                  value={formData.inn}
                  onChange={(e) => setFormData({...formData, inn: e.target.value})}
                />
              </div>

              <div className={styles.detailRow}>
                <span className={styles.label}>Отрасль</span>
                <input
                  type="text"
                  className={styles.input}
                  placeholder="Например: IT, Fintech, Education"
                  value={formData.industry}
                  onChange={(e) => setFormData({...formData, industry: e.target.value})}
                />
              </div>

              <div className={styles.detailRow}>
                <span className={styles.label}>Сайт</span>
                <input
                  type="url"
                  className={styles.input}
                  placeholder="https://example.com"
                  value={formData.website}
                  onChange={(e) => setFormData({...formData, website: e.target.value})}
                />
              </div>

              <div className={styles.detailRow}>
                <span className={styles.label}>Описание компании</span>
                <textarea
                  rows={6}
                  className={styles.textarea}
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
              </div>

              <div className={styles.footerActions}>
                <button className={styles.cancelBtn} onClick={onClose}>
                  Отмена
                </button>
                <button
                  className={styles.saveBtn}
                  onClick={handleSave}
                  disabled={submitting}
                >
                  {submitting ? 'Сохранение...' : 'Сохранить изменения'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default AdminEmployerEditModal;