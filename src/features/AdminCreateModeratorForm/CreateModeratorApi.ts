const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const createCurator = async (data: { email: string; password: string; displayName: string }) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${BASE_URL}/admin/create-curator`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorMsg = await response.text();
    throw new Error(errorMsg || "Ошибка при создании куратора");
  }
  
  return await response.text(); 
};