const BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Получить список друзей
export const getFriendsList = async (): Promise<any[]> => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${BASE_URL}/networking/friends`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error(`Ошибка загрузки друзей: ${response.status}`);
  return response.json();
};

// Получить входящие запросы в друзья
export const getFriendRequests = async (): Promise<any[]> => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${BASE_URL}/networking/friends/requests`, {
    method:"GET",
    headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        },
  });
  if (!response.ok) throw new Error(`Ошибка загрузки запросов: ${response.status}`);
  return response.json();
};

// Принять запрос в друзья
export const acceptFriendRequest = async (seekerId: number): Promise<void> => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${BASE_URL}/networking/friends/accept/${seekerId}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error(`Ошибка принятия запроса: ${response.status}`);
};

// Отклонить запрос в друзья (предполагаемый эндпоинт)
export const rejectFriendRequest = async (seekerId: number): Promise<void> => {
  const token = localStorage.getItem('token');
  // Если бэкенд предоставит DELETE, используйте его. Пока делаем DELETE.
  const response = await fetch(`${BASE_URL}/networking/friends/requests/${seekerId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error(`Ошибка отклонения запроса: ${response.status}`);
};