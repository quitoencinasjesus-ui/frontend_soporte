import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Usuario, Rol, Ubicacion } from '../types';
import { inventoryService } from '../services/api';

interface AuthContextType {
  user: Usuario | null;
  rol: Rol | null;
  ubicacion: Ubicacion | null;
  login: (identifier: string, password: string) => boolean;
  loginAsRole: (roleId: number) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<Usuario | null>(null);
  const [rol, setRol] = useState<Rol | null>(null);
  const [ubicacion, setUbicacion] = useState<Ubicacion | null>(null);

  const login = (email: string, password: string): boolean => {
    // Aquí iría la llamada a la API, por ahora mock
    const result = inventoryService.login(email, password);
    if (result) {
      setUser(result.user);
      setRol(result.rol || null);
      setUbicacion(result.ubicacion || null);
      return true;
    }
    return false;
  };

  const loginAsRole = (roleId: number): boolean => {
    const result = inventoryService.loginAsRole(roleId);
    if (result) {
      setUser(result.user);
      setRol(result.rol || null);
      setUbicacion(result.ubicacion || null);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setRol(null);
    setUbicacion(null);
  };

  return (
    <AuthContext.Provider value={{ user, rol, ubicacion, login, loginAsRole, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};