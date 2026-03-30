import type { Otklick } from "../../../widgets/DetailPageInfoWidget/types/types";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const updateApplicationStatus = async (
  appId: number,
  status: 'ACCEPTED' | 'REJECTED'
): Promise<Otklick> => {
  const token = localStorage.getItem("token");
  const url = new URL(`${BASE_URL}/employers/profile/applications/${appId}/status`);
  url.searchParams.append('status', status);
  const response = await fetch(url.toString(), {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });
  if (!response.ok) throw new Error(`Ошибка обновления статуса: ${response.status}`);
  return response.json();
};