const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const rejectCompany = async (id: number): Promise<string> => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("Токен не найден");
    }

    const response = await fetch(`${API_BASE_URL}/admin/employers/${id}/reject`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Ошибка запроса: ${response.status}`);
    }

    const textResponse = await response.text();
    return textResponse; 
  } catch (error) {
    console.error("Ошибка при отказе компании:", error);
    throw error; 
  }
};