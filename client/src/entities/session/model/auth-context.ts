import { createContext } from 'react';

interface AuthContextType {
  userId: string | null;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  isReady: boolean;
  error: boolean;
  refreshSession: () => Promise<void>;
}

const defaultContext: AuthContextType = {
  userId: null,
  logout: async () => {},
  isAuthenticated: false,
  isReady: false,
  error: false,
  refreshSession: async () => {},
};

export const AuthContext = createContext<AuthContextType>(defaultContext);
