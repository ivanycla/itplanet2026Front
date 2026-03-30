import React, { useState } from "react";
import { createCurator } from "./CreateModeratorApi";
import styles from "./CreateCuratorForm.module.css";

const CreateCuratorForm: React.FC = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    displayName: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const responseText = await createCurator(formData);
      setMessage({ text: responseText, type: "success" });
      setFormData({ email: "", password: "", displayName: "" }); // Очистка формы
    } catch (err: any) {
      setMessage({ text: err.message, type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>➕ Добавить нового куратора</h3>
      <p className={styles.subtitle}>Новый пользователь получит роль ROLE_ADMIN</p>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.field}>
          <label>Отображаемое имя (ФИО)</label>
          <input
            type="text"
            placeholder="Иван Иванов (Модератор)"
            value={formData.displayName}
            onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
            required
          />
        </div>

        <div className={styles.field}>
          <label>Email (Логин)</label>
          <input
            type="email"
            placeholder="example@tramplin.ru"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </div>

        <div className={styles.field}>
          <label>Пароль</label>
          <input
            type="password"
            placeholder="Минимум 8 символов"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
          />
        </div>

        {message && (
          <div className={`${styles.message} ${styles[message.type]}`}>
            {message.text}
          </div>
        )}

        <button type="submit" className={styles.submitBtn} disabled={loading}>
          {loading ? "Создание..." : "Создать куратора"}
        </button>
      </form>
    </div>
  );
};

export default CreateCuratorForm;