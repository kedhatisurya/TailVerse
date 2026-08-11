import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const AuthContext = createContext({
  isLoggedIn: false,
  login: () => {},
  logout: () => {},
  setIsLoggedIn: () => {},
});

export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await axios.get("http://localhost:5172/api/users/check-auth", {
          withCredentials: true,
        });

        setIsLoggedIn(res.data.success === true);
      } catch (err) {
        setIsLoggedIn(false);
      }
    };

    checkAuth();
  }, []);

  const logout = async () => {
    await axios.post(
      "http://localhost:5172/api/users/logout",
      {},
      {
        withCredentials: true,
      }
    );

    setIsLoggedIn(false);
  };

  const login = () => {
    setIsLoggedIn(true);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout, setIsLoggedIn }}>
      {children}
    </AuthContext.Provider>
  );
}
