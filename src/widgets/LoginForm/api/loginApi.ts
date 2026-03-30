import type { loginData } from "../model/types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const loginApi = async ({ email, pass }: loginData): Promise<{ token: string; role: string }> => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password: pass,
      }),
    });

    if (!response.ok) {
      throw new Error(`Login err ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (err) {
    console.log(err);
    throw err;
  }
};