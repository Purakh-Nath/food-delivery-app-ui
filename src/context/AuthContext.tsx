import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  address?: string;
}

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;
}

type AuthAction =
  | { type: 'LOADING_START' }
  | { type: 'LOGIN_SUCCESS'; payload: User }
  | { type: 'LOGOUT' }
  | { type: 'AUTH_ERROR'; payload: string }
  | { type: 'CLEAR_ERROR' }
  | { type: 'RESTORE_SESSION'; payload: User | null };

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  clearError: () => void;
  updateUser: (updates: Partial<User>) => void;
}

const AUTH_STORAGE_KEY = '@foodapp/auth_user';

const MOCK_USERS: User[] = [
  {
    id: 'user-001',
    name: 'purakhnath',
    email: 'purakhnath@example.com',
    phone: '+91 9090909090',
    avatar: 'https://i.pravatar.cc/150?img=12',
    address: 'India',
  },
  {
    id: 'user-002',
    name: 'Purakh',
    email: 'P@example.com',
    phone: '91 9090909090',
    avatar: 'https://i.pravatar.cc/150?img=47',
    address: 'India',
  },
];

const initialState: AuthState = {
  user: null,
  isLoading: true, // true on startup while restoring session
  isAuthenticated: false,
  error: null,
};

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOADING_START':
      return { ...state, isLoading: true, error: null };

    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      };

    case 'RESTORE_SESSION':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: action.payload !== null,
        isLoading: false,
        error: null,
      };

    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      };

    case 'AUTH_ERROR':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    case 'CLEAR_ERROR':
      return { ...state, error: null };

    default:
      return state;
  }
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const storedUser = await AsyncStorage.getItem(AUTH_STORAGE_KEY);
        if (storedUser) {
          const user: User = JSON.parse(storedUser);
          dispatch({ type: 'RESTORE_SESSION', payload: user });
        } else {
          dispatch({ type: 'RESTORE_SESSION', payload: null });
        }
      } catch (error) {
        console.error('[Auth] Failed to restore session:', error);
        dispatch({ type: 'RESTORE_SESSION', payload: null });
      }
    };

    restoreSession();
  }, []);

  const login = useCallback(async (email: string, _password: string): Promise<boolean> => {
    dispatch({ type: 'LOADING_START' });

    try {

      await new Promise(resolve => setTimeout(resolve, 1200));

      let user = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());

      if (!user) {
        user = {
          id: `user-${Date.now()}`,
          name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
          email,
          avatar: `https://i.pravatar.cc/150?u=${email}`,
          address: '123 Demo Street, New York, NY',
        };
      }

      await AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
      dispatch({ type: 'LOGIN_SUCCESS', payload: user });
      return true;
    } catch (error) {
      dispatch({ type: 'AUTH_ERROR', payload: 'Login failed. Please try again.' });
      return false;
    }
  }, []);

  const register = useCallback(async (
    name: string,
    email: string,
    _password: string
  ): Promise<boolean> => {
    dispatch({ type: 'LOADING_START' });

    try {
      await new Promise(resolve => setTimeout(resolve, 1200));

      const newUser: User = {
        id: `user-${Date.now()}`,
        name,
        email,
        avatar: `https://i.pravatar.cc/150?u=${email}`,
      };

      await AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newUser));
      dispatch({ type: 'LOGIN_SUCCESS', payload: newUser });
      return true;
    } catch (error) {
      dispatch({ type: 'AUTH_ERROR', payload: 'Registration failed. Please try again.' });
      return false;
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await AsyncStorage.removeItem(AUTH_STORAGE_KEY);
      dispatch({ type: 'LOGOUT' });
    } catch (error) {
      console.error('[Auth] Failed to clear session:', error);
      dispatch({ type: 'LOGOUT' });
    }
  }, []);

  const clearError = useCallback(() => {
    dispatch({ type: 'CLEAR_ERROR' });
  }, []);

  const updateUser = useCallback((updates: Partial<User>) => {
    if (state.user) {
      const updatedUser = { ...state.user, ...updates };
      AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(updatedUser)).catch(console.error);
      dispatch({ type: 'LOGIN_SUCCESS', payload: updatedUser });
    }
  }, [state.user]);

  const value: AuthContextValue = {
    ...state,
    login,
    register,
    logout,
    clearError,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('[useAuth] Must be used inside <AuthProvider>');
  }
  return context;
};
