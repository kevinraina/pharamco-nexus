
import React, { createContext, useContext, useState, useEffect } from 'react';
import { findUserByEmail, createUser, User } from './dataStore';

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string) => Promise<User>;
  signup: (email: string, firstName: string, lastName: string, role?: 'pharmacist' | 'customer' | 'admin') => Promise<User>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check for a logged-in user in localStorage on initial load
    const storedUser = localStorage.getItem('pharmaco_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string): Promise<User> => {
    return new Promise((resolve, reject) => {
      // In a real app, you'd call an API. Here, we check our local user store.
      const foundUser = findUserByEmail(email);
      
      if (foundUser) {
        setUser(foundUser);
        localStorage.setItem('pharmaco_user', JSON.stringify(foundUser));
        resolve(foundUser);
      } else {
        reject(new Error('User not found'));
      }
    });
  };

  const signup = async (email: string, firstName: string, lastName: string, role: 'pharmacist' | 'customer' | 'admin' = 'customer'): Promise<User> => {
    return new Promise((resolve, reject) => {
      try {
        const fullName = `${firstName} ${lastName}`;
        const newUser = createUser(email, fullName, role);
        setUser(newUser);
        localStorage.setItem('pharmaco_user', JSON.stringify(newUser));
        resolve(newUser);
      } catch (error) {
        reject(error);
      }
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('pharmaco_user');
    window.location.href = '/login'; // Redirect to login
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated: !!user, user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
