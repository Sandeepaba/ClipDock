"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { api } from "@/lib/api";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const t = localStorage.getItem("vd_token");
      if (t) {
        api("/auth/me", { token: t })
          .then((d) => { setToken(t); setUser(d.user); })
          .catch(() => localStorage.removeItem("vd_token"))
          .finally(() => setReady(true));
        return;
      }
    } catch {}
    setReady(true);
  }, []);

  async function authenticate(path, body) {
    const d = await api(`/auth/${path}`, { method: "POST", body });
    localStorage.setItem("vd_token", d.token);
    setToken(d.token);
    setUser(d.user);
  }

  const value = {
    user, token, ready,
    login: (email, password) => authenticate("login", { email, password }),
    register: (name, email, password) => authenticate("register", { name, email, password }),
    logout: () => { localStorage.removeItem("vd_token"); setToken(null); setUser(null); },
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
