const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const approveCompany = async (id: number): Promise<string> => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("Токен не найден");
    }

    const response = await fetch(`${API_BASE_URL}/admin/employers/${id}/verify`, {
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
    console.error("Ошибка при верификации компании:", error);
    throw error; 
  }
};