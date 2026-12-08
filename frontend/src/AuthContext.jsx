import { createContext, useContext, useState } from "react";
import { api } from "./api.js";
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem("swiftparcel_user")); } catch { return null; } });
  async function login(email, password) {
    const data = await api("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
    localStorage.setItem("swiftparcel_token", data.token);
    localStorage.setItem("swiftparcel_user", JSON.stringify(data.user));
    setUser(data.user);
  }
  async function register(name, email, password) {
    await api("/auth/register", { method: "POST", body: JSON.stringify({ name, email, password }) });
    await login(email, password);
  }
  function logout() {
    localStorage.removeItem("swiftparcel_token");
    localStorage.removeItem("swiftparcel_user");
    setUser(null);
  }
  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>;
}
export function useAuth() { return useContext(AuthContext); }