// api/GetVacationList.ts
import type { VacationCard } from "../types/VacationCard";

const BASEURL = import.meta.env.VITE_API_BASE_URL;

export interface VacationFilters {
  city?: string;
  format?: string;
  tag?: string;
  minSalary?: number;
}

export const getVacationList = async (filters?: VacationFilters): Promise<VacationCard[]> => {
  const params = new URLSearchParams();
  if (filters?.city) params.append('city', filters.city);
  if (filters?.format) params.append('format', filters.format);
  if (filters?.tag) params.append('tag', filters.tag);
  if (filters?.minSalary !== undefined && filters.minSalary > 0) {
    params.append('minSalary', filters.minSalary.toString());
  }

  const url = `${BASEURL}/opportunities${params.toString() ? `?${params.toString()}` : ''}`;
  const response = await fetch(url, {
    method: 'GET',
  });

  if (!response.ok) throw new Error(`Get vacation list err ${response.status}`);
  return response.json();
};