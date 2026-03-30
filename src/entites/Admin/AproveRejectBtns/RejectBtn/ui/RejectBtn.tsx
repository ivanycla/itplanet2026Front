import React, { useState } from "react";
import { rejectCompany } from "../api/apiReject";
import styles from "./Button.module.css";

interface RejectBtnProps {
  id: number;
  onSuccess?: () => void;
}

const RejectBtn: React.FC<RejectBtnProps> = ({ id, onSuccess }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleReject = async () => {
    setIsLoading(true);
    try {
      const response = await rejectCompany(id);
      console.log("Ответ сервера (отклонение):", response); // для отладки
      
      // Успешно выполнили запрос — обновляем список
      onSuccess?.();
    } catch (error) {
      console.error("Ошибка при отклонении:", error);
      alert("Ошибка при отклонении");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button 
      onClick={handleReject} 
      className={styles.rejectBtn}
      disabled={isLoading}
    >
      {isLoading ? "Отклонение..." : "Отклонить"}
    </button>
  );
};

export default RejectBtn;