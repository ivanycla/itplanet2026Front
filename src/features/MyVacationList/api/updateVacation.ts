import type { VacantionCreateRequest } from '../../CreateVacationForm/model/types';


const BASEURL = import.meta.env.VITE_API_BASE_URL;


export const updateVacation = async (id: number, data: VacantionCreateRequest) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${BASEURL}/opportunities/${id}`, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error(`Ошибка редактирования: ${response.status}`);
  return response.json();
};