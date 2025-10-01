'use client';
import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { AuthUser } from '@/lib/types/api';
import { apiService } from '@/lib/api/auth';

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [user, setUser] = useState<AuthUser | null>(() => {
        // Initialize from localStorage immediately on component mount
        if (typeof window !== 'undefined') {
          const storedUser = localStorage.getItem('auth_user');
          return storedUser ? JSON.parse(storedUser) : null;
        }
        return null;
      });
      
      const [isLoading, setIsLoading] = useState<boolean>(true);
    
      useEffect(() => {
        checkAuth();
      }, []);
      
      const checkAuth = async (): Promise<void> => {
        try {
          const token = localStorage.getItem('access_token');
          if (!token) {
            setIsLoading(false);
            return;
          }
    
          // Only make API call if we have a token, but we already set user from localStorage
          const userData = await apiService.getCurrentUser();
          setUser(userData);
          localStorage.setItem('auth_user', JSON.stringify(userData));
        } catch (error: unknown) {
          console.error('Auth check failed:', error);
          
          // Clear invalid auth data
          apiService.removeToken();
          localStorage.removeItem('auth_user');
          setUser(null);
        } finally {
          setIsLoading(false);
        }
      };
  
  const login = async (email: string, password: string): Promise<void> => {
    try {
      const response = await apiService.login({ email, password });
      apiService.setToken(response.access_token);
      setUser(response.user);
      // Store user in localStorage for persistence
      localStorage.setItem('auth_user', JSON.stringify(response.user));
    } catch (error) {
      throw error;
    }
  };

  const logout = (): void => {
    apiService.removeToken();
    localStorage.removeItem('auth_user');
    setUser(null);
    // Redirect to home page after logout
    window.location.href = '/';
  };

  const value: AuthContextType = {
    user,
    isLoading,
    login,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};