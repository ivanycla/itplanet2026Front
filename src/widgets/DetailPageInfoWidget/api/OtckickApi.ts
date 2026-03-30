import type { Otklick } from "../types/types";




const BASEURL= import.meta.env.VITE_API_BASE_URL
export const applyToVacancy = async (opportunityId: number, coverLetter?: string): Promise<Otklick> => {
  const token = localStorage.getItem("token");
  const url = new URL(`${BASEURL}/seekers/applications/${opportunityId}`);
  if (coverLetter) url.searchParams.append("coverLetter", coverLetter);

  const response = await fetch(url.toString(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Ошибка отклика: ${response.status}`);
  }

  return response.json();
};