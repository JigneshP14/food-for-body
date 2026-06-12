import { useState } from "react";

export function useAuth() {
  const [token, setToken] = useState<string | null>(null);

  const saveToken = (newToken: string) => setToken(newToken);
  const logout = () => setToken(null);

  return { token, saveToken, logout, isAuthenticated: Boolean(token) };
}
