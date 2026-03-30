import React, { useEffect, useState } from "react";
import { getAllEmployers } from "../api/getAllEmployers";
import AdminEmployerEditModal from "../../AdminEmployerEditModal/AdminEmployerEditModal";
import type { EmployerInfo } from "../../EmployerModalInfoForUsers/model/types";
import styles from "../../AdminSeekerList/ui/AdminUserList.module.css"; // Используем те же стили для таблиц

const AdminEmployersBase: React.FC = () => {
  const [employers, setEmployers] = useState<EmployerInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("ALL");
  
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await getAllEmployers();
      setEmployers(data);
    } catch (e) {
      alert("Не удалось загрузить работодателей");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const filtered = employers.filter(emp => {
    const matchesSearch = 
      emp.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.inn.includes(searchTerm);
    const matchesStatus = filterStatus === "ALL" || emp.verificationStatus === filterStatus;
    return matchesSearch && matchesStatus;
  });

  if (loading) return <div>Загрузка базы компаний...</div>;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3>База работодателей ({employers.length})</h3>
        
        <div className={styles.controls}>
          <select 
            value={filterStatus} 
            onChange={(e) => setFilterStatus(e.target.value)}
            className={styles.select}
          >
            <option value="ALL">Все статусы</option>
            <option value="PENDING">Ожидают (Pending)</option>
            <option value="VERIFIED">Одобрены (Verified)</option>
            <option value="REJECTED">Отклонены (Rejected)</option>
          </select>

          <input 
            type="text" 
            placeholder="Поиск по названию или ИНН..." 
            className={styles.searchInput}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Компания</th>
            <th>ИНН</th>
            <th>Статус</th>
            <th>Отрасль</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td className={styles.companyCell}>
                <div className={styles.companyInfo}>
                  {emp.logoUrl && <img src={emp.logoUrl} className={styles.miniLogo} alt="" />}
                  <span>{emp.companyName}</span>
                </div>
              </td>
              <td>{emp.inn}</td>
              <td>
                <span className={`${styles.statusBadge} ${styles[emp.verificationStatus.toLowerCase()]}`}>
                  {emp.verificationStatus}
                </span>
              </td>
              <td>{emp.industry}</td>
              <td className={styles.actions}>
                <button 
                  className={styles.editBtn}
                  onClick={() => {
                    setSelectedId(emp.id);
                    setIsEditModalOpen(true);
                  }}
                >
                  📝
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedId && (
        <AdminEmployerEditModal 
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          employerId={selectedId}
          onSuccess={loadData}
        />
      )}
    </div>
  );
};

export default AdminEmployersBase;