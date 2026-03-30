import React, { useState } from "react";
import { approveCompany } from "../api/approveCompanyApi";
import styles from "./Button.module.css";

interface ApproveBtnProps {
  id: number;
  onSuccess?: () => void; 
}

const ApproveBtn: React.FC<ApproveBtnProps> = ({ id, onSuccess }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleApprove = async () => {
    setIsLoading(true);
    try {
      const response = await approveCompany(id);
      console.log("Ответ сервера (одобрение):", response); // для отладки
      
      // Если код дошел сюда, значит ошибки нет. Вызываем onSuccess.
      onSuccess?.(); 
    } catch (error) {
      console.error("Ошибка при верификации:", error);
      alert("Ошибка при верификации");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button 
      onClick={handleApprove} 
      className={styles.approveBtn}
      disabled={isLoading}
    >
      {isLoading ? "Одобрение..." : "Одобрить"}
    </button>
  );
};

export default ApproveBtn;