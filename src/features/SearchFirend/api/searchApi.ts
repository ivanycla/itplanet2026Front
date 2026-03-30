const BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Поиск людей по имени
export const searchUsers = async (name: string): Promise<any[]> => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${BASE_URL}/networking/search?name=${encodeURIComponent(name)}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) throw new Error(`Ошибка поиска: ${response.status}`);
  return response.json();
};

// Отправить запрос в друзья
export const addFriend = async (friendId: number): Promise<string> => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${BASE_URL}/networking/friends/${friendId}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) throw new Error(`Ошибка добавления друга: ${response.status}`);
  return response.text();
};