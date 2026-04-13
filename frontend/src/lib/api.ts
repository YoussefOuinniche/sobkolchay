import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// ─── Axios instance ───────────────────────────────────────────────────────────

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// Response interceptor: unwrap { success: true, data: ... } envelope
apiClient.interceptors.response.use(
  (response) => {
    const body = response.data;
    if (body && body.success === true && "data" in body) {
      return body.data as any;
    }
    return body;
  },
  (error) => {
    const message =
      error.response?.data?.error ||
      error.response?.data?.message ||
      error.message ||
      "Request failed";
    return Promise.reject(new Error(message));
  }
);

// ─── Typed request helpers ────────────────────────────────────────────────────
// The interceptor strips the AxiosResponse wrapper at runtime.
// These helpers reflect that in the TypeScript types so callers
// get Promise<T> instead of Promise<AxiosResponse<T>>.

function get<T = any>(url: string, params?: Record<string, string | number>): Promise<T> {
  return apiClient.get(url, params ? { params } : undefined) as unknown as Promise<T>;
}

function post<T = any>(url: string, data: unknown): Promise<T> {
  return apiClient.post(url, data) as unknown as Promise<T>;
}

function put<T = any>(url: string, data: unknown): Promise<T> {
  return apiClient.put(url, data) as unknown as Promise<T>;
}

function del<T = any>(url: string): Promise<T> {
  return apiClient.delete(url) as unknown as Promise<T>;
}

// ─── Service methods ──────────────────────────────────────────────────────────

export const courseService = {
  getAll: (params?: Record<string, string | number>) => get<any[]>("/courses", params),
  getById: (id: string) => get<any>(`/courses/${id}`),
  create: (data: unknown) => post<any>("/courses", data),
  update: (id: string, data: unknown) => put<any>(`/courses/${id}`, data),
  delete: (id: string) => del(`/courses/${id}`),
  search: (q: string) => get<any[]>("/courses", { search: q }),
};

export const skillService = {
  getAll: (params?: Record<string, string | number>) => get<any[]>("/skills", params),
  getById: (id: string) => get<any>(`/skills/${id}`),
  create: (data: unknown) => post<any>("/skills", data),
  update: (id: string, data: unknown) => put<any>(`/skills/${id}`, data),
  delete: (id: string) => del(`/skills/${id}`),
  getTrending: () => get<any[]>("/skills/trending"),
};

export const categoryService = {
  getAll: () => get<any[]>("/categories"),
  getById: (id: string) => get<any>(`/categories/${id}`),
  create: (data: unknown) => post<any>("/categories", data),
  update: (id: string, data: unknown) => put<any>(`/categories/${id}`, data),
  delete: (id: string) => del(`/categories/${id}`),
};

export const planService = {
  getAll: () => get<any[]>("/plans"),
  getById: (id: string) => get<any>(`/plans/${id}`),
  create: (data: unknown) => post<any>("/plans", data),
  update: (id: string, data: unknown) => put<any>(`/plans/${id}`, data),
  delete: (id: string) => del(`/plans/${id}`),
};

export const jobRoleService = {
  getAll: (params?: Record<string, string | number>) => get<any[]>("/job-roles", params),
  getById: (id: string) => get<any>(`/job-roles/${id}`),
  create: (data: unknown) => post<any>("/job-roles", data),
  update: (id: string, data: unknown) => put<any>(`/job-roles/${id}`, data),
  delete: (id: string) => del(`/job-roles/${id}`),
};

export const roadmapService = {
  getAll: (params?: Record<string, string | number>) => get<any[]>("/roadmaps", params),
  getById: (id: string) => get<any>(`/roadmaps/${id}`),
  create: (data: unknown) => post<any>("/roadmaps", data),
  update: (id: string, data: unknown) => put<any>(`/roadmaps/${id}`, data),
  updateStatus: (id: string, status: string) => put<any>(`/roadmaps/${id}/status`, { status }),
  updateStep: (stepId: string, data: { status: string; completed_at?: string | null }) =>
    put<any>(`/roadmaps/steps/${stepId}`, data),
  delete: (id: string) => del(`/roadmaps/${id}`),
};

export const subscriptionService = {
  getAll: (params?: Record<string, string | number>) => get<any[]>("/subscriptions", params),
  getById: (id: string) => get<any>(`/subscriptions/${id}`),
  create: (data: unknown) => post<any>("/subscriptions", data),
  update: (id: string, data: unknown) => put<any>(`/subscriptions/${id}`, data),
  cancel: (id: string) => put<any>(`/subscriptions/${id}/cancel`, {}),
};

export const progressService = {
  getAll: (params?: Record<string, string | number>) => get<any[]>("/progress", params),
  getById: (id: string) => get<any>(`/progress/${id}`),
  create: (data: unknown) => post<any>("/progress", data),
  update: (id: string, data: unknown) => put<any>(`/progress/${id}`, data),
};

export const userService = {
  getAll: (params?: Record<string, string | number>) => get<any[]>("/users", params),
  getById: (id: string) => get<any>(`/users/${id}`),
  create: (data: unknown) => post<any>("/users", data),
  update: (id: string, data: unknown) => put<any>(`/users/${id}`, data),
  delete: (id: string) => del(`/users/${id}`),
};

export const adminService = {
  login: (email: string, password: string) =>
    post<any>("/admin/login", { email, password }),
  getStats: () => get<any>("/admin/stats"),
};
