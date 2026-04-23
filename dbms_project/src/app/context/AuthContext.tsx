import React, { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'admin' | 'user';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  contact?: string;
}
// update to promises from boolean
interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) =>Promise<boolean>;
  register: (name: string, email: string, password: string, contact: string) =>Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

   // add async and await to login function and replace with API call
  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock authentication logic replace with API call but keep the admin details hardcoded
    if (email === 'admin@realestate.com' && password === 'admin') {
      setUser({
        id: '1',
        name: 'Admin User',
        email: 'admin@realestate.com',
        role: 'admin',
      });
      return true;
    } else if (email && password) {
      setUser({
        id: '2',
        name: 'John Doe',
        email: email,
        role: 'user',
        contact: '+1 234 567 8900',
      });
      return true;
    }
    return false;
  };

  // add async and await to register function and replace with API call
  const register = async (name: string, email: string, password: string, contact: string): Promise<boolean> => {
    if (name && email && password) {
      setUser({
        id: Math.random().toString(36).substr(2, 9),
        name,
        email,
        role: 'user',
        contact,
      });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
