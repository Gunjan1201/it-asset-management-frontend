import { createContext, useContext, useMemo, useState } from "react";
import { loginRequest } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("itam_access_token"));

  async function login(email, password) {
    const data = await loginRequest(email, password);
    localStorage.setItem("itam_access_token", data.access_token);
    setToken(data.access_token);
  }

  function logout() {
    localStorage.removeItem("itam_access_token");
    setToken(null);
  }

  const value = useMemo(() => ({
    token,
    isAuthenticated: Boolean(token),
    login,
    logout
  }), [token]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
