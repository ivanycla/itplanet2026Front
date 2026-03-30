import type { userInfo } from "../../../entites/UserInfo/types/type";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const updateSeekerProfile = async (data: Partial<userInfo>): Promise<userInfo> => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${BASE_URL}/seekers/profile`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      university: data.university,
      graduationYear: data.graduationYear,
      resumeText: data.resumeText,
      portfolioLinks: data.portfolioLinks,
      isPublic: data.isPublic,
    }),
  });
  if (!response.ok) {
    throw new Error(`Error updating profile: ${response.status}`);
  }
  return response.json();
};