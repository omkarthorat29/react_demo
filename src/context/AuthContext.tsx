/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect, type ReactNode } from "react";

interface User {
  id: number;
  password: string;
  username: string;
  token: string;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true); // ✅ avoid redirect before restore

  // Load from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("authUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (username: string, password: string) => {
    // Mock API
    const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
    const data = await res.json();

    const newUser: User = {
      id: data.id,
      username,
      password,
      token: "mock-token-123",
    };

    setUser(newUser);
    localStorage.setItem("authUser", JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("authUser");
  };

   return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {/* Wait until loading finishes before rendering children */}
      {!loading && children}
    </AuthContext.Provider>
  );
};
