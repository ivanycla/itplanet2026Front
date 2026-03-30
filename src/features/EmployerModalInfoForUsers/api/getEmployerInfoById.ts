import type { EmployerInfo } from '../model/types';

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const getEmployerInfoById = async (id: number): Promise<EmployerInfo> => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${BASE_URL}/employers/${id}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch employer info: ${response.status}`);
  }
  return response.json();
};