const ADMIN_BASE = `${import.meta.env.VITE_API_BASE_URL}/admin`;

export const getAllEmployers = async () => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${ADMIN_BASE}/employers`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) throw new Error("Ошибка загрузки базы компаний");
  return response.json();
};