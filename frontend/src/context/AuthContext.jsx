import { createContext, useState, useCallback } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => {
    return localStorage.getItem('token') || null;
  });

  const register = useCallback(async (name, email, password) => {
    const apiUrl = `${import.meta.env.VITE_API_URL}/users/register`;
    console.log('Register API call to:', apiUrl);
    
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });

    console.log('Register response status:', response.status);
    
    if (!response.ok) {
      const error = await response.json();
      console.error('Register error response:', error);
      throw new Error(error.message || 'Registration failed');
    }

    const data = await response.json();
    console.log('Register success:', data);
    setToken(data.token);
    setUser(data.user);
    localStorage.setItem('token', data.token);
    return data.user;
  }, []);

  const login = useCallback(async (email, password) => {
    const apiUrl = `${import.meta.env.VITE_API_URL}/users/login`;
    console.log('Login API call to:', apiUrl);
    
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    console.log('Login response status:', response.status);
    
    if (!response.ok) {
      const error = await response.json();
      console.error('Login error response:', error);
      throw new Error(error.message || 'Login failed');
    }

    const data = await response.json();
    console.log('Login success:', data);
    setToken(data.token);
    setUser(data.user);
    localStorage.setItem('token', data.token);
    return data.user;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
