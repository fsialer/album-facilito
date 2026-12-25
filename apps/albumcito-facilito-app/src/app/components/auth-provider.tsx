'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  fetchMyStickers,
  login as apiLogin,
  logout as apiLogout,
  me as apiMe,
  signup as apiSignup,
  type LoginDto,
  type SignupDto,
  type Sticker,
  type User,
} from '@/lib/api';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  stickers: Sticker[];
  stickersLoading: boolean;
  login: (dto: LoginDto) => Promise<User>;
  logout: () => Promise<void>;
  signup: (dto: SignupDto) => Promise<void>;
  refreshStickers: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Module-level cache so multiple concurrent renders don't trigger duplicate me() calls.
let cachedUser: User | null = null;
let userPromise: Promise<User> | null = null;
let cachedStickers: Sticker[] | null = null;
let stickersPromise: Promise<Sticker[]> | null = null;

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const [stickers, setStickers] = useState<Sticker[]>([]);
  const [stickersLoading, setStickersLoading] = useState(false);

  const refreshUser = async (): Promise<void> => {
    if (userPromise) {
      try {
        const resolved = await userPromise;
        setUser(resolved);
        cachedUser = resolved;
        setIsAuthenticated(true);
      } catch {
        setUser(null);
        cachedUser = null;
        setIsAuthenticated(false);
      } finally {
        userPromise = null;
      }
      return;
    }

    try {
      const resolved = await apiMe();
      setUser(resolved);
      cachedUser = resolved;
      setIsAuthenticated(true);
    } catch {
      setUser(null);
      cachedUser = null;
      setIsAuthenticated(false);
    }
  };

  const login = async (dto: LoginDto): Promise<User> => {
    const { user: newUser } = await apiLogin(dto);
    setUser(newUser);
    cachedUser = newUser;
    setIsAuthenticated(true);
    setLoading(false);
    return newUser;
  };

  const logout = async (): Promise<void> => {
    await apiLogout();
    setUser(null);
    cachedUser = null;
    setIsAuthenticated(false);
    setStickers([]);
    cachedStickers = null;
    stickersPromise = null;
  };

  const signup = async (dto: SignupDto): Promise<void> => {
    const { user: newUser } = await apiSignup(dto);
    setUser(newUser);
    cachedUser = newUser;
    setIsAuthenticated(true);
    setLoading(false);
  };

  const refreshStickers = async (): Promise<void> => {
    if (stickersPromise) {
      try {
        const resolved = await stickersPromise;
        setStickers(resolved);
        cachedStickers = resolved;
      } catch {
        setStickers([]);
        cachedStickers = null;
      } finally {
        stickersPromise = null;
      }
      return;
    }

    setStickersLoading(true);
    try {
      const resolved = await fetchMyStickers();
      setStickers(resolved);
      cachedStickers = resolved;
    } catch {
      setStickers([]);
      cachedStickers = null;
    } finally {
      setStickersLoading(false);
      stickersPromise = null;
    }
  };

  useEffect(() => {
    let mounted = true;

    async function init() {
      try {
        if (cachedUser) {
          setUser(cachedUser);
          setIsAuthenticated(true);
        } else {
          userPromise = apiMe();
          try {
            const resolved = await userPromise;
            if (!mounted) return;
            setUser(resolved);
            cachedUser = resolved;
            setIsAuthenticated(true);
          } catch {
            if (!mounted) return;
            setUser(null);
            cachedUser = null;
            setIsAuthenticated(false);
          } finally {
            if (mounted) userPromise = null;
          }
        }

        if (cachedStickers) {
          setStickers(cachedStickers);
        } else {
          setStickersLoading(true);
          try {
            const resolved = await fetchMyStickers();
            if (!mounted) return;
            setStickers(resolved);
            cachedStickers = resolved;
          } catch {
            if (!mounted) return;
            setStickers([]);
            cachedStickers = null;
          } finally {
            if (mounted) setStickersLoading(false);
          }
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    void init();

    return () => {
      mounted = false;
    };
  }, []);

  const value: AuthContextType = {
    user,
    isAuthenticated: isAuthenticated ?? false,
    loading,
    stickers,
    stickersLoading,
    login,
    logout,
    signup,
    refreshStickers,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
