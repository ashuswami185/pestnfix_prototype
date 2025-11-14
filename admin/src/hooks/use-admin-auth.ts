import { useState, useEffect } from 'react';
import type { AdminUser } from '@/lib/api';

const ADMIN_TOKEN_KEY = 'admin_token';
const ADMIN_USER_KEY = 'admin_user';
const ADMIN_AUTH_EVENT = 'admin_auth_change';

export function useAdminAuth() {
  const [admin, setAdmin] = useState<AdminUser | null>(() => {
    if (typeof window === 'undefined') return null;
    const stored = localStorage.getItem(ADMIN_USER_KEY);
    return stored ? JSON.parse(stored) : null;
  });

  const [token, setToken] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(ADMIN_TOKEN_KEY);
  });

  useEffect(() => {
    const handleAuthChange = () => {
      const storedAdmin = localStorage.getItem(ADMIN_USER_KEY);
      const storedToken = localStorage.getItem(ADMIN_TOKEN_KEY);
      setAdmin(storedAdmin ? JSON.parse(storedAdmin) : null);
      setToken(storedToken);
    };

    window.addEventListener(ADMIN_AUTH_EVENT, handleAuthChange);
    return () => window.removeEventListener(ADMIN_AUTH_EVENT, handleAuthChange);
  }, []);

  const logout = () => {
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    localStorage.removeItem(ADMIN_USER_KEY);
    setAdmin(null);
    setToken(null);
    window.dispatchEvent(new Event(ADMIN_AUTH_EVENT));
  };

  return {
    admin,
    token,
    isAuthenticated: !!admin && !!token,
    logout,
  };
}

export function saveAdminAuth(admin: AdminUser, token: string) {
  localStorage.setItem(ADMIN_TOKEN_KEY, token);
  localStorage.setItem(ADMIN_USER_KEY, JSON.stringify(admin));
  window.dispatchEvent(new Event(ADMIN_AUTH_EVENT));
}

export function getAdminToken(): string | null {
  return localStorage.getItem(ADMIN_TOKEN_KEY);
}

