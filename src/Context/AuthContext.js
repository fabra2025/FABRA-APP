import React, { createContext, useContext, useState, useEffect } from "react";
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
const [users, setUsers]= useState([]);
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem("currentUser");
    return saved ? JSON.parse(saved) : null;
  });
  useEffect(() => {
  localStorage.setItem("users", JSON.stringify(users));
}, [users]);

  // ---------- SIGN UP ----------
  const signup = ({ username, password }) => {
    if (!username || !password) return false;

    const exists = users.some(u => u.username === username);
    if (exists) return false; // username already exists

    const updatedUsers = [...users, { username, password }];
    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));

   setCurrentUser({ uid: Date.now().toString(), username });
localStorage.setItem("currentUser", JSON.stringify({ uid: Date.now().toString(), username }));

    return true;
  };

  // ---------- LOGIN ----------
  const login = ({ username, password }) => {
    const found = users.find(
      u => u.username === username && u.password === password
    );

    if (!found) return false; // ❌ INVALID CREDENTIALS

    setCurrentUser({ uid: Date.now().toString(), username: found.username });
localStorage.setItem(
  "currentUser",
  JSON.stringify({ uid: Date.now().toString(), username: found.username })
);

    return true; // ✅ VALID
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("currentUser");
  };

  const value = { currentUser, login, signup, logout };

return (
  <AuthContext.Provider value={value}>
    {children}
  </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);