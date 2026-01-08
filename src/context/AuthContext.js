import { createContext, useState, useEffect, useContext } from "react";
import { jwtDecode } from "jwt-decode";
import api from "../api/axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Restore user on refresh
  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUser({ id: decoded.id, role: decoded.role });
      } catch {
        localStorage.removeItem("accessToken");
      }
    }
  }, []);

  /** Save token + update user */
  const loginSuccess = (accessToken) => {
    localStorage.setItem("accessToken", accessToken);
    const decoded = jwtDecode(accessToken);
    setUser({ id: decoded.id, role: decoded.role });
  };

  /** Standard login */
  const login = async (email, password) => {
    const res = await api.post("/auth/login", { email, password });
    loginSuccess(res.data.accessToken);
  };

  /** Logout */
  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch {}
    localStorage.removeItem("accessToken");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, login, loginSuccess, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Optional helper hook for cleaner imports
export const useAuth = () => useContext(AuthContext);
