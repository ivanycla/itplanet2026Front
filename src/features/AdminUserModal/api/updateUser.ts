const ADMIN_BASE = `${import.meta.env.VITE_API_BASE_URL}/admin`;

export const updateSeekerProfile = async (id: number, data: any) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${ADMIN_BASE}/seekers/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) throw new Error("Ошибка при обновлении профиля");
  return await response.json();
};