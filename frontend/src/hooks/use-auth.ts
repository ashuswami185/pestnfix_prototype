import { useEffect, useState } from "react";

export type AuthUser = { 
  id: string; 
  email: string; 
  name?: string;
  picture?: string;
  provider?: 'local' | 'google';
} | null;

const AUTH_USER_KEY = "auth_user";
const AUTH_TOKEN_KEY = "auth_token";
const AUTH_EVENT = "auth-changed";

export function saveAuth(user: { id: string; email: string; name?: string; picture?: string; provider?: 'local' | 'google' }, token: string) {
  localStorage.setItem(AUTH_TOKEN_KEY, token);
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
  window.dispatchEvent(new Event(AUTH_EVENT));
}

export function clearAuth() {
  localStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem(AUTH_USER_KEY);
  window.dispatchEvent(new Event(AUTH_EVENT));
}

export function getAuthUser(): AuthUser {
  try {
    const raw = localStorage.getItem(AUTH_USER_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

export function useAuth() {
  const [user, setUser] = useState<AuthUser>(() => getAuthUser());

  useEffect(() => {
    const handler = () => setUser(getAuthUser());
    window.addEventListener(AUTH_EVENT, handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener(AUTH_EVENT, handler);
      window.removeEventListener("storage", handler);
    };
  }, []);

  return {
    user,
    logout: clearAuth,
  };
}

export function getAuthToken(): string | null {
  return localStorage.getItem(AUTH_TOKEN_KEY);
}

