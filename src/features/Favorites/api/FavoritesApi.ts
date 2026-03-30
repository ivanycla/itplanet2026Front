const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const addFavorite = async (opportunityId: number): Promise<void> => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${BASE_URL}/favorites/${opportunityId}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) throw new Error(`Ошибка добавления: ${response.status}`);
};

export const removeFavorite = async (opportunityId: number): Promise<void> => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${BASE_URL}/favorites/${opportunityId}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) throw new Error(`Ошибка удаления: ${response.status}`);
};

export const getFavorites = async (): Promise<any[]> => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${BASE_URL}/favorites`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) throw new Error(`Ошибка загрузки избранного: ${response.status}`);
  return response.json();
};