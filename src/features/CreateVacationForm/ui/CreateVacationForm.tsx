import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom";
import { CreateVacantion } from "../api/CreateVacationFormApi";
import { updateVacation } from "../../MyVacationList/api/updateVacation"; // импортируем функцию редактирования
import styles from "./CreateVacationForm.module.css";
import type { Vacation, VacantionCreateRequest } from "../model/types";

interface CreateVacationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  initialData?: Vacation; // данные для редактирования
  isEditMode?: boolean;
}

const CreateVacationModal: React.FC<CreateVacationModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  initialData,
  isEditMode = false,
}) => {
  // Состояния формы
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<"VACANCY" | "INTERNSHIP" | "EVENT" | "MENTORSHIP">("VACANCY");
  const [workFormat, setWorkFormat] = useState<"HYBRID" | "OFFICE" | "REMOTE">("OFFICE");
  const [city, setCity] = useState("");
  const [exactAddress, setExactAddress] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [deadline, setDeadline] = useState("");
  const [salary, setSalary] = useState<number | "">("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Заполнение формы при редактировании
  useEffect(() => {
    if (isEditMode && initialData) {
      setTitle(initialData.title || "");
      setDescription(initialData.description || "");
      setType(initialData.type || "VACANCY");
      setWorkFormat(initialData.workFormat || "OFFICE");
      setCity(initialData.city || "");
      setExactAddress(initialData.exactAddress || "");
      setLatitude(initialData.latitude?.toString() || "");
      setLongitude(initialData.longitude?.toString() || "");
      // Преобразуем deadline из ISO-строки в формат YYYY-MM-DD для input type="date"
      if (initialData.deadline) {
        const datePart = initialData.deadline.split("T")[0];
        setDeadline(datePart);
      } else {
        setDeadline("");
      }
      setSalary(initialData.salary || "");
    } else {
      // Сброс формы при создании
      setTitle("");
      setDescription("");
      setType("VACANCY");
      setWorkFormat("OFFICE");
      setCity("");
      setExactAddress("");
      setLatitude("");
      setLongitude("");
      setDeadline("");
      setSalary("");
    }
  }, [isEditMode, initialData, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Преобразуем deadline в ISO-8601 с временем 12:00:00
    let deadlineISO: string | undefined;
    if (deadline) {
      deadlineISO = `${deadline}T12:00:00`;
    } else {
      setError("Дедлайн обязателен");
      setLoading(false);
      return;
    }

    const formData: VacantionCreateRequest = {
      title,
      description,
      type,
      workFormat,
      city,
      exactAddress,
      latitude: parseFloat(latitude),
      longitude: parseFloat(longitude),
      deadline: deadlineISO,
      salary: salary === "" ? null : Number(salary),
    };

    try {
      if (isEditMode && initialData) {
        await updateVacation(initialData.id, formData);
      } else {
        await CreateVacantion(formData);
      }
      onSuccess?.();
      onClose();
    } catch (err) {
      console.error(err);
      setError(isEditMode ? "Ошибка редактирования" : "Ошибка создания");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>
          ✕
        </button>
        <h2 className={styles.title}>
          {isEditMode ? "Редактирование вакансии" : "Создание вакансии"}
        </h2>

        <form onSubmit={handleSubmit} className={styles.form}>
          {/* Поля формы без изменений */}
          <div className={styles.inputGroup}>
            <input
              type="text"
              placeholder="Название"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className={styles.input}
            />
          </div>
          <div className={styles.inputGroup}>
            <textarea
              placeholder="Описание"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              className={styles.textarea}
            />
          </div>
          <div className={styles.row}>
            <div className={styles.inputGroup}>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                className={styles.select}
              >
                <option value="VACANCY">Вакансия</option>
                <option value="INTERNSHIP">Стажировка</option>
                <option value="EVENT">Событие</option>
                <option value="MENTORSHIP">Менторство</option>
              </select>
            </div>
            <div className={styles.inputGroup}>
              <select
                value={workFormat}
                onChange={(e) => setWorkFormat(e.target.value as any)}
                className={styles.select}
              >
                <option value="OFFICE">Офис</option>
                <option value="REMOTE">Удалённо</option>
                <option value="HYBRID">Гибрид</option>
              </select>
            </div>
          </div>
          <div className={styles.row}>
            <div className={styles.inputGroup}>
              <input
                type="text"
                placeholder="Город"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
                className={styles.input}
              />
            </div>
            <div className={styles.inputGroup}>
              <input
                type="text"
                placeholder="Точный адрес"
                value={exactAddress}
                onChange={(e) => setExactAddress(e.target.value)}
                required
                className={styles.input}
              />
            </div>
          </div>
          <div className={styles.row}>
            <div className={styles.inputGroup}>
              <input
                type="text"
                placeholder="Широта"
                value={latitude}
                onChange={(e) => setLatitude(e.target.value)}
                required
                className={styles.input}
              />
            </div>
            <div className={styles.inputGroup}>
              <input
                type="text"
                placeholder="Долгота"
                value={longitude}
                onChange={(e) => setLongitude(e.target.value)}
                required
                className={styles.input}
              />
            </div>
          </div>
          <div className={styles.row}>
            <div className={styles.inputGroup}>
              <input
                type="date"
                placeholder="Дедлайн"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                required
                className={styles.input}
              />
            </div>
            <div className={styles.inputGroup}>
              <input
                type="number"
                placeholder="Зарплата"
                value={salary}
                onChange={(e) => setSalary(e.target.value === "" ? "" : Number(e.target.value))}
                className={styles.input}
              />
            </div>
          </div>
          {error && <div className={styles.error}>{error}</div>}
          <button
            type="submit"
            disabled={loading}
            className={styles.submitButton}
          >
            {loading
              ? isEditMode
                ? "Сохранение..."
                : "Создание..."
              : isEditMode
              ? "Сохранить"
              : "Создать"}
          </button>
        </form>
      </div>
    </div>,
    document.body
  );
};

export default CreateVacationModal;