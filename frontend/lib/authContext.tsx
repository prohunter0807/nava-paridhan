'use client';
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import axios from 'axios';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'admin';
  phone?: string;
  avatar?: string;
}

interface AuthResponse {
  success: boolean;
  error?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<AuthResponse>;
  signup: (name: string, email: string, password: string, phone?: string) => Promise<AuthResponse>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const { data } = await axios.get('http://127.0.0.1:5000/api/users/profile', {
            headers: { Authorization: `Bearer ${token}` }
          });
          setUser(data);
          setIsAuthenticated(true);
          document.cookie = `user=${JSON.stringify(data)}; path=/; max-age=2592000; SameSite=Lax`;
        } catch (error) {
          logout();
        }
      }
      setLoading(false);
    };
    initAuth();
  }, []);

  const login = async (email: string, password: string): Promise<AuthResponse> => {
    try {
      const { data } = await axios.post('http://127.0.0.1:5000/api/auth/login', { 
        email: email.toLowerCase(), 
        password 
      });
      if (data.token) {
        setUser(data.user);
        setIsAuthenticated(true);
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        document.cookie = `user=${JSON.stringify(data.user)}; path=/; max-age=2592000; SameSite=Lax`;
        return { success: true };
      }
      return { success: false, error: 'Unexpected login response' };
    } catch (error: any) { 
      return { 
        success: false, 
        error: error.response?.data?.error || 'Invalid email or password' 
      }; 
    }
  };

  const signup = async (name: string, email: string, password: string, phone?: string): Promise<AuthResponse> => {
    try {
      const { data } = await axios.post('http://127.0.0.1:5000/api/auth/signup', { name, email, password, phone });
      if (data.token) {
        setUser(data.user);
        setIsAuthenticated(true);
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        document.cookie = `user=${JSON.stringify(data.user)}; path=/; max-age=2592000; SameSite=Lax`;
        return { success: true };
      }
      return { success: false, error: 'Signup failed' };
    } catch (error: any) { 
      // ✅ This captures the EXACT error from your backend (e.g. "Database connection timed out")
      return { 
        success: false, 
        error: error.response?.data?.error || 'Server is unreachable' 
      }; 
    }
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.clear();
    document.cookie = "user=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    window.location.href = '/login';
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};