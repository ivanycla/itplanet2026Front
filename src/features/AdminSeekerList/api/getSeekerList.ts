const ADMIN_BASE = `${import.meta.env.VITE_API_BASE_URL}/admin`;

const getHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});

// Получить всех студентов
export const getAllSeekers = async () => {
  const response = await fetch(`${ADMIN_BASE}/seekers`, {
    headers: getHeaders(),
  });
  if (!response.ok) throw new Error("Ошибка загрузки студентов");
  return response.json();
};

// Удалить (забанить) пользователя по ID
export const banUser = async (userId: number) => {
  const response = await fetch(`${ADMIN_BASE}/users/${userId}`, {
    method: "DELETE",
    headers: getHeaders(),
  });
  if (!response.ok) throw new Error("Ошибка при удалении пользователя");
  return response.text();
};