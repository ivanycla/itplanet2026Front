const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const getSeekerDetailedProfile = async (id: number): Promise<any> => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${BASE_URL}/seekers/${id}/detailed`, {
    headers: {
      Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
    },
  });
  if (!response.ok) throw new Error(`Ошибка загрузки профиля: ${response.status}`);
  return response.json();
};