import { jwtDecode } from "jwt-decode";

interface JwtPayload {
  exp: number;
  role?: string;      
  [key: string]: unknown;
}


export const isValidToken = (token: string): boolean => {
  if (!token || typeof token !== 'string') {
    return false;
  }

  try {
    const decoded: JwtPayload = jwtDecode(token);
    const currentTime = Date.now() / 1000;
    return decoded.exp !== undefined && decoded.exp > currentTime;
  } catch {
    return false;
  }
};


export const getRoleFromToken = (token: string): string | null => {
  if (!isValidToken(token)) {
    return null;
  }

  try {
    const decoded: JwtPayload = jwtDecode(token);
    return decoded.role ?? null;
  } catch {
    return null;
  }
};