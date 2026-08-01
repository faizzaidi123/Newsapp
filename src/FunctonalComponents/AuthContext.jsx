import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = localStorage.getItem('newsapp_user');
    if (user) {
      setCurrentUser(JSON.parse(user));
    }
    setLoading(false);
  }, []);

  function signup(name, email, password) {
    const users = JSON.parse(localStorage.getItem('newsapp_users') || '[]');
    const exists = users.find(u => u.email === email);
    if (exists) return { success: false, message: 'Email already registered' };
    
    const newUser = { name, email, password, id: Date.now() };
    users.push(newUser);
    localStorage.setItem('newsapp_users', JSON.stringify(users));
    
    const sessionUser = { name, email, id: newUser.id };
    localStorage.setItem('newsapp_user', JSON.stringify(sessionUser));
    setCurrentUser(sessionUser);
    return { success: true };
  }

  function login(email, password) {
    const users = JSON.parse(localStorage.getItem('newsapp_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) return { success: false, message: 'Invalid email or password' };
    
    const sessionUser = { name: user.name, email: user.email, id: user.id };
    localStorage.setItem('newsapp_user', JSON.stringify(sessionUser));
    setCurrentUser(sessionUser);
    return { success: true };
  }

  function logout() {
    localStorage.removeItem('newsapp_user');
    setCurrentUser(null);
  }

  function forgotPassword(email, newPassword) {
    const users = JSON.parse(localStorage.getItem('newsapp_users') || '[]');
    const userIndex = users.findIndex(u => u.email === email);
    if (userIndex === -1) return { success: false, message: 'Account not found' };
    
    users[userIndex].password = newPassword;
    localStorage.setItem('newsapp_users', JSON.stringify(users));
    return { success: true };
  }

  const value = {
    currentUser,
    signup,
    login,
    logout,
    forgotPassword,
    isLoggedIn: !!currentUser
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
