import type { EmployerInfo } from "../EmployerModalInfoForUsers/model/types";

const ADMIN_BASE = `${import.meta.env.VITE_API_BASE_URL}/admin`;

export const updateEmployerProfile = async (id: number, data: Partial<EmployerInfo>) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${ADMIN_BASE}/employers/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) throw new Error("Ошибка при обновлении профиля компании");
  return await response.json();
};