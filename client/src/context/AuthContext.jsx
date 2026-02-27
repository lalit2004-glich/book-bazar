import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);

  const login = (email, password) => {
    // In real app, call API: POST /api/auth/login
    const user = { name: email.split("@")[0], email };
    setCurrentUser(user);
    return user;
  };

  const signup = (name, email, password, userType) => {
    // In real app, call API: POST /api/auth/register
    const user = { name, email, userType };
    setCurrentUser(user);
    return user;
  };

  const logout = () => setCurrentUser(null);

  return (
    <AuthContext.Provider value={{ currentUser, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);