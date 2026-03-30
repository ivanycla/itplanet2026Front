const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const uploadOpportunityImage = async (opportunityId: number, file: File) => {
  const token = localStorage.getItem('token');
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${BASE_URL}/opportunities/${opportunityId}/image`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      
    },
    body: formData,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Ошибка загрузки: ${errorText}`);
  }
  return await response.json();
};