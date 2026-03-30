import React, { useState, useEffect } from "react";
import type { empoleyerInfoProfile } from "../../../../entites/EmployerInfo/types/types";
import { getEmployerInfoApi } from "../../../../entites/EmployerInfo/api/getEmpoleyerInfoApi";
import { EditProfile } from "../../api/EditEmpoyerInfo";
import styles from "./EditEmployerInfo.module.css";

interface EditEmployerInfoProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

const EditEmployerInfo: React.FC<EditEmployerInfoProps> = ({ onSuccess, onCancel }) => {
  const [info, setInfo] = useState<empoleyerInfoProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [inn, setInn] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [description, setDescription] = useState("");
  const [industry, setIndustry] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [website, setWebsite] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await getEmployerInfoApi();
        setInfo(data);
        setInn(data.inn || "");
        setCompanyName(data.companyName || "");
        setDescription(data.description || "");
        setIndustry(data.industry || "");
        setLogoUrl(data.logoUrl || "");
        setWebsite(data.website || "");
      } catch (err) {
        setError("Не удалось загрузить данные профиля");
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
      await EditProfile({
        industry,
        inn,
        companyName,
        description,
        website,
        logoUrl,
      });
      onSuccess?.();
    } catch (err) {
      console.error(err);
      setError("Не удалось сохранить изменения");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className={styles.loading}>Загрузка...</div>;

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h3 className={styles.title}>Редактирование профиля</h3>

      <div className={styles.inputGroup}>
        <label>Название компании</label>
        <input
          type="text"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          required
        />
      </div>

      <div className={styles.inputGroup}>
        <label>ИНН</label>
        <input
          type="text"
          value={inn}
          onChange={(e) => setInn(e.target.value)}
          required
        />
      </div>

      <div className={styles.inputGroup}>
        <label>Описание</label>
        <textarea
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className={styles.inputGroup}>
        <label>Отрасль</label>
        <input
          type="text"
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
        />
      </div>

      <div className={styles.inputGroup}>
        <label>Сайт</label>
        <input
          type="url"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className={styles.inputGroup}>
        <label>URL логотипа</label>
        <input
          type="url"
          value={logoUrl}
          onChange={(e) => setLogoUrl(e.target.value)}
        />
      </div>

      {error && <div className={styles.error}>{error}</div>}

      <div className={styles.buttons}>
        <button type="button" onClick={onCancel} className={styles.cancelButton}>
          Отмена
        </button>
        <button type="submit" disabled={submitting} className={styles.submitButton}>
          {submitting ? "Сохранение..." : "Сохранить"}
        </button>
      </div>
    </form>
  );
};

export default EditEmployerInfo;