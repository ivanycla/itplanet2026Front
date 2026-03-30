import React, { useState, useEffect } from 'react';
import type { userInfo } from '../../../../entites/UserInfo/types/type';
import { getUserInfo } from "../../../../entites/UserInfo/api/getUserInfo"; // нужно будет создать
import { updateSeekerProfile } from "../../api/updateSeekerProfile";
import styles from "./RedactUserForm.module.css";

interface EditSeekerInfoProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

const EditSeekerInfo: React.FC<EditSeekerInfoProps> = ({ onSuccess, onCancel }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [university, setUniversity] = useState('');
  const [graduationYear, setGraduationYear] = useState<number | ''>('');
  const [resumeText, setResumeText] = useState('');
  const [portfolioLinks, setPortfolioLinks] = useState('');
  const [isPublic, setIsPublic] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await getUserInfo();
        setUniversity(data.university || '');
        setGraduationYear(data.graduationYear || '');
        setResumeText(data.resumeText || '');
        setPortfolioLinks(data.portfolioLinks || '');
        setIsPublic(data.isPublic ?? false);
      } catch (err) {
        setError('Не удалось загрузить данные профиля');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await updateSeekerProfile({
        university,
        graduationYear: Number(graduationYear),
        resumeText,
        portfolioLinks,
        isPublic,
      });
      onSuccess?.();
    } catch (err) {
      console.error(err);
      setError('Не удалось сохранить изменения');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className={styles.loading}>Загрузка...</div>;

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h3 className={styles.title}>Редактирование резюме</h3>

      <div className={styles.inputGroup}>
        <label>Университет</label>
        <input
          type="text"
          value={university}
          onChange={(e) => setUniversity(e.target.value)}
        />
      </div>

      <div className={styles.inputGroup}>
        <label>Год окончания</label>
        <input
          type="number"
          value={graduationYear}
          onChange={(e) => setGraduationYear(e.target.value ? Number(e.target.value) : '')}
        />
      </div>

      <div className={styles.inputGroup}>
        <label>Резюме (о себе)</label>
        <textarea
          rows={5}
          value={resumeText}
          onChange={(e) => setResumeText(e.target.value)}
        />
      </div>

      <div className={styles.inputGroup}>
        <label>Ссылки на портфолио</label>
        <input
          type="text"
          placeholder="github.com/ivanov, my-site.ru"
          value={portfolioLinks}
          onChange={(e) => setPortfolioLinks(e.target.value)}
        />
      </div>

      <div className={styles.checkboxGroup}>
        <label>
          <input
            type="checkbox"
            checked={isPublic}
            onChange={(e) => setIsPublic(e.target.checked)}
          />
          <span>Показывать профиль в поиске (публичный режим)</span>
        </label>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      <div className={styles.buttons}>
        <button type="button" onClick={onCancel} className={styles.cancelButton}>
          Отмена
        </button>
        <button type="submit" disabled={submitting} className={styles.submitButton}>
          {submitting ? 'Сохранение...' : 'Сохранить'}
        </button>
      </div>
    </form>
  );
};

export default EditSeekerInfo;