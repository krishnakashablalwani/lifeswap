import { useState, useCallback } from 'react';

export function useAuth() {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('lifeswap_user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = useCallback((email, password) => {
    const userData = {
      id: Date.now(),
      email,
      name: email.split('@')[0],
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
      joinedAt: new Date().toISOString()
    };
    localStorage.setItem('lifeswap_user', JSON.stringify(userData));
    setUser(userData);
    return userData;
  }, []);

  const loginWithGoogle = useCallback(() => {
    const userData = {
      id: Date.now(),
      email: 'user@gmail.com',
      name: 'Life Explorer',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=google',
      joinedAt: new Date().toISOString()
    };
    localStorage.setItem('lifeswap_user', JSON.stringify(userData));
    setUser(userData);
    return userData;
  }, []);

  const register = useCallback((name, email, password) => {
    const userData = {
      id: Date.now(),
      email,
      name,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
      joinedAt: new Date().toISOString()
    };
    localStorage.setItem('lifeswap_user', JSON.stringify(userData));
    setUser(userData);
    return userData;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('lifeswap_user');
    setUser(null);
  }, []);

  return { user, login, loginWithGoogle, register, logout, isAuthenticated: !!user };
}
