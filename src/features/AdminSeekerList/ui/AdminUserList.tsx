import React, { useEffect, useState } from "react";
import { getAllSeekers, banUser } from "../api/getSeekerList";
import styles from "./AdminUserList.module.css";
import type { userInfo } from "../../../entites/UserInfo/types/type";
import AdminSeekerEditModal from "../../AdminUserModal/ui/AdminUserModal";



const AdminUsersList: React.FC = () => {
  const [seekers, setSeekers] = useState<userInfo[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const loadData = async () => {
    try {
      const data = await getAllSeekers();
      setSeekers(data);
    } catch (e) {
      alert("Не удалось загрузить базу студентов");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleBan = async (id: number) => {
    if (window.confirm("ВНИМАНИЕ: Это удалит аккаунт навсегда. Продолжить?")) {
      try {
        await banUser(id);
        alert("Пользователь удален");
        setSeekers((prev) => prev.filter((s) => s.id !== id));
      } catch (e) {
        alert("Ошибка при бане");
      }
    }
  };

  const filteredSeekers = seekers.filter(s => 
    s.university.toLowerCase().includes(searchTerm.toLowerCase())
    // Можно добавить поиск по ID или тексту резюме
  );

  if (loading) return <div>Загрузка базы...</div>;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3>База соискателей ({seekers.length})</h3>
        <input 
          type="text" 
          placeholder="Поиск по вузу..." 
          className={styles.searchInput}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>ВУЗ</th>
            <th>Год выпуска</th>
            <th>Резюме</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {filteredSeekers.map((seeker) => (
            <tr key={seeker.id}>
              <td>{seeker.id}</td>
              <td>{seeker.university}</td>
              <td>{seeker.graduationYear}</td>
              <td className={styles.resumeCell}>
                {seeker.resumeText?.slice(0, 50)}...
              </td>
              <td className={styles.actions}>
                <button onClick={() => {
  setSelectedUserId(seeker.id);
  setIsEditModalOpen(true);
}}>📝</button>
                <button 
                  className={styles.banBtn}
                  onClick={() => handleBan(seeker.id)}
                >
                  🚫
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {selectedUserId && (
  <AdminSeekerEditModal 
    isOpen={isEditModalOpen}
    onClose={() => setIsEditModalOpen(false)}
    userId={selectedUserId}
    onSuccess={loadData} // Перезагрузит список после сохранения
  />
)}
    </div>
  );
};

export default AdminUsersList;