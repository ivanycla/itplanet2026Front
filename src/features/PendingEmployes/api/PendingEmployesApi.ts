import type { employePending } from "../types/types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const getPendingList = async (): Promise<employePending[]> => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("Token not found");
    }

    const response = await fetch(`${API_BASE_URL}/admin/employers/pending`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    return data as employePending[]; // предполагается, что сервер возвращает массив
  } catch (error) {
    console.error("Error fetching pending employers:", error);
    throw error; // или можно вернуть [], если нужно, но лучше пробросить для обработки в UI
  }
};