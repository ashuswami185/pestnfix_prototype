export const API_URL = import.meta.env.VITE_API_URL as string;

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export async function apiFetch<T>(path: string, options?: { method?: HttpMethod; body?: unknown; token?: string }) {
  const url = `${API_URL}${path}`;
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (options?.token) headers['Authorization'] = `Bearer ${options.token}`;
  const res = await fetch(url, {
    method: options?.method ?? 'GET',
    headers,
    body: options?.body ? JSON.stringify(options.body) : undefined,
    credentials: 'include',
  });
  const isJson = res.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await res.json() : undefined;
  if (!res.ok) {
    const message = (data as any)?.error || res.statusText;
    throw new Error(message);
  }
  return data as T;
}

export const AuthApi = {
  signup: (payload: { email: string; password: string }) => apiFetch<{ id: string; email: string }>(`/auth/signup`, { method: 'POST', body: payload }),
  login: (payload: { email: string; password: string }) => apiFetch<{ token: string; user: { id: string; email: string } }>(`/auth/login`, { method: 'POST', body: payload }),
};

export const ContactApi = {
  submit: (payload: { name: string; email: string; message: string }) => apiFetch<{ ok: true }>(`/contact`, { method: 'POST', body: payload }),
};

export const BookingApi = {
  create: (payload: { service: string; name: string; email: string; phone: string; address: string; message?: string }) => apiFetch<{ id: string }>(`/booking`, { method: 'POST', body: payload }),
};

