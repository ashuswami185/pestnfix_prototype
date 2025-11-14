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

export type AdminUser = {
  id: string;
  email: string;
  name: string;
  role: 'super_admin' | 'admin' | 'manager';
};

export type Service = {
  _id: string;
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  duration: string;
  features: string[];
  category: string;
  image?: string;
  active: boolean;
};

export type Order = {
  _id: string;
  orderNumber: string;
  userId?: string;
  serviceId: string;
  serviceName: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  message?: string;
  bookingDate?: string;
  bookingTimeSlot?: string;
  assignedTechnician?: string;
  amount: number;
  originalAmount?: number;
  discountAmount?: number;
  promoCode?: string;
  paymentMethod: 'online' | 'cod';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'cod';
  orderStatus: 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
};

export type PromoCode = {
  _id: string;
  code: string;
  description: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderAmount?: number;
  maxDiscountAmount?: number;
  validFrom: string;
  validUntil: string;
  usageLimit?: number;
  usedCount: number;
  isActive: boolean;
  firstTimeOnly: boolean;
};

export const AdminAuthApi = {
  login: (payload: { email: string; password: string }) => 
    apiFetch<{ token: string; admin: AdminUser }>(`/admin/auth/login`, { method: 'POST', body: payload }),
};

export const AdminOrdersApi = {
  getAll: (params?: { page?: number; limit?: number; status?: string; search?: string }, token?: string) => {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.status) queryParams.append('status', params.status);
    if (params?.search) queryParams.append('search', params.search);
    return apiFetch<{
      orders: Order[];
      pagination: { page: number; limit: number; total: number; pages: number };
    }>(`/admin/orders?${queryParams}`, { method: 'GET', token });
  },
  
  getStatistics: (token?: string) => 
    apiFetch<{
      totalOrders: number;
      pendingOrders: number;
      confirmedOrders: number;
      inProgressOrders: number;
      completedOrders: number;
      cancelledOrders: number;
      totalRevenue: number;
      todayOrders: number;
    }>(`/admin/orders/statistics`, { method: 'GET', token }),
  
  getById: (id: string, token?: string) => 
    apiFetch<{ order: Order }>(`/admin/orders/${id}`, { method: 'GET', token }),
  
  updateStatus: (id: string, payload: {
    status: 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
    assignedTechnician?: string;
    cancellationReason?: string;
  }, token?: string) => 
    apiFetch<{ message: string; order: Order }>(`/admin/orders/${id}/status`, { method: 'PATCH', body: payload, token }),
};

export const AdminServicesApi = {
  getAll: (token?: string) => 
    apiFetch<{ services: Service[] }>(`/admin/services`, { method: 'GET', token }),
  
  create: (payload: {
    name: string;
    slug: string;
    shortDescription: string;
    fullDescription: string;
    price: number;
    duration: string;
    features: string[];
    category: string;
    active?: boolean;
  }, token?: string) => 
    apiFetch<{ message: string; service: Service }>(`/admin/services`, { method: 'POST', body: payload, token }),
  
  update: (id: string, payload: Partial<Service>, token?: string) => 
    apiFetch<{ message: string; service: Service }>(`/admin/services/${id}`, { method: 'PATCH', body: payload, token }),
  
  delete: (id: string, token?: string) => 
    apiFetch<{ message: string }>(`/admin/services/${id}`, { method: 'DELETE', token }),
  
  toggle: (id: string, token?: string) => 
    apiFetch<{ message: string; service: Service }>(`/admin/services/${id}/toggle`, { method: 'PATCH', token }),
};

export const AdminPromoApi = {
  getAll: (token?: string) => 
    apiFetch<{ promoCodes: PromoCode[] }>(`/admin/promo`, { method: 'GET', token }),
  
  create: (payload: {
    code: string;
    description: string;
    discountType: 'percentage' | 'fixed';
    discountValue: number;
    minOrderAmount?: number;
    maxDiscountAmount?: number;
    validFrom: string;
    validUntil: string;
    usageLimit?: number;
    firstTimeOnly?: boolean;
    isActive?: boolean;
  }, token?: string) => 
    apiFetch<{ message: string; promoCode: PromoCode }>(`/admin/promo`, { method: 'POST', body: payload, token }),
  
  update: (id: string, payload: Partial<PromoCode>, token?: string) => 
    apiFetch<{ message: string; promoCode: PromoCode }>(`/admin/promo/${id}`, { method: 'PATCH', body: payload, token }),
  
  delete: (id: string, token?: string) => 
    apiFetch<{ message: string }>(`/admin/promo/${id}`, { method: 'DELETE', token }),
  
  toggle: (id: string, token?: string) => 
    apiFetch<{ message: string; promoCode: PromoCode }>(`/admin/promo/${id}/toggle`, { method: 'PATCH', token }),
};

