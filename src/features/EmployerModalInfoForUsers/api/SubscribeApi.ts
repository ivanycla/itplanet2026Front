const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const subscribeApi = async (id: number): Promise<boolean> => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${BASE_URL}/employers/${id}/subscribe`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error(`Subscribe error: ${response.status}`);
  }
  
  return true;
};