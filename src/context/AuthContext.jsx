import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const AuthContext = createContext({
  isLoggedIn: false,
  login: () => {},
  logout: async () => {},
  setIsLoggedIn: () => {},
});

export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5172/api/users/check-auth",
          {
            withCredentials: true,
          }
        );

        setIsLoggedIn(Boolean(res.data?.success));
      } catch (err) {
        if (err.response?.status === 401 || err.response?.status === 403) {
          setIsLoggedIn(false);
        } else {
          setIsLoggedIn(false);
        }
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = () => {
    setIsLoggedIn(true);
  };

  const logout = async () => {
    try {
      await axios.post(
        "http://localhost:5172/api/users/logout",
        {},
        {
          withCredentials: true,
        }
      );

      setIsLoggedIn(false);
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  if (loading) {
    return null;
  }

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        login,
        logout,
        setIsLoggedIn,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}